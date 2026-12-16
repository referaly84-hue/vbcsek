import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getPlayerRelationshipsSummary,
  handleCoachDismissalForRelationships,
  recordDirectorBond,
  resolveDirectorIdentity,
  setClubFavoritePlayer,
  updateRelationshipsAfterMatch,
  type RelationshipsContext,
} from "../server_relationships.ts";

function makeCtx(overrides: Partial<RelationshipsContext> = {}) {
  const db: any = {
    players: [
      { id: "p1", name: "Иван Смирнов", pos: "ЦФ", age: 24, teamId: "t1", nat: "Россия", available: true },
      { id: "p2", name: "Олег Волков", pos: "ЦП", age: 27, teamId: "t1", nat: "Россия", available: true },
    ],
    teams: [
      { id: "t1", name: "Спартак", comp: "rpl", hasOwner: true },
      { id: "t2", name: "ЦСКА", comp: "rpl", hasOwner: false },
    ],
    coaches: {
      t1: { id: "coach_t1", name: "Деян Станкович", teamId: "t1", nationality: "Сербия" },
    },
    ownerProfiles: {
      "club:t1": { displayName: "Алексей Гендир", telegramId: "123456", telegramUsername: "alex_gm" },
    },
    clubFanRatings: {
      t1: { fanPoints: 40 },
    },
    playerMorale: {},
    clubNotifications: [],
  };

  let windowCounter = "2026/27:w1";
  const ctx: RelationshipsContext = {
    getDb: () => db,
    save: () => {},
    S: () => "2026/27",
    uid: () => `id_${Math.random().toString(36).slice(2, 8)}`,
    team: (id) => db.teams.find((t: any) => t.id === id) || null,
    tn: (id) => db.teams.find((t: any) => t.id === id)?.name || id,
    teamLogo: () => "",
    player: (id) => db.players.find((p: any) => p.id === id) || null,
    rosterOf: (tid) => db.players.filter((p: any) => p.teamId === tid),
    squadOf: (tid) => db.players.filter((p: any) => p.teamId === tid),
    getCoachForTeam: (tid) => db.coaches[tid] || null,
    isClubOwned: (tid) => Boolean(db.teams.find((t: any) => t.id === tid)?.hasOwner),
    isAvail: (p) => p.available !== false,
    getTransferWindowState: () => ({ windowId: windowCounter, isOpen: true }),
    ensureOwnerProfile: (key, hint) => (db.ownerProfiles[key] ||= { displayName: hint || "Гендир" }),
    needClub: (_req, _res, next) => next(),
    fail: () => {},
    cleanTxt: (v, max = 60) => String(v || "").trim().slice(0, max),
    compName: (id) => id.toUpperCase(),
    ...overrides,
  };

  return {
    db,
    ctx,
    setWindow: (w: string) => {
      windowCounter = w;
    },
  };
}

describe("Relationships system (coach, director, favorite player)", () => {
  it("resolves human director identity vs AI club", () => {
    const { ctx } = makeCtx();
    const humanDir = resolveDirectorIdentity(ctx, "t1");
    assert.equal(humanDir.isHuman, true);
    assert.equal(humanDir.directorKey, "tg_123456");
    assert.equal(humanDir.displayName, "Алексей Гендир");

    const aiDir = resolveDirectorIdentity(ctx, "t2");
    assert.equal(aiDir.isHuman, false);
  });

  it("earns favorite director when bond reaches 60+", () => {
    const { ctx } = makeCtx();
    const before = getPlayerRelationshipsSummary(ctx, "p1");
    assert.equal(before.favoriteDirector, null);

    recordDirectorBond(ctx, "t1", "p1", 15, "Личная беседа прошла отлично");
    const after = getPlayerRelationshipsSummary(ctx, "p1");
    assert.ok(after.favoriteDirector, "Expected favoriteDirector to be unlocked");
    assert.equal(after.favoriteDirector?.directorKey, "tg_123456");
    assert.equal(after.favoriteDirector?.isCurrentClubDirector, true);
    assert.ok((after.favoriteDirector?.score || 0) >= 60);
  });

  it("enforces 1-per-window cooldown for club favorite player and grants trust boost", () => {
    const { ctx, setWindow } = makeCtx();
    const r1 = setClubFavoritePlayer(ctx, "t1", "p1");
    assert.equal(r1.ok, true);

    const summary = getPlayerRelationshipsSummary(ctx, "p1");
    assert.ok(summary.isClubFavoritePlayer);
    assert.equal(summary.isClubFavoritePlayer?.teamId, "t1");
    assert.ok((summary.favoriteDirector?.score || 0) >= 70);
    assert.ok(summary.moraleModifiers.scoreDelta >= 15);

    const r2 = setClubFavoritePlayer(ctx, "t1", "p2");
    assert.equal(r2.ok, false);

    setWindow("2026/27:w2");
    const r3 = setClubFavoritePlayer(ctx, "t1", "p2");
    assert.equal(r3.ok, true);
  });

  it("drops morale when favorite coach is dismissed", () => {
    const { db, ctx } = makeCtx();
    db.playerRelationships = {
      p1: {
        favoriteCoach: { key: "id:coach_t1", id: "coach_t1", name: "Деян Станкович", teamId: "t1", score: 80 },
      },
      p2: {
        favoriteCoachDisabled: true,
      },
    };
    const affected = handleCoachDismissalForRelationships(ctx, "t1", db.coaches.t1);
    assert.deepEqual(affected, ["Иван Смирнов"]);
    assert.ok(db.playerMorale.p1.talkDelta < 0);
    assert.ok(db.playerMorale.p1.leaveBias > 0);
  });

  it("boosts Peoples Rating on favorite player star match and penalizes healthy bench streak", () => {
    const { db, ctx } = makeCtx();
    setClubFavoritePlayer(ctx, "t1", "p1");

    const fWin: any = {
      home: "t1",
      away: "t2",
      hg: 2,
      ag: 0,
      date: "2026-08-01",
      comp: "rpl",
      st: { players: { p1: { min: 90, started: true, g: 1, a: 0 } } },
      motm: { pid: "p1" },
    };
    const mWin: any = {
      ratings: [{ playerId: "p1", rating: 8.2 }],
      ctx: { lineup: { home: { starters: ["p1"], bench: ["p2"] }, away: { starters: [], bench: [] } } },
    };
    updateRelationshipsAfterMatch(ctx, fWin, mWin);
    assert.ok(db.clubFanRatings.t1.fanPoints > 40, "Expected Peoples Rating boost after MOTM performance");

    const fBench: any = {
      home: "t1",
      away: "t2",
      hg: 1,
      ag: 1,
      date: "2026-08-08",
      comp: "rpl",
      st: { players: {} },
    };
    const mBench: any = {
      ratings: [],
      ctx: { lineup: { home: { starters: ["p2"], bench: ["p1"] }, away: { starters: [], bench: [] } } },
    };
    const scoreBeforeBench = getPlayerRelationshipsSummary(ctx, "p1").currentDirectorBond?.score || 0;
    updateRelationshipsAfterMatch(ctx, fBench, mBench);
    updateRelationshipsAfterMatch(ctx, fBench, mBench);
    updateRelationshipsAfterMatch(ctx, fBench, mBench);
    const afterBench = getPlayerRelationshipsSummary(ctx, "p1");
    assert.equal(afterBench.isClubFavoritePlayer?.benchStreak, 3);
    assert.ok((afterBench.currentDirectorBond?.score || 0) < scoreBeforeBench);
  });
});
