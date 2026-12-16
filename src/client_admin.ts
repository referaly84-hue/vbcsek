// Admin panel page (pgAdmin)
// Extracted from src/app_client.js and migrated to TypeScript.
import { renderAdminDiagnosticsTab } from './client_diagnostics.ts';

export function registerClientAdmin(__cliCtx: any) {
  Object.defineProperties(__cliCtx, {
    pgAdmin: { enumerable: true, configurable: true, get: () => pgAdmin }
  });

async function pgAdmin(app: any) {
  if (__cliCtx.S.me?.role !== 'admin') return location.hash = '#/login';
  const rSeq = __cliCtx.ROUTE_SEQ;
  const renderSeq = ++__cliCtx.ADMIN_RENDER_SEQ;
  const ov = await __cliCtx.api('/admin/overview');
  if (rSeq !== __cliCtx.ROUTE_SEQ || renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !app.isConnected) return;
  const T = ov.teams;
  if (__cliCtx.S.st && Array.isArray(T)) __cliCtx.S.st.teams = T;
  const tabs = [
    ['matches', `Матчи${ov.pendingSeasonTicketsCount ? ' (🎫 ' + ov.pendingSeasonTicketsCount + ')' : ''}`],
    ['tournaments', 'Турниры'],
    ['draw', '🎲 Жеребьёвка'],
    ['friendly', `Товарищеские${ov.pendingFriendlyCount ? ' (' + ov.pendingFriendlyCount + ')' : ''}`],
    ['internal', 'Внутренний турнир'],
    ['derbies', 'Дерби'],
    ['clubs', 'Клубы и логотипы'],
    ['players', 'Игроки'],
    ['coaches', `Тренеры и штаб${ov.pendingCoachRequestsCount ? ' (' + ov.pendingCoachRequestsCount + ')' : ''}`],
    ['stadiums', `🏟️ Стадионы${ov.pendingSeasonTicketsCount ? ' (🎫 ' + ov.pendingSeasonTicketsCount + ')' : ''}`],
    ['referees', 'Судьи'],
    ['commentators', '🎙️ Комментаторы'],
    ['transfers', `Трансферы${ov.transfers.length ? ' (' + ov.transfers.length + ')' : ''}`],
    ['budget', 'Бюджет'],
    ['board_goals', '💼 Цели совета'],
    ['fan_awards', '🏅 Симпатии'],
    ['fines', '⚖️ КДК и Фэйр-плэй'],
    ['platform_stats', '📈 Статистика'],
    ['participants', '👥 Участники'],
    ['users_rating', '🏆 Рейтинг активности'],
    ['bot_msg', '✉️ Рассылка в бот'],
    ['channels', '📡 Каналы'],
    ['tv', '📺 ТВ'],
    ['ads', '📢 Реклама'],
    ['ad_errors', `🚫 Ошибка рекламы${ov.adErrorsCount ? ' (' + ov.adErrorsCount + ')' : ''}`],
    ['ai', '🧠 ИИ'],
    ['aiq', '🤖 Очередь ИИ'],
    ['aihistory', '📜 История ИИ'],
    ['stability', `🛡️ Стабильность${ov.stabilityOpenIncidentsCount ? ' (' + (ov.stabilityCriticalCount ? '🚨 ' : '') + ov.stabilityOpenIncidentsCount + ')' : ''}`],
    ['diagnostics', '🧪 Автотесты'],
    ['settings', 'Настройки']
  ];
  app.innerHTML = `<h1>Админка</h1><div class="tabs">${tabs.map(([k, t]: any) => `<button data-a="${k}" class="${k === __cliCtx.AT ? 'on' : ''}">${t}</button>`).join('')}</div><div id="ab"></div>`;
  app.querySelectorAll('[data-a]').forEach((b: any) => b.onclick = () => { __cliCtx.AT = b.dataset.a; pgAdmin(app); });
  const ab = __cliCtx.$('#ab'), re = () => pgAdmin(app);
  if (!ab) return;
  const isAlive = () => rSeq === __cliCtx.ROUTE_SEQ && renderSeq === __cliCtx.ADMIN_RENDER_SEQ && ab.isConnected;

  const openQuickBotMsgModal = (target: any) => {
    const tgId = String(target?.tgId || '').trim();
    if (!tgId) return __cliCtx.toast('У этого участника не привязан Telegram ID', true);
    const titleLabel = target.teamName ? `${target.teamName}${target.label ? ` · ${target.label}` : ''}` : (target.label || `ID ${tgId}`);
    __cliCtx.modal(`
      <div style="max-width:520px;padding:4px">
        <div class="row sp" style="margin-bottom:10px;gap:8px;align-items:flex-start">
          <div>
            <h3 style="margin:0;font-size:17px">✉️ Сообщение в Telegram-бот</h3>
            <div class="small muted" style="margin-top:3px">
              Получатель: <b>${__cliCtx.e(titleLabel)}</b>
              ${target.username ? ` · <span>@${__cliCtx.e(target.username)}</span>` : ''}
              · <code>ID ${__cliCtx.e(tgId)}</code>
            </div>
          </div>
          <button type="button" class="btn alt sm" id="qbm_close_x">✕</button>
        </div>
        <div class="row" style="gap:8px;margin-bottom:8px;flex-wrap:wrap;align-items:center">
          <label class="small" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:0">
            <input type="radio" name="qbm_parse" value="HTML" checked style="width:auto"> HTML (&lt;b&gt;, &lt;i&gt;, &lt;code&gt;)
          </label>
          <label class="small" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:0">
            <input type="radio" name="qbm_parse" value="plain" style="width:auto"> Обычный текст
          </label>
        </div>
        <textarea id="qbm_text" rows="6" maxlength="8000" placeholder="Введите текст сообщения для отправки пользователю в личку от имени бота..." style="width:100%;font-size:14px;line-height:1.45"></textarea>
        <div id="qbm_err" class="small" style="color:#b91c1c;margin-top:6px;display:none"></div>
        <div class="row sp" style="margin-top:12px;gap:8px;flex-wrap:wrap">
          <span class="small muted" id="qbm_cnt">0 / 8000</span>
          <div class="row" style="gap:8px">
            <button type="button" class="btn alt" id="qbm_cancel">Отмена</button>
            <button type="button" class="btn" id="qbm_send" style="background:#0284c7;color:#fff;font-weight:700">📨 Отправить в бот</button>
          </div>
        </div>
      </div>
    `, (mEl: any) => {
      const ta = mEl.querySelector('#qbm_text');
      const cnt = mEl.querySelector('#qbm_cnt');
      const errEl = mEl.querySelector('#qbm_err');
      const closeBtn = () => mEl.remove();
      mEl.querySelector('#qbm_close_x').onclick = closeBtn;
      mEl.querySelector('#qbm_cancel').onclick = closeBtn;
      if (ta) {
        ta.oninput = () => { if (cnt) cnt.textContent = `${ta.value.length} / 8000`; };
        setTimeout(() => ta.focus(), 40);
      }
      mEl.querySelector('#qbm_send').onclick = async (ev: any) => {
        const btn = ev.currentTarget;
        const text = String(ta?.value || '').trim();
        if (!text) {
          if (errEl) { errEl.textContent = 'Введите текст сообщения'; errEl.style.display = 'block'; }
          return;
        }
        const parseMode = mEl.querySelector('input[name="qbm_parse"]:checked')?.value === 'plain' ? 'plain' : 'HTML';
        if (errEl) errEl.style.display = 'none';
        btn.disabled = true;
        const prevTxt = btn.textContent;
        btn.textContent = 'Отправка...';
        try {
          const res = await __cliCtx.api('/admin/telegram/send-direct', {
            mode: 'selected',
            recipientIds: [tgId],
            text,
            parseMode
          });
          if (res.sentCount > 0) {
            __cliCtx.toast(`Сообщение доставлено: ${titleLabel}`);
            mEl.remove();
          } else {
            const reason = res.results?.[0]?.error || 'Не удалось доставить сообщение';
            if (errEl) { errEl.textContent = reason; errEl.style.display = 'block'; }
            btn.disabled = false;
            btn.textContent = prevTxt;
          }
        } catch (err: any) {
          if (errEl) { errEl.textContent = err.message || 'Ошибка отправки'; errEl.style.display = 'block'; }
          btn.disabled = false;
          btn.textContent = prevTxt;
        }
      };
    });
  };

  const openRemoveClubUserModal = (target: any, onRemoved: any) => {
    const teamId = String(target?.teamId || '').trim();
    const teamName = String(target?.teamName || 'Клуб').trim();
    if (!teamId) return;
    const ownerLabel = String(target?.ownerName || target?.displayName || '').trim();
    const tgUser = String(target?.telegramUsername || '').replace(/^@/, '').trim();
    const lastSeenLabel = target?.lastSeenText || 'неизвестно';
    __cliCtx.modal(`
      <div style="max-width:520px;padding:4px">
        <div class="row sp" style="margin-bottom:10px;gap:8px;align-items:flex-start">
          <div>
            <h3 style="margin:0;font-size:17px;color:#991b1b">🚫 Убрать пользователя из клуба</h3>
            <div class="small muted" style="margin-top:4px">
              Клуб: <b>${__cliCtx.e(teamName)}</b>
              ${ownerLabel ? ` · Пользователь: <b>${__cliCtx.e(ownerLabel)}</b>` : ''}
              ${tgUser ? ` (<span>@${__cliCtx.e(tgUser)}</span>)` : ''}
            </div>
            ${target?.lastSeenText ? `<div class="small muted" style="margin-top:2px">Последняя активность: <b>${__cliCtx.e(lastSeenLabel)}</b></div>` : ''}
          </div>
          <button type="button" class="btn alt sm" id="rcu_close_x">✕</button>
        </div>

        <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:10px 12px;margin-bottom:12px;font-size:13px;color:#7f1d1d;line-height:1.45">
          Будут выполнены следующие действия:
          <ul style="margin:6px 0 0 18px;padding:0">
            <li>Все активные сессии владельца в клубе будут немедленно завершены</li>
            <li>Привязка Telegram и профиль владельца клуба будут откреплены</li>
            <li>Клуб перейдёт под управление ИИ (без технических поражений за неявку)</li>
          </ul>
        </div>

        <label style="display:block;font-size:13px;font-weight:600;margin-bottom:4px">Причина открепления (для журнала админки)</label>
        <input id="rcu_reason" type="text" maxlength="120" value="Неактивность пользователя" placeholder="Например: Неактивен более 5 дней" style="width:100%;margin-bottom:10px">

        <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-bottom:8px">
          <input type="checkbox" id="rcu_rotate_code" checked style="width:auto">
          <span><b>🔄 Сменить код входа клуба</b> (рекомендуется — старый код перестанет работать)</span>
        </label>
        <label class="small" style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-bottom:12px">
          <input type="checkbox" id="rcu_family" style="width:auto">
          <span>Также открепить пользователя от связанных команд (дубль / молодёжка)</span>
        </label>

        <div id="rcu_err" class="small" style="color:#b91c1c;margin-bottom:8px;display:none"></div>
        <div class="row sp" style="gap:8px;justify-content:flex-end">
          <button type="button" class="btn alt" id="rcu_cancel">Отмена</button>
          <button type="button" class="btn red" id="rcu_confirm" style="font-weight:700">🚫 Удалить из клуба</button>
        </div>
      </div>
    `, (mEl: any) => {
      const closeM = () => mEl.remove();
      mEl.querySelector('#rcu_close_x').onclick = closeM;
      mEl.querySelector('#rcu_cancel').onclick = closeM;
      mEl.querySelector('#rcu_confirm').onclick = async (ev: any) => {
        const btn = ev.currentTarget;
        const errEl = mEl.querySelector('#rcu_err');
        const reason = String(mEl.querySelector('#rcu_reason')?.value || '').trim() || 'Неактивность пользователя';
        const rotateCode = !!mEl.querySelector('#rcu_rotate_code')?.checked;
        const propagateFamily = !!mEl.querySelector('#rcu_family')?.checked;
        if (errEl) errEl.style.display = 'none';
        btn.disabled = true;
        const prev = btn.textContent;
        btn.textContent = 'Удаление...';
        try {
          const res = await __cliCtx.api('/admin/club/remove-user', {
            teamId,
            reason,
            rotateCode,
            propagateFamily
          });
          mEl.remove();
          __cliCtx.toast(
            res?.rotatedCode && res?.newCode
              ? `Пользователь убран из «${teamName}». Новый код клуба: ${res.newCode}`
              : `Пользователь убран из «${teamName}», клуб переведён на ИИ`
          );
          if (typeof onRemoved === 'function') onRemoved(res);
          else re();
        } catch (err: any) {
          if (errEl) {
            errEl.textContent = err?.message || 'Не удалось убрать пользователя из клуба';
            errEl.style.display = 'block';
          }
          btn.disabled = false;
          btn.textContent = prev;
        }
      };
    });
  };

  if (!ov.keys.gemini && !ov.keys.mistral && !ov.keys.openrouter) {
    ab.insertAdjacentHTML('beforebegin', '<div class="warn" style="margin-bottom:12px">Ключей нейросети нет: матчи идут на запасном генераторе, карточки игроков пустые. Добавьте ключ во вкладке «Настройки».</div>');
  }

  if (__cliCtx.AT === 'matches') {
    const all = await __cliCtx.api(`/fixtures?comp=${__cliCtx.AF.comp}`);
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const labels = [...new Set(all.map((f: any) => f.label))];
    if (!__cliCtx.AF.round || !labels.includes(__cliCtx.AF.round)) __cliCtx.AF.round = (all.find((f: any) => f.status !== 'done') || all[all.length - 1] || {}).label || '';
    const rawAdminList = all.filter((f: any) => f.label === __cliCtx.AF.round);
    const list = __cliCtx.TIME_MODE === 'real' ? __cliCtx.sortFixturesByActiveTime(rawAdminList) : rawAdminList;
    const curSeason = ov.settings.season || __cliCtx.S.st?.season || '2026/27';
    const [y1, y2] = curSeason.split('/');
    const nextSeason = `${+y1 + 1}/${(+y2 + 1) % 100}`;

    ab.innerHTML = `
    <div class="draw-admin-banner">
      <div class="draw-banner-content">
        <div class="draw-banner-title">
          <span class="draw-live-dot"></span>
          <span>🎲 Жеребьёвка Кубка России и Медиалиги</span>
          <span class="draw-tag-highlight">Прямой эфир · ТВ-студия</span>
        </div>
        <p class="draw-banner-desc">
          Проведите торжественную жеребьевку с анимированным лототроном, шарами, живым комментированием и гостями студии (FONBET Кубок России: Путь РПЛ и Путь Регионов, а также Winline Кубок Медиалиги).
        </p>
      </div>
      <div class="draw-banner-actions">
        <a href="#/draw" class="draw-launch-btn">📺 Начать прямую трансляцию жеребьёвки →</a>
      </div>
    </div>

    ${__cliCtx.renderSeasonBreakAdminCardHtml(ov.seasonBreak)}

    <div class="season-rotate-card">
      <div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px;color:#0d2f21;margin-bottom:8px">
        <span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;background:#3b82f6;color:#fff;border-radius:4px;font-size:13px">🔄</span>
        <span>Переход к следующему сезону (${__cliCtx.e(nextSeason)})</span>
      </div>
      <p style="margin:0 0 14px;color:#3d5245;font-size:13.5px;line-height:1.55">
        Текущий сезон: <b>${__cliCtx.e(curSeason)}</b>. Перед полным переносом формируются переходные стыковые матчи во всех лигах (РПЛ ⇄ Первая лига, Первая лига ⇄ 2-я лига «А», Медиалига). Все стыки необходимо сыграть перед окончательным переходом к сезону ${__cliCtx.e(nextSeason)}.
      </p>
      <button class="season-rotate-btn" id="btn_open_season_modal">
        ⚔️ Стыковые матчи и переход к сезону ${__cliCtx.e(nextSeason)} →
      </button>
    </div>

    <div class="panel">
      <h3 style="margin:0 0 6px;font-size:16px">Сезон</h3>
      <p class="muted small" style="margin:0 0 14px">Сейчас: ${__cliCtx.e(curSeason)}, матчей в расписании: ${all.length ? 'есть' : 'нет'}. Расписание строится для РПЛ, ФНЛ, ФНЛ-2, ПФЛ, Медиалиги и Кубка России сразу.</p>
      <div class="row" style="flex-wrap:wrap;gap:10px;margin-bottom:12px">
        <input id="sn" value="${__cliCtx.e(curSeason)}" style="width:130px" title="Название сезона">
        <div class="sd-box"><label for="sd" class="small" style="margin:0 0 4px">Дата начала сезона</label><input id="sd" type="date" title="Дата начала сезона (по игровому времени — только июль). Это старт всего сезона (Суперкубок, РПЛ, кубок и все лиги считаются от неё), а не дата первого тура РПЛ"></div>
        <button class="btn" id="gen" style="background:#0d7b51;font-weight:700">Создать расписание сезона</button>
        <button class="btn" id="btn_delete_schedule" style="background:#dc2626;color:#fff;font-weight:700" title="Удалить расписание сезона">🗑️ Удаление расписания</button>
      </div>
      <div class="row" style="flex-wrap:wrap;gap:10px;align-items:center;background:var(--soft);padding:8px 12px;border-radius:6px;border:1px solid var(--line)">
        <span class="small"><b>Реальное время:</b> старт с даты (Суперкубок 1-м, РПЛ и Кубок в разные дни, ФНЛ параллельно):</span>
        <input id="real_sd" type="date" value="${__cliCtx.e(ov.settings.realStartDate || '')}" style="width:150px">
        <button class="btn alt sm" id="btn_recalc_realtimes">🎲 Пересчитать реальные даты и часы (по МСК)</button>
      </div>
    </div>
    <div id="adm_matches_season_tickets_host"></div>
    <div class="panel"><div class="row">${(__cliCtx.S.st?.comps || []).filter((c: any) => c.type !== 'abroad').map((c: any) => `<button class="btn sm ${c.id === __cliCtx.AF.comp ? '' : 'alt'}" data-c="${c.id}">${__cliCtx.e(c.name)}</button>`).join('')}<select id="rsel" style="max-width:200px">${labels.map((l: any) => `<option ${l === __cliCtx.AF.round ? 'selected' : ''}>${__cliCtx.e(l)}</option>`).join('')}</select>
    <button class="btn" id="runr">Запустить все матчи этого тура</button></div>
    ${list.length ? `<div class="row" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line);gap:8px;flex-wrap:wrap;align-items:center">
      <span class="small"><b>Сдвиг даты всего тура (реальное время):</b></span>
      <input type="date" id="round_real_date" value="${__cliCtx.e((list.find((f: any) => f.status !== 'done') || list[0])?.realDate || list[0]?.date || '')}" style="width:155px" title="Новая дата реального времени (МСК) для всех матчей тура">
      <label style="display:inline-flex;align-items:center;gap:5px;font-size:12px;cursor:pointer;user-select:none;color:#92400e"><input type="checkbox" id="adm_round_mark_postponed" style="width:auto"><span>Отметить как перенос</span></label>
      <button class="btn alt sm" id="btn_move_round_date" title="Изменить дату всего тура на выбранную, оставив время каждого матча прежним">📅 Применить к туру</button>
      <span class="small muted">время каждого матча сохранится</span>
    </div>
    <div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line);gap:6px;flex-wrap:wrap;align-items:center">
      <span class="small"><b>Время всего тура (МСК):</b></span>
      <button class="btn alt sm" data-adm-rslot="morning" title="Расставить матчи тура на утро (09:00–11:45 МСК)">🌅 Утро</button>
      <button class="btn alt sm" data-adm-rslot="afternoon" title="Расставить матчи тура на обед (12:30–15:30 МСК)">☀️ Обед</button>
      <button class="btn alt sm" data-adm-rslot="evening" title="Расставить матчи тура на вечер (17:30–21:00 МСК)">🌆 Вечер</button>
      <button class="btn alt sm" data-adm-rslot="night" title="Расставить матчи тура на ночь (22:00–23:45 МСК)">🌙 Ночь</button>
      <button class="btn alt sm" data-adm-rslot="late_night" title="Расставить матчи тура на 00:20–05:30 МСК">🌌 00:20–05:30</button>
      <input type="time" id="adm_round_real_time" value="${__cliCtx.e((list.find((f: any) => f.status !== 'done') || list[0])?.realTime || list[0]?.time || '19:00')}" style="width:110px" title="Точное время (МСК) сразу для всех несыгранных матчей тура">
      <button class="btn alt sm" id="btn_move_round_time" title="Поставить указанное время сразу всем несыгранным матчам тура">🕒 Всем</button>
    </div>` : ''}
    <p class="muted small">Все матчи тура играются с подробными событиями, статистикой и мгновенным дублированием каждого события в Telegram-канал. Автозапуск по времени включается в «Настройках».</p></div>
    <div class="panel">${list.length ? list.map((f: any) => `<div class="row sp" style="padding:6px 0;border-bottom:1px solid var(--line)"><div style="flex:1;min-width:260px">${__cliCtx.fxRow(f)}</div><div class="row"><button class="btn alt sm" data-mot="${f.id}" title="${f.isMatchOfTheTour ? (f.matchOfTheTourManual === true ? 'Сбросить ручное закрепление на автовыбор' : 'Выбран автоматически как Матч тура (нажмите, чтобы закрепить вручную)') : 'Назначить главным матчем этого тура'}" style="${f.isMatchOfTheTour ? 'background:#fefce8;color:#854d0e;border-color:#f59e0b;font-weight:700' : ''}">${f.isMatchOfTheTour ? (f.matchOfTheTourManual === true ? '⭐ Матч тура (ручн.)' : '⭐ Матч тура (авто)') : '☆ Матч тура'}</button><button class="btn alt sm" data-ed="${f.id}" title="Изменить дату и время этого матча">📅 Дата/время</button><button class="btn alt sm" data-edref="${f.id}" title="Изменить бригаду арбитров этого матча">⚖️ Судьи</button><button class="btn alt sm" data-norestr="${f.id}" title="${f.noRestrictions ? 'Вернуть стандартные ограничения на этот матч' : 'Снять все ограничения на этот матч (выезд, состав, лимит, дедлайн и др.)'}" style="${f.noRestrictions ? 'background:#ecfeff;color:#0e7490;border-color:#0891b2;font-weight:700' : ''}">${f.noRestrictions ? '🔓 Без огранич.' : '🔓 Снять огранич.'}</button><button class="btn alt sm" data-tech="${f.id}" title="Присудить техническое поражение команде (0:3 / 3:0)" style="color:#b91c1c;border-color:rgba(185,28,28,0.35)">🚫 ТП</button>${f.status === 'scheduled' ? `<button class="btn sm" data-run="${f.id}">Запуск</button><button class="btn alt sm" data-lu="${f.id}">Составы</button>` : ''}${['done', 'live', 'queued', 'generating'].includes(f.status) ? `<button class="btn alt sm" data-rs="${f.id}">Сбросить</button>` : ''}</div></div>`).join('') : '<div class="empty">Нет матчей. Создайте расписание сезона.</div>'}</div>`;

    ab.querySelectorAll('[data-c]').forEach((b: any) => b.onclick = () => { __cliCtx.AF.comp = b.dataset.c; __cliCtx.AF.round = ''; re(); });
    const admStHost = __cliCtx.$('#adm_matches_season_tickets_host');
    if (admStHost) {
      __cliCtx.ensureStadiumAct().then((sa: any) => {
        if (admStHost.isConnected && sa?.renderAdminSeasonTicketsPanel) {
          sa.renderAdminSeasonTicketsPanel(admStHost, {
            compact: true,
            onEvaluated: () => {
              __cliCtx.api('/admin/overview').then((freshOv: any) => {
                if (freshOv && Array.isArray(freshOv.teams) && __cliCtx.S.st) __cliCtx.S.st.teams = freshOv.teams;
              }).catch(() => {});
            }
          });
        }
      }).catch(() => {});
    }
    const rsel = __cliCtx.$('#rsel');
    if (rsel) rsel.onchange = (ev: any) => { __cliCtx.AF.round = ev.target.value; re(); };
    const isJuly = (v: any) => /^\d{4}-07-\d{2}$/.test(v || '');
    { const sdEl = __cliCtx.$('#sd'), rsdEl = __cliCtx.$('#real_sd'); let rsdTouched = false;
      if (sdEl) sdEl.addEventListener('change', () => { if (sdEl.value && !isJuly(sdEl.value)) { __cliCtx.toast('Игровой сезон можно начинать только в июле (реальное время — любое)', true); sdEl.value = sdEl.value.slice(0, 4) + '-07-18'; sdEl.dispatchEvent(new Event('input')); } });
      if (rsdEl) rsdEl.addEventListener('input', () => { rsdTouched = true; });
      if (sdEl && rsdEl) sdEl.addEventListener('input', () => { if (!rsdTouched) rsdEl.value = sdEl.value; }); }
    const btnGen = __cliCtx.$('#gen');
    if (btnGen) btnGen.onclick = () => {
      if (!isJuly(__cliCtx.$('#sd').value)) return __cliCtx.toast('Игровой сезон можно начинать только в июле. Реальное время можно выбрать любое.', true);
      const doGen = async () => {
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/season', { start: __cliCtx.$('#sd').value, realStart: __cliCtx.$('#real_sd').value || __cliCtx.$('#sd').value, name: __cliCtx.$('#sn').value, force: 1 }), (r: any) => `Создано матчей: ${r.fixtures}`);
        if (r) re();
      };
      if (all.length) {
        __cliCtx.confirmModal({
          title: 'Пересоздание расписания',
          msg: `Расписание этого сезона уже есть (${all.length} матчей). Создать его заново? Сыгранные матчи будут перезаписаны.`,
          okText: 'Создать расписание',
          okStyle: 'background:#0d7b51;color:#fff;font-weight:700',
          onOk: doGen
        });
      } else {
        doGen();
      }
    };
    __cliCtx.$('#btn_delete_schedule') && (__cliCtx.$('#btn_delete_schedule').onclick = () => {
      __cliCtx.confirmModal({
        title: 'Удаление расписания',
        msg: `Вы действительно хотите полностью удалить всё расписание сезона ${curSeason}? Все сыгранные и запланированные матчи чемпионатов и кубка будут стёрты.`,
        okText: '🗑️ Удалить расписание',
        okStyle: 'background:#dc2626;color:#fff;font-weight:700',
        onOk: async () => {
          await __cliCtx.api('/admin/schedule/delete', { all: true, season: curSeason });
          __cliCtx.toast('Расписание успешно удалено');
          re();
        }
      });
    });
    const btnOpenSeasonModal = __cliCtx.$('#btn_open_season_modal');
    if (btnOpenSeasonModal) {
      btnOpenSeasonModal.onclick = async () => {
        const prev = await __cliCtx.api('/season/rotation-preview');
        if (!prev) return;

        const m = __cliCtx.modal('<div id="season_modal_body">Загрузка данных...</div>', (mEl: any) => {
          const bodyEl = mEl.querySelector('#season_modal_body');

          const renderContent = (data: any) => {
            const ties = data.playoffs || [];
            const statusBadge = !data.playoffsCreated
              ? `<span style="background:#fef3c7;color:#92400e;padding:3px 9px;border-radius:4px;font-size:12px;font-weight:700">Стыки не созданы</span>`
              : (!data.playoffsAllPlayed
                ? `<span style="background:#fed7aa;color:#c2410c;padding:3px 9px;border-radius:4px;font-size:12px;font-weight:700">Сыграно: ${data.playoffsPlayed} из ${data.playoffsTotal}</span>`
                : `<span style="background:#dcfce7;color:#166534;padding:3px 9px;border-radius:4px;font-size:12px;font-weight:700">Все стыки сыграны (${data.playoffsPlayed}/${data.playoffsTotal}) ✅</span>`);

            let tiesHtml = '';
            if (ties.length) {
              tiesHtml = `<div style="display:flex;flex-direction:column;gap:9px;margin-top:12px">` + ties.map((t: any) => {
                const legs = t.legs || [];
                const isDone = t.isDone;
                const statusIcon = isDone ? '✅' : (legs.some((l: any) => l.status === 'done') ? '⏳' : '⚪');
                const badgeStyle = isDone ? 'background:#dcfce7;color:#166534;border:1px solid #bbf7d0' : 'background:#f1f5f9;color:#475569;border:1px solid #e2e8f0';

                let legsDetail = '';
                if (legs.length) {
                  legsDetail = `<div style="font-size:12px;color:#475569;margin-top:5px;display:flex;gap:12px;flex-wrap:wrap">` +
                    legs.map((l: any, i: any) => `<span>Матч ${i + 1}: <b>${l.status === 'done' ? `${l.hg}:${l.ag}${l.pen ? ` (пен. ${l.pen.hg}:${l.pen.ag})` : ''}` : 'не сыгран'}</b></span>`).join('') +
                    `</div>`;
                }

                return `
                  <div style="background:#fff;border:1px solid #d8e4dc;border-radius:7px;padding:11px 13px">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                      <div style="font-weight:600;font-size:13.5px;color:#10261c;display:flex;align-items:center;gap:6px">
                        <span>${statusIcon}</span>
                        <span style="color:#1d4ed8">${__cliCtx.e(t.categoryTitle || 'Стык')}</span>:
                        <span style="font-weight:700">${__cliCtx.e(t.title)}</span>
                      </div>
                      <span style="font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:4px;${badgeStyle}">
                        ${isDone ? 'Завершён' : (legs.some((l: any) => l.status === 'done') ? '1-й матч сыгран' : 'Ожидает')}
                      </span>
                    </div>
                    ${legsDetail}
                    <div style="font-size:12.5px;margin-top:6px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                      <div>Счёт: <b>${__cliCtx.e(t.scoreText || '—')}</b></div>
                      ${t.winnerName ? `<div style="color:${isDone ? '#15803d' : '#2563eb'};font-weight:600">🏆 ${__cliCtx.e(t.winnerNote || ('Победитель: ' + t.winnerName))}</div>` : '<div style="color:#64748b;font-size:11.5px">Победитель определится на поле</div>'}
                    </div>
                  </div>
                `;
              }).join('') + `</div>`;
            }

            let noticeBanner = '';
            if (!data.playoffsCreated) {
              noticeBanner = `<div style="margin-top:12px;background:#fffbeb;border:1px solid #fde68a;border-radius:6px;padding:12px 14px;color:#92400e;font-size:13px;line-height:1.5">
                <b>⚠️ Стыковые матчи еще не созданы!</b><br>
                Нажмите «Создать переходные матчи во всех лигах» ниже, чтобы сформировать матчи между РПЛ, Первой лигой, Второй лигой и Медиалигой.
              </div>`;
            } else if (!data.playoffsAllPlayed) {
              noticeBanner = `<div style="margin-top:12px;background:#fff7ed;border:1px solid #fed7aa;border-radius:6px;padding:12px 14px;color:#9a3412;font-size:13px;line-height:1.5">
                <b>⏳ Необходимо сыграть все переходные матчи (сыграно ${data.playoffsPlayed} из ${data.playoffsTotal})!</b><br>
                Вы можете нажать «Сыграть все стыковые матчи» для быстрой симуляции или запустить их в общем расписании. Полный переход станет доступен после окончания всех стыков.
              </div>`;
            } else {
              noticeBanner = `<div style="margin-top:12px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:6px;padding:12px 14px;color:#166534;font-size:13px;line-height:1.5">
                <b>✅ Все переходные стыковые матчи завершены (${data.playoffsPlayed}/${data.playoffsTotal})!</b><br>
                Победители определены на футбольном поле. Теперь можно подтвердить окончательный переход к новому сезону ${__cliCtx.e(data.nextSeason)}.
              </div>`;
            }

            bodyEl.innerHTML = `
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;background:#3b82f6;color:#fff;border-radius:5px;font-size:14px">🔄</span>
                <h2 style="margin:0;font-size:18px;font-weight:700;color:#0d2f21">Переход к сезону ${__cliCtx.e(data.nextSeason)}</h2>
              </div>
              <div style="color:var(--muted);font-size:13.5px;margin-bottom:16px;line-height:1.45">
                По регламенту соревнований ротация включает прямой обмен, переходные стыковые матчи во всех лигах и генерацию календаря нового сезона:
              </div>

              <div style="border:1px solid #d8e4dc;background:#f5f9f6;border-radius:8px;padding:16px 18px;margin-bottom:18px">
                <div style="color:#dc2626;font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;margin-bottom:6px">
                  <span>⬇️</span><span>Прямой вылет из РПЛ в Первую лигу (15–16 места):</span>
                </div>
                <div style="margin-left:14px;font-size:13.5px;line-height:1.6;color:var(--ink)">
                  • <b>${__cliCtx.e(data.relegations[0]?.name || 'ЦСКА')}</b> (${data.relegations[0]?.place || 15}-е место, ${data.relegations[0]?.pts || 0} очк.)<br>
                  • <b>${__cliCtx.e(data.relegations[1]?.name || 'Акрон')}</b> (${data.relegations[1]?.place || 16}-е место, ${data.relegations[1]?.pts || 0} очк.)
                </div>

                <div style="color:#16a34a;font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;margin-top:14px;margin-bottom:6px">
                  <span>⬆️</span><span>Прямой выход из Первой лиги в РПЛ (1–2 места):</span>
                </div>
                <div style="margin-left:14px;font-size:13.5px;line-height:1.6;color:var(--ink)">
                  • <b>${__cliCtx.e(data.promotions[0]?.name || 'Арсенал Тула')}</b> (${data.promotions[0]?.place || 1}-е место, ${data.promotions[0]?.pts || 0} очк.)<br>
                  • <b>${__cliCtx.e(data.promotions[1]?.name || 'Велес')}</b> (${data.promotions[1]?.place || 2}-е место, ${data.promotions[1]?.pts || 0} очк.)
                </div>

                <div style="border-top:1px solid #d8e4dc;margin-top:16px;padding-top:14px">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
                    <div style="color:#2563eb;font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px">
                      <span>⚔️</span><span>Переходные стыковые матчи во всех лигах:</span>
                    </div>
                    <div>${statusBadge}</div>
                  </div>

                  <div style="display:flex;gap:10px;flex-wrap:wrap;margin:10px 0">
                    <button id="btn_modal_create_playoffs" class="btn" style="background:#2563eb;color:#fff;font-weight:700;padding:8px 14px;font-size:13px;border-radius:6px;cursor:pointer">
                      ${data.playoffsCreated ? '🔄 Пересоздать стыковые матчи' : '⚔️ Создать переходные матчи во всех лигах'}
                    </button>
                    ${data.playoffsCreated && !data.playoffsAllPlayed ? `
                      <button id="btn_modal_run_playoffs" class="btn" style="background:#ea580c;color:#fff;font-weight:700;padding:8px 14px;font-size:13px;border-radius:6px;cursor:pointer">
                        ⚡ Сыграть все стыковые матчи (${data.playoffsTotal - data.playoffsPlayed} ост.)
                      </button>
                    ` : ''}
                  </div>

                  ${tiesHtml}
                  ${noticeBanner}
                </div>
              </div>

              ${data.supercup ? `
                <div style="border:1px solid #fde047;background:#fefce8;border-radius:8px;padding:12px 16px;margin-bottom:18px">
                  <div style="color:#854d0e;font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px;margin-bottom:6px">
                    <span>🏆</span><span>Суперкубок России нового сезона (${__cliCtx.e(data.nextSeason)}):</span>
                  </div>
                  <div style="font-size:14.5px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:8px;margin:6px 0">
                    <img src="${__cliCtx.e(data.supercup.homeLogo || '')}" style="width:24px;height:24px;object-fit:contain" onerror="this.style.display='none'">
                    <span>${__cliCtx.e(data.supercup.homeName || '')}</span>
                    <span style="color:#64748b;font-weight:400;margin:0 4px">против</span>
                    <img src="${__cliCtx.e(data.supercup.awayLogo || '')}" style="width:24px;height:24px;object-fit:contain" onerror="this.style.display='none'">
                    <span>${__cliCtx.e(data.supercup.awayName || '')}</span>
                  </div>
                  <div style="font-size:12px;color:#a16207;line-height:1.4">${__cliCtx.e(data.supercup.reason || '')}</div>
                </div>
              ` : ''}

              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px">
                <div>
                  <label style="display:block;font-size:13px;font-weight:600;color:#2b4235;margin-bottom:6px">Название нового сезона</label>
                  <input id="modal_season_name" value="${__cliCtx.e(data.nextSeason)}" style="width:100%;height:38px;padding:6px 12px;border:1px solid #cdd9d0;border-radius:6px;font-size:14px;background:#fff">
                </div>
                <div>
                  <label style="display:block;font-size:13px;font-weight:600;color:#2b4235;margin-bottom:6px">Дата старта нового сезона</label>
                  <input id="modal_season_date" type="date" value="${__cliCtx.e(data.defaultStartDate)}" style="width:100%;height:38px;padding:6px 12px;border:1px solid #cdd9d0;border-radius:6px;font-size:14px;background:#fff">
                </div>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
                <button id="modal_cancel_btn" class="btn alt" style="padding:10px 22px;border-radius:6px;font-weight:600;background:#f3f6f3;border:1px solid #cdd9d0;color:var(--ink);cursor:pointer">Отмена</button>
                ${data.canRotate ? `
                  <button id="modal_confirm_btn" class="btn" style="flex:1;padding:10px 20px;border-radius:6px;font-weight:700;background:#0d7b51;color:#fff;border:none;cursor:pointer">
                    🚀 Подтвердить полный переход к сезону ${__cliCtx.e(data.nextSeason)}
                  </button>
                ` : `
                  <button id="modal_confirm_btn" disabled class="btn" style="flex:1;padding:10px 20px;border-radius:6px;font-weight:700;background:#9ca3af;color:#fff;border:none;cursor:not-allowed;opacity:0.65" title="Сначала сыграйте все стыковые матчи">
                    🔒 Полный переход заблокирован (сыграйте все стыки: ${data.playoffsPlayed}/${data.playoffsTotal})
                  </button>
                `}
              </div>
            `;

            // Bind handlers
            bodyEl.querySelector('#modal_cancel_btn').onclick = () => { mEl.remove(); re(); };

            const btnCreate = bodyEl.querySelector('#btn_modal_create_playoffs');
            if (btnCreate) {
              btnCreate.onclick = async () => {
                btnCreate.disabled = true;
                btnCreate.innerText = 'Создание стыковых матчей...';
                const r = await __cliCtx.act(() => __cliCtx.api('/admin/playoffs/generate', {}), 'Переходные стыковые матчи созданы во всех лигах!');
                if (r) {
                  const fresh = await __cliCtx.api('/season/rotation-preview');
                  renderContent(fresh);
                } else {
                  btnCreate.disabled = false;
                  btnCreate.innerText = '⚔️ Создать переходные матчи во всех лигах';
                }
              };
            }

            const btnRun = bodyEl.querySelector('#btn_modal_run_playoffs');
            if (btnRun) {
              btnRun.onclick = async () => {
                btnRun.disabled = true;
                btnRun.innerText = 'Симуляция матчей...';
                const r = await __cliCtx.act(() => __cliCtx.api('/admin/playoffs/run-all', {}), 'Все стыковые матчи сыграны!');
                if (r) {
                  const fresh = await __cliCtx.api('/season/rotation-preview');
                  renderContent(fresh);
                } else {
                  btnRun.disabled = false;
                  btnRun.innerText = '⚡ Сыграть все стыковые матчи';
                }
              };
            }

            const btnConfirm = bodyEl.querySelector('#modal_confirm_btn');
            if (btnConfirm && data.canRotate) {
              btnConfirm.onclick = async () => {
                const nextSeasonVal = bodyEl.querySelector('#modal_season_name').value.trim();
                const startDateVal = bodyEl.querySelector('#modal_season_date').value.trim();
                if (!nextSeasonVal) return __cliCtx.toast('Укажите название сезона', true);
                if (startDateVal && !/^\d{4}-07-\d{2}$/.test(startDateVal)) return __cliCtx.toast('Игровой сезон можно начинать только в июле', true);
                btnConfirm.disabled = true;
                btnConfirm.innerText = 'Выполняется полный переход...';
                const res = await __cliCtx.act(() => __cliCtx.api('/season/switch', { rotate: true, nextSeason: nextSeasonVal, startDate: startDateVal }), (r: any) => `Сезон успешно сменён на ${r.season}!`);
                if (res) {
                  mEl.remove();
                  __cliCtx.S.st = await __cliCtx.api('/state');
                  __cliCtx.drawChrome();
                  re();
                } else {
                  btnConfirm.disabled = false;
                  btnConfirm.innerText = `Подтвердить полный переход к сезону ${__cliCtx.e(data.nextSeason)}`;
                }
              };
            }
          };

          renderContent(prev);
        });
      };
    }
    const btnRecalcRt = __cliCtx.$('#btn_recalc_realtimes');
    __cliCtx.bindSeasonBreakAdminCard(ab, ov.seasonBreak, async () => {
      try { __cliCtx.S.st = await __cliCtx.api('/state'); __cliCtx.drawChrome(); } catch {}
      re();
    });
    if (btnRecalcRt) {
      btnRecalcRt.onclick = async () => {
        const rsd = __cliCtx.$('#real_sd')?.value || '';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/schedule/real-times', { realStartDate: rsd }), 'Реальное время пересчитано (Суперкубок 1-м, РПЛ и Кубок в разные дни)');
        if (r) { __cliCtx.S.st = await __cliCtx.api('/state'); re(); }
      };
    }
    const btnRunR = ab.querySelector('#runr');
    if (btnRunR) btnRunR.onclick = async () => {
      const comp = __cliCtx.AF.comp, rd = list[0]?.round;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/run', { comp, round: rd }), (r: any) => `Запущено: ${r.full} с трансляцией, ${r.bg} со счётом`);
      if (r) setTimeout(re, 800);
    };
    const btnMoveRoundDate = __cliCtx.$('#btn_move_round_date');
    if (btnMoveRoundDate) {
      btnMoveRoundDate.onclick = async () => {
        const rDate = (__cliCtx.$('#round_real_date')?.value || '').trim();
        const markPostponed = !!__cliCtx.$('#adm_round_mark_postponed')?.checked;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(rDate)) return __cliCtx.toast('Укажите дату переноса тура', true);
        const r = await __cliCtx.act(
          () => __cliCtx.api('/admin/round/real-date', { comp: __cliCtx.AF.comp, label: __cliCtx.AF.round, ids: list.map((f: any) => f.id), realDate: rDate, ...(markPostponed ? { postponed: true } : {}) }),
          (res: any) => `Дата тура изменена на ${__cliCtx.fmtD(rDate)} (матчей: ${res.updated}${markPostponed ? ', отмечен как перенос' : ''}, время сохранено)`
        );
        if (r) {
          __cliCtx.S.st = await __cliCtx.api('/state');
          re();
        }
      };
    }
    ab.querySelectorAll('[data-adm-rslot]').forEach((b: any) => b.onclick = async () => {
      const slot = b.dataset.admRslot;
      const r = await __cliCtx.act(
        () => __cliCtx.api('/admin/round/real-time', { comp: __cliCtx.AF.comp, label: __cliCtx.AF.round, ids: list.map((f: any) => f.id), slot }),
        (res: any) => `Время тура: ${res.slotLabel} (матчей обновлено: ${res.updated})`
      );
      if (r) {
        __cliCtx.S.st = await __cliCtx.api('/state');
        re();
      }
    });
    const btnMoveRoundTime = __cliCtx.$('#btn_move_round_time');
    if (btnMoveRoundTime) {
      btnMoveRoundTime.onclick = async () => {
        const rt = (__cliCtx.$('#adm_round_real_time')?.value || '').trim();
        if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(rt)) return __cliCtx.toast('Укажите время в формате ЧЧ:ММ', true);
        const r = await __cliCtx.act(
          () => __cliCtx.api('/admin/round/real-time', { comp: __cliCtx.AF.comp, label: __cliCtx.AF.round, ids: list.map((f: any) => f.id), realTime: rt }),
          (res: any) => `Время ${res.slotLabel} МСК поставлено всему туру (матчей: ${res.updated})`
        );
        if (r) {
          __cliCtx.S.st = await __cliCtx.api('/state');
          re();
        }
      };
    }
    ab.querySelectorAll('[data-run]').forEach((b: any) => b.onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/run', { fid: b.dataset.run }), (r: any) => r.full ? 'Матч запущен, идёт подготовка' : 'Счёт готов');
      if (r) setTimeout(re, 800);
    });
    ab.querySelectorAll('[data-rs]').forEach((b: any) => b.onclick = async () => {
      if (confirm('Сбросить матч? Результат и статистика пропадут.')) {
        await __cliCtx.act(() => __cliCtx.api('/admin/fixture', { id: b.dataset.rs, reset: 1 }), 'Сброшен');
        re();
      }
    });
    ab.querySelectorAll('[data-lu]').forEach((b: any) => b.onclick = async () => {
      const l = await __cliCtx.api('/admin/lineups/' + b.dataset.lu);
      __cliCtx.modal(['home', 'away'].map((s: any) => {
        const badge = l[s].submitted
          ? '<span class="tag" style="background:#dcfce7;color:#166534">👤 подан</span>'
          : l[s].pendingAiLineup && !(l[s].starters || []).length
            ? '<span class="tag" style="background:#fffbeb;color:#92400e">⏳ ИИ сформирует перед матчем</span>'
            : (l[s].hasOwner === false || l[s].aiGenerated
              ? '<span class="tag" style="background:#eff6ff;color:#1d4ed8">🤖 ИИ-состав и тактика</span>'
              : '<span class="tag" style="background:#fee2e2;color:#991b1b">⚠️ не подан (риск ТП)</span>');
        const body = l[s].pendingAiLineup && !(l[s].starters || []).length
          ? '<p class="small muted">Состав и тактика для клуба без владельца будут выбраны нейросетью перед началом матча.</p>'
          : `<p class="small"><b>Старт:</b> ${__cliCtx.e((l[s].starters || []).join(', '))}<br><b>Скамейка:</b> ${__cliCtx.e((l[s].bench || []).join(', '))}${l[s].roleSummary?.length ? `<br><b>Стандарты/капитан:</b> ${__cliCtx.e(l[s].roleSummary.join('; '))}` : ''}${l[s].plannedSubsSummary?.length ? `<br><b>Плановые замены:</b> ${__cliCtx.e(l[s].plannedSubsSummary.join('; '))}` : ''}${l[s].slotMismatches?.length ? `<br><span style="color:#b45309"><b>Перестановки в схеме:</b> ${__cliCtx.e(l[s].slotMismatches.join('; '))}</span>` : ''}</p>`;
        return `<div class="row" style="gap:10px;flex-wrap:wrap">${l[s].logo ? `<img class="t-logo md" src="${l[s].logo}" alt=""/>` : ''}<h3 style="margin:0">${__cliCtx.e(l[s].team)} · ${__cliCtx.e(l[s].formation)} ${badge}</h3></div>${body}<div class="qa small">Тактика: ${__cliCtx.e(l[s].tactics || '—')}\nРечь тренера: ${__cliCtx.e(l[s].speech || '(молчание)')}\nТренировки: ${__cliCtx.e(l[s].training || '—')}</div>`;
      }).join('<hr>'));
    });
    ab.querySelectorAll('[data-ed]').forEach((b: any) => b.onclick = () => {
      window.openMatchScheduleModal?.(b.dataset.ed, () => re());
    });
    ab.querySelectorAll('[data-edref]').forEach((b: any) => b.onclick = () => {
      window.openMatchRefereeModal?.(b.dataset.edref, () => re());
    });
    ab.querySelectorAll('[data-norestr]').forEach((b: any) => b.onclick = async () => {
      const fxObj = list.find((x: any) => x.id === b.dataset.norestr);
      if (!fxObj) return;
      const nextVal = !fxObj.noRestrictions;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/fixture', { id: fxObj.id, noRestrictions: nextVal }), nextVal ? 'Все ограничения на матч сняты' : 'Стандартные ограничения возвращены');
      if (r) re();
    });
    ab.querySelectorAll('[data-tech]').forEach((b: any) => b.onclick = () => {
      window.openTechDefeatModal?.(b.dataset.tech, () => re());
    });
    ab.querySelectorAll('[data-mot]').forEach((b: any) => b.onclick = async () => {
      const fxObj = list.find((x: any) => x.id === b.dataset.mot);
      if (!fxObj) return;
      const mode = fxObj.matchOfTheTourManual === true ? 'auto' : 'pin';
      const r = await __cliCtx.act(
        () => __cliCtx.api('/admin/match-of-the-tour', { id: fxObj.id, mode }),
        () => mode === 'pin' ? 'Матч закреплён как «Матч тура»' : 'Включён автовыбор «Матча тура»'
      );
      if (r) re();
    });
  }
  else if (__cliCtx.AT === 'draw') {
    const drawData = await __cliCtx.api('/draw/data').catch(() => null);
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const cupState = drawData?.currentCupState || {};
    const rplGroups = cupState.rplGroups || {};
    const hasRplGroups = Object.keys(rplGroups).length > 0;
    const hasRegionsPairs = !!drawData?.hasRegionsPairs;
    const hasMediaCup = !!drawData?.hasMediaCup;
    const anyGroupsExist = hasRplGroups || hasRegionsPairs || hasMediaCup;

    ab.innerHTML = `
    <div class="draw-admin-banner">
      <div class="draw-banner-content">
        <div class="draw-banner-title">
          <span class="draw-live-dot"></span>
          <span>Прямой эфир: Жеребьёвка Кубка России и Медиалиги</span>
          <span class="draw-tag-highlight">ТВ-Студия · Останкино</span>
        </div>
        <p class="draw-banner-desc">
          Торжественная церемония определения сетки турниров с анимированным лототроном, вытягиванием капсул с шарами, живым комментированием матчевых экспертов и реакциями зрителей.
        </p>
      </div>
      <div class="draw-banner-actions">
        <a href="#/draw" class="draw-launch-btn">📺 Открыть прямой эфир жеребьёвки →</a>
      </div>
    </div>

    <div class="panel" style="margin-bottom:16px;background:#fef2f2;border:1.5px solid #fecaca;border-radius:10px;padding:14px 18px">
      <div class="row sp" style="flex-wrap:wrap;gap:12px;align-items:center">
        <div>
          <div style="font-weight:800;color:#991b1b;font-size:15px;display:flex;align-items:center;gap:6px">
            <span>🗑️ Управление и удаление групп / сетки турниров</span>
          </div>
          <div class="small" style="color:#7f1d1d;margin-top:3px;line-height:1.4">
            Вы можете удалить группы и сетку сразу во <b>всех 3 турнирах</b> или очистить <b>только какой-то один</b> турнир для проведения новой жеребьёвки.
          </div>
          <div class="small muted" style="margin-top:6px;display:flex;gap:12px;flex-wrap:wrap">
            <span>Путь РПЛ: <b>${hasRplGroups ? '✅ 4 группы' : '—'}</b></span>
            <span>Путь Регионов: <b>${hasRegionsPairs ? `✅ ${drawData.regionsQual1FixturesCount || 0} матчей` : '—'}</b></span>
            <span>Медиалига: <b>${hasMediaCup ? `✅ ${drawData.mediaCupFixturesCount || 0} матчей` : '—'}</b></span>
          </div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button class="btn sm" id="btn_clear_all_draw_groups" style="background:#dc2626;color:#fff;font-weight:700;box-shadow:0 2px 8px rgba(220,38,38,0.25)" ${!anyGroupsExist ? 'disabled title="Нет сформированных групп"' : ''}>
            💥 Удалить группы сразу во всех 3 турнирах
          </button>
        </div>
      </div>
    </div>

    <div class="grid g3">
      <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="font-size:24px;margin-bottom:8px">🏆</div>
          <h3 style="margin:0 0 6px">Кубок России · Путь РПЛ</h3>
          <p class="small muted" style="margin-bottom:12px">16 клубов элиты разбиваются на 4 группы по 4 команды (A, B, C, D) через 4 корзины посева.</p>
          <div style="margin-bottom:14px;font-size:12.5px">
            Статус: <b>${hasRplGroups ? '✅ Группы сформированы' : '⏳ Жеребьёвка ожидает проведения'}</b>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
          <a href="#/draw" class="btn" style="display:block;text-align:center;background:#1b5c3f;color:#fff;font-weight:700">Провести жеребьёвку РПЛ →</a>
          <button class="btn alt sm" data-del-groups="cup_rpl" style="color:#b91c1c;border-color:#fca5a5" ${!hasRplGroups ? 'disabled' : ''}>🗑️ Удалить группы Пути РПЛ</button>
        </div>
      </div>

      <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="font-size:24px;margin-bottom:8px">⚡</div>
          <h3 style="margin:0 0 6px">Путь Регионов · 1-й раунд</h3>
          <p class="small muted" style="margin-bottom:12px">Звёзды Медиалиги (Амкал, 2Drots, Броуки, Десятка, Lit Energy) против амбициозных клубов Второй лиги России.</p>
          <div style="margin-bottom:14px;font-size:12.5px">
            Статус: <b>${hasRegionsPairs ? `✅ Пары сформированы (${drawData?.regionsQual1FixturesCount || 0} матчей)` : '⏳ Ожидают жеребьёвки'}</b>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
          <a href="#/draw" class="btn" style="display:block;text-align:center;background:#0d7b51;color:#fff;font-weight:700">Жеребьёвка 1-го раунда →</a>
          <button class="btn alt sm" data-del-groups="cup_regions" style="color:#b91c1c;border-color:#fca5a5" ${!hasRegionsPairs ? 'disabled' : ''}>🗑️ Удалить пары 1-го раунда</button>
        </div>
      </div>

      <div class="panel" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="font-size:24px;margin-bottom:8px">👑</div>
          <h3 style="margin:0 0 6px">Winline Кубок Медиалиги</h3>
          <p class="small muted" style="margin-bottom:12px">Отдельный турнир для медиафутбольных грандов: жеребьёвка группового этапа или сетки плей-офф с матчами в Москве.</p>
          <div style="margin-bottom:14px;font-size:12.5px">
            Статус: <b>${hasMediaCup ? `✅ Сетка / группы сформированы (${drawData?.mediaCupFixturesCount || 0} матчей)` : '⏳ Ожидают жеребьёвки'}</b>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px">
          <a href="#/draw" class="btn" style="display:block;text-align:center;background:#f0c419;color:#0d2f21;font-weight:800">Жеребьёвка Медиалиги →</a>
          <button class="btn alt sm" data-del-groups="media_cup" style="color:#b91c1c;border-color:#fca5a5" ${!hasMediaCup ? 'disabled' : ''}>🗑️ Удалить группы / сетку Медиалиги</button>
        </div>
      </div>
    </div>

    ${hasRplGroups ? `
    <div class="panel" style="margin-top:16px">
      <h3>Текущие группы Пути РПЛ</h3>
      <div class="draw-groups-grid">
        ${['A', 'B', 'C', 'D'].map((gid: any) => {
          const grp = rplGroups[gid] || { teams: [] };
          return `
          <div class="draw-group-box">
            <div class="draw-group-head">Группа ${gid}</div>
            <div class="draw-slots-list">
              ${(grp.teams || []).map((tid: any, idx: any) => `
                <div class="draw-slot-row filled">
                  <div class="draw-slot-num">${idx + 1}</div>
                  <img class="t-logo sm" src="${__cliCtx.teamLogo(tid)}" style="width:20px;height:20px;object-fit:contain" alt=""/>
                  <div style="font-weight:700">${__cliCtx.e(__cliCtx.teamName(tid))}</div>
                </div>
              `).join('')}
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>` : ''}
    `;

    const btnClearAll = ab.querySelector('#btn_clear_all_draw_groups');
    if (btnClearAll) {
      btnClearAll.onclick = async () => {
        if (!confirm('Вы уверены, что хотите удалить группы и сетку сразу во ВСЕХ 3 турнирах (Путь РПЛ, Путь Регионов, Кубок Медиалиги)?')) return;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/draw/clear-groups', { tournament: 'all' }), 'Группы во всех 3 турнирах успешно удалены');
        if (r) {
          __cliCtx.S.st = await __cliCtx.api('/state');
          re();
        }
      };
    }

    ab.querySelectorAll('[data-del-groups]').forEach((btn: any) => {
      btn.onclick = async () => {
        const t = btn.dataset.delGroups;
        const titles: Record<string, any> = {
          cup_rpl: 'группы Кубка России (Путь РПЛ)',
          cup_regions: 'пары 1-го раунда Пути Регионов',
          media_cup: 'группы и сетку турнира Winline Кубок Медиалиги'
        };
        if (!confirm(`Удалить ${titles[t] || 'группы этого турнира'}?`)) return;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/draw/clear-groups', { tournament: t }), 'Группы турнира успешно удалены');
        if (r) {
          __cliCtx.S.st = await __cliCtx.api('/state');
          re();
        }
      };
    });
  }
  else if (__cliCtx.AT === 'clubs') {
    const isNatTeam = (t: any) => !!(t && (t.national || t.nationalForeign || String(t.id || '').startsWith('tm_nt') || t.comp === 'national' || t.comp === 'national_u21'));
    const teamCatLabel = (t: any) => {
      if (isNatTeam(t)) {
        if (t.id === 'tm_nt_main') return '🇷🇺 Сборная России';
        if (t.id === 'tm_nt_u21') return '🇷🇺 Сборная России U21';
        return t.comp === 'national_u21' ? '🏳️ Сборная U21' : '🏳️ Сборная';
      }
      return t.comp === 'europe' ? '🌍 Европа' : __cliCtx.compName(t.comp);
    };
    const natClubs = T.filter(isNatTeam);
    const euClubs = T.filter((t: any) => !isNatTeam(t) && t.comp === 'europe');
    const ruClubs = T.filter((t: any) => !isNatTeam(t) && t.comp !== 'europe');
    const ownedClubs = T.filter((t: any) => !!t.hasOwner);
    const aiClubs = T.filter((t: any) => !t.hasOwner);
    const shownTeams = __cliCtx.AC_FILT === 'national'
      ? natClubs
      : (__cliCtx.AC_FILT === 'europe'
          ? euClubs
          : (__cliCtx.AC_FILT === 'ru'
              ? ruClubs
              : (__cliCtx.AC_FILT === 'owned' ? ownedClubs : (__cliCtx.AC_FILT === 'ai' ? aiClubs : T))));
    ab.innerHTML = `<div class="panel">
      <div class="row sp" style="flex-wrap:wrap;gap:8px">
        <h3>Команды и логотипы (${shownTeams.length} из ${T.length})</h3>
        <span class="row" style="gap:8px;flex-wrap:wrap">
          <button class="btn" id="imp_tm" style="background:#0f766e;color:#fff">🌐 Состав с Transfermarkt</button>
          <button class="btn alt" id="impsq">📥 Импорт составов из файла</button>
          <button class="btn" id="addt_nat" style="background:#047857;color:#fff">+ 🏳️ Сборная</button>
          <button class="btn" id="addt_eu" style="background:#4338ca;color:#fff">+ 🌍 Клуб Европы / свой</button>
          <button class="btn" id="addt">+ Новая команда</button>
        </span>
      </div>
      <div class="row" style="gap:6px;margin:10px 0;flex-wrap:wrap">
        <button type="button" class="btn sm ${__cliCtx.AC_FILT === 'all' ? 'on' : 'alt'}" data-ac-filt="all">Все команды (${T.length})</button>
        <button type="button" class="btn sm ${__cliCtx.AC_FILT === 'owned' ? 'on' : 'alt'}" data-ac-filt="owned" style="${__cliCtx.AC_FILT === 'owned' ? 'background:#15803d;color:#fff' : 'border-color:#86efac;color:#166534'}">👤 С владельцем (${ownedClubs.length})</button>
        <button type="button" class="btn sm ${__cliCtx.AC_FILT === 'ai' ? 'on' : 'alt'}" data-ac-filt="ai" style="${__cliCtx.AC_FILT === 'ai' ? 'background:#1d4ed8;color:#fff' : 'border-color:#93c5fd;color:#1e40af'}">🤖 Без владельца · ИИ (${aiClubs.length})</button>
        <button type="button" class="btn sm ${__cliCtx.AC_FILT === 'ru' ? 'on' : 'alt'}" data-ac-filt="ru">🏆 Лиги России и Медиалига (${ruClubs.length})</button>
        <button type="button" class="btn sm ${__cliCtx.AC_FILT === 'europe' ? 'on' : 'alt'}" data-ac-filt="europe" style="${__cliCtx.AC_FILT === 'europe' ? 'background:#4338ca;color:#fff' : 'border-color:#a5b4fc;color:#3730a3'}">🌍 Европа / пользовательские (${euClubs.length})</button>
        <button type="button" class="btn sm ${__cliCtx.AC_FILT === 'national' ? 'on' : 'alt'}" data-ac-filt="national" style="${__cliCtx.AC_FILT === 'national' ? 'background:#047857;color:#fff' : 'border-color:#6ee7b7;color:#065f46'}">🏳️ Сборные (${natClubs.length})</button>
      </div>
      <p class="muted small"><b>Разделение управления:</b> клубам <b>👤 с владельцем</b> при невыполнении обязательств (заявка, штаб, состав, выезд) назначается ТП 0:3; клубам и сборным <b>🤖 без владельца</b> подавать состав вручную не нужно — ИИ сам выбирает состав и тактику без ТП.</p>
      <div class="wrap"><table><thead><tr><th class="l">Эмблема</th><th class="l">Команда</th><th class="l">Репутация</th><th class="l">Управление</th><th class="l">Лига / Категория</th><th class="l">Код</th><th>В составе</th><th>Заявка на сезон</th><th></th></tr></thead><tbody>${shownTeams.map((t: any) => {
        const isNat = isNatTeam(t);
        const isExtended = isNat || t.comp === 'europe';
        const catBadge = isNat
          ? `<span class="tag sm" style="background:#ecfdf5;color:#065f46;border-color:#a7f3d0">${__cliCtx.e(teamCatLabel(t))}</span>`
          : (t.comp === 'europe'
              ? '<span class="tag sm" style="background:#eef2ff;color:#3730a3;border-color:#c7d2fe">🌍 Европа</span>'
              : __cliCtx.e(__cliCtx.compName(t.comp)));
        return `<tr>
        <td class="l"><img class="t-logo md" src="${t.logo}" alt="${__cliCtx.e(t.name)}"/></td>
        <td class="l"><b>${__cliCtx.e(t.name)}</b>${t.country && isExtended ? `<div class="small muted">${isNat ? '🏳️' : '🌍'} ${__cliCtx.e(t.country)}</div>` : ''}${t.stadium ? `<div class="small muted"><button type="button" data-open-stadium="${__cliCtx.e(t.stadiumId || t.id)}" style="background:none;border:0;padding:0;color:var(--green);cursor:pointer;font-size:12px;text-align:left">🏟 ${__cliCtx.e(t.stadium)}${t.city ? ` · ${__cliCtx.e(t.city)}` : ''}${t.stadiumInfo?.capacity ? ` (${Number(t.stadiumInfo.capacity).toLocaleString('ru-RU')})` : ''}</button></div>` : ''}</td>
        <td class="l" style="white-space:nowrap">
          <button type="button" class="btn alt sm" data-edit-rep="${t.id}" style="background:#fefce8;border-color:#fde047;color:#854d0e;font-weight:700" title="Изменить репутацию и народный рейтинг клуба">⭐ ${Number(t.reputation ?? 60)}/100</button>
          <div class="small muted" style="margin-top:2px">🔥 ${Math.round(Number(t.fanPoints ?? 35))}/100</div>
        </td>
        <td class="l" style="white-space:nowrap">
          <div class="row" style="gap:4px;align-items:center;flex-wrap:nowrap">
            <button type="button" class="btn sm" data-toggle-owner="${t.id}" data-cur-owner="${t.hasOwner ? '1' : '0'}" style="${t.hasOwner ? 'background:#dcfce7;color:#166534;border:1px solid #86efac' : 'background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe'}" title="${t.hasOwner ? 'Есть владелец (строгие обязательства, иначе ТП). Нажмите, чтобы передать ИИ' : 'Без владельца (ИИ выбирает состав и тактику, ТП не назначается). Нажмите, чтобы назначить владельца'}">${t.hasOwner ? '👤 Владелец' : '🤖 ИИ (без ТП)'}</button>
            ${t.hasOwner ? `<button type="button" class="btn sm" data-kick-owner="${t.id}" data-kick-name="${__cliCtx.e(t.name)}" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5" title="Убрать пользователя из клуба, сбросить сессии/Telegram и обновить код входа">🚫 Убрать</button>` : ''}
          </div>
        </td>
        <td class="l">${catBadge}</td>
        <td class="l">${t.code ? `<span class="code" data-cp="${t.code}" style="cursor:pointer" title="Скопировать">${t.code}</span>` : '<span class="muted">—</span>'}</td>
        <td><b>${t.roster ?? t.squad}</b></td>
        <td>${isExtended ? `<b>${t.squad}</b> <span class="muted small">в заявке</span>` : `<b>${t.squad}/28</b> ${t.submitted ? '<span class="tag" style="background:#dcfce7;color:#166534;font-size:11px">подана</span>' : (t.hasOwner ? '<span class="muted small">черновик</span>' : '<span class="tag sm" style="background:#eff6ff;color:#1d4ed8;font-size:11px">авто ИИ</span>')}`}</td>
        <td class="l" style="white-space:nowrap"><button class="btn sm" data-tm-team="${t.id}" style="background:#0f766e;color:#fff" title="Подтянуть актуальный состав с Transfermarkt">🌐 ТМ</button> <button class="btn alt sm" data-populate-club="${t.id}" title="Наполнить команду: создать игроков или переместить из других команд">👥 Наполнить</button> <button class="btn alt sm" data-club-squad="${t.id}" title="Открыть состав команды">Состав</button> <button class="btn alt sm" data-te="${t.id}">Изменить</button> <button class="btn alt sm" data-im="${t.id}">Загрузить</button></td>
      </tr>`;
      }).join('') || `<tr><td colspan="9" class="empty">${__cliCtx.AC_FILT === 'national' ? 'В этом разделе пока нет сборных. Нажмите «+ 🏳️ Сборная» или «🌐 Состав с Transfermarkt».' : 'В этом разделе пока нет команд.'}</td></tr>`}</tbody></table></div>
    </div>`;

    ab.querySelectorAll('[data-ac-filt]').forEach((b: any) => b.onclick = () => { __cliCtx.AC_FILT = b.dataset.acFilt || 'all'; re(); });
    ab.querySelectorAll('[data-cp]').forEach((s: any) => s.onclick = () => { navigator.clipboard?.writeText(s.dataset.cp); __cliCtx.toast('Код скопирован'); });
    ab.querySelectorAll('[data-toggle-owner]').forEach((b: any) => b.onclick = async () => {
      const nextOwned = b.dataset.curOwner !== '1';
      b.disabled = true;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/team-owner', { teamId: b.dataset.toggleOwner, hasOwner: nextOwned }),
        (res: any) => res.hasOwner ? `«${res.team?.name}»: назначен статус «С владельцем» (ТП за невыполнение)` : `«${res.team?.name}»: переведён под управление ИИ (без ТП)`);
      if (r) re();
      else b.disabled = false;
    });
    ab.querySelectorAll('[data-kick-owner]').forEach((b: any) => b.onclick = () => {
      openRemoveClubUserModal({
        teamId: b.dataset.kickOwner,
        teamName: b.dataset.kickName || ''
      }, () => re());
    });

    const openPopulateClubModal = (targetTeam: any, onDone: any) => {
      let popMode = 'move';
      let popSrc = '';
      let popQ = '';
      let popSelected = new Set();
      let popList: any = [];
      let popChanged = false;
      const natOpts = T.filter((x: any) => x.id !== targetTeam.id && isNatTeam(x));
      const euOpts = T.filter((x: any) => x.id !== targetTeam.id && !isNatTeam(x) && x.comp === 'europe');
      const ruOpts = T.filter((x: any) => x.id !== targetTeam.id && !isNatTeam(x) && x.comp !== 'europe');
      const m = __cliCtx.modal(`
        <h3>👥 Наполнить команду: ${__cliCtx.e(targetTeam.name)}</h3>
        <div class="row sp" style="flex-wrap:wrap;gap:8px;margin-bottom:10px;padding:8px 10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px">
          <div class="row" style="gap:8px;align-items:center">
            ${targetTeam.logo ? `<img class="t-logo sm" src="${targetTeam.logo}" alt=""/>` : ''}
            <div>
              <b>${__cliCtx.e(targetTeam.name)}</b>
              <div class="small muted">${__cliCtx.e(teamCatLabel(targetTeam))}${targetTeam.country ? ` · ${__cliCtx.e(targetTeam.country)}` : ''}</div>
            </div>
          </div>
          <div id="pop_roster_badge" class="tag">В составе: ${targetTeam.roster ?? targetTeam.squad ?? 0}</div>
        </div>
        <div class="tabs" style="margin-bottom:10px">
          <button type="button" id="pop_tab_move" class="on">↔ Переместить существующих игроков</button>
          <button type="button" id="pop_tab_create">➕ Создать нового игрока в команде</button>
        </div>
        <div id="pop_pane_move">
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <input id="pop_q" placeholder="Поиск по фамилии или зарубежному клубу…" style="flex:1;min-width:190px">
            <select id="pop_src" style="max-width:240px">
              <option value="">Откуда угодно (кроме «${__cliCtx.e(targetTeam.name)}»)</option>
              <option value="__europe__">🌍 Вся Европа (клубы + пул)</option>
              <option value="__abroad_pool__">🌍 Просто «Европа» (пул)</option>
              <option value="__national__">🏳️ Игроки сборных</option>
              <option value="__free__">🆓 Свободные агенты</option>
              ${natOpts.length ? `<optgroup label="🏳️ Сборные">${natOpts.map((x: any) => `<option value="${x.id}">🏳️ ${__cliCtx.e(x.name)}</option>`).join('')}</optgroup>` : ''}
              ${euOpts.length ? `<optgroup label="🌍 Созданные клубы (Европа)">${euOpts.map((x: any) => `<option value="${x.id}">${__cliCtx.e(x.name)}</option>`).join('')}</optgroup>` : ''}
              ${ruOpts.length ? `<optgroup label="🏆 Клубы лиг России">${ruOpts.map((x: any) => `<option value="${x.id}">${__cliCtx.e(x.name)}</option>`).join('')}</optgroup>` : ''}
            </select>
          </div>
          <div class="row sp" style="gap:8px;margin-bottom:8px;flex-wrap:wrap">
            <label class="small" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:0"><input type="checkbox" id="pop_reg" checked style="width:auto"> Сразу включить в заявку клуба</label>
            <div class="row" style="gap:6px">
              <button type="button" class="btn alt sm" id="pop_sel_all">Выбрать видимых</button>
              <button type="button" class="btn sm" id="pop_move_go" disabled style="background:#0f766e;color:#fff">Переместить выбранных (0)</button>
            </div>
          </div>
          <div id="pop_list" style="max-height:310px;overflow:auto;border:1px solid var(--line);border-radius:8px;padding:4px"></div>
        </div>
        <div id="pop_pane_create" style="display:none">
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <div style="flex:2;min-width:200px"><label>Имя и фамилия</label><input id="pop_new_name" placeholder="Например: Марко Верратти"></div>
            <div style="flex:0.8;min-width:90px"><label>Номер №</label><input type="number" id="pop_new_num" min="1" max="99" placeholder="№"></div>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <div style="flex:1;min-width:110px">
              <label>Позиция</label>
              <select id="pop_new_pos">${__cliCtx.CLIENT_POSES.map((pos: any) => `<option value="${pos}" ${pos === 'ЦП' ? 'selected' : ''}>${pos}</option>`).join('')}</select>
            </div>
            <div style="flex:1;min-width:140px"><label>Дата/год рождения</label><input id="pop_new_born" placeholder="1998 или 1998-05-14"></div>
            <div style="flex:1.2;min-width:160px"><label>Гражданство</label><input id="pop_new_nation" value="${__cliCtx.e(targetTeam.country && targetTeam.country !== 'Европа' ? targetTeam.country : 'Россия')}" placeholder="Россия, Франция, Бразилия…"></div>
          </div>
          <label class="small" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin:8px 0"><input type="checkbox" id="pop_new_reg" checked style="width:auto"> Включить в заявку клуба</label>
          <div class="row" style="gap:8px;margin-top:8px">
            <button type="button" class="btn" id="pop_create_go" style="background:#0f766e;color:#fff">➕ Создать игрока в «${__cliCtx.e(targetTeam.name)}»</button>
          </div>
        </div>
        <div class="row" style="justify-content:flex-end;margin-top:14px">
          <button type="button" class="btn alt" id="pop_close">Готово / Закрыть</button>
        </div>`, (m: any) => {
        const updMoveBtn = () => {
          const btn = m.querySelector('#pop_move_go');
          if (!btn) return;
          btn.disabled = popSelected.size === 0;
          btn.textContent = `Переместить выбранных (${popSelected.size})`;
        };
        const renderPopList = () => {
          const box = m.querySelector('#pop_list');
          if (!box) return;
          if (!popList.length) {
            box.innerHTML = '<div class="empty" style="padding:18px">Подходящих игроков не найдено. Попробуйте другой фильтр или вкладку «Создать нового игрока».</div>';
            return;
          }
          box.innerHTML = popList.map((p: any) => {
            const chk = popSelected.has(p.id) ? 'checked' : '';
            return `<label class="row sp" style="padding:6px 8px;border-bottom:1px solid var(--line);cursor:pointer;margin:0;gap:8px">
              <span class="row" style="gap:8px;align-items:center;flex:1;min-width:0">
                <input type="checkbox" data-pop-chk="${p.id}" ${chk} style="width:auto">
                ${__cliCtx.clientPosBadgeHtml(p)}
                <b style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${__cliCtx.e(p.name)}</b>
                <span class="muted small">${__cliCtx.e(p.nation || 'Россия')}${__cliCtx.age(p.born) && __cliCtx.age(p.born) !== '—' ? ` · ${__cliCtx.age(p.born)} л.` : ''}</span>
              </span>
              <span class="tag sm" style="${p.isAbroad ? 'background:#eef2ff;color:#3730a3' : ''}">${p.isAbroad && !p.teamLogo ? '🌍 ' : ''}${__cliCtx.e(p.team)}</span>
            </label>`;
          }).join('');
          box.querySelectorAll('[data-pop-chk]').forEach((cEl: any) => {
            cEl.onchange = () => {
              if (cEl.checked) popSelected.add(cEl.dataset.popChk);
              else popSelected.delete(cEl.dataset.popChk);
              updMoveBtn();
            };
          });
        };
        const loadPopPlayers = async () => {
          const params = new URLSearchParams({
            q: popQ,
            excludeTeamId: targetTeam.id,
            limit: '250'
          });
          if (popSrc) params.set('teamId', popSrc);
          popList = await __cliCtx.api('/admin/players?' + params.toString());
          renderPopList();
        };
        const refreshRosterBadge = async () => {
          const cur = await __cliCtx.api(`/admin/players?teamId=${encodeURIComponent(targetTeam.id)}&limit=300`);
          const badge = m.querySelector('#pop_roster_badge');
          if (badge) badge.textContent = `В составе: ${cur.length}`;
        };

        m.querySelector('#pop_tab_move').onclick = () => {
          popMode = 'move';
          m.querySelector('#pop_tab_move').className = 'on';
          m.querySelector('#pop_tab_create').className = '';
          m.querySelector('#pop_pane_move').style.display = '';
          m.querySelector('#pop_pane_create').style.display = 'none';
        };
        m.querySelector('#pop_tab_create').onclick = () => {
          popMode = 'create';
          m.querySelector('#pop_tab_create').className = 'on';
          m.querySelector('#pop_tab_move').className = '';
          m.querySelector('#pop_pane_create').style.display = '';
          m.querySelector('#pop_pane_move').style.display = 'none';
          m.querySelector('#pop_new_name')?.focus();
        };

        let qt: any = null;
        m.querySelector('#pop_q').oninput = (ev: any) => {
          popQ = ev.target.value;
          clearTimeout(qt);
          qt = setTimeout(loadPopPlayers, 220);
        };
        m.querySelector('#pop_src').onchange = (ev: any) => {
          popSrc = ev.target.value;
          loadPopPlayers();
        };
        m.querySelector('#pop_sel_all').onclick = () => {
          const allSel = popList.length > 0 && popList.every((p: any) => popSelected.has(p.id));
          if (allSel) popList.forEach((p: any) => popSelected.delete(p.id));
          else popList.forEach((p: any) => popSelected.add(p.id));
          renderPopList();
          updMoveBtn();
        };
        m.querySelector('#pop_move_go').onclick = async () => {
          if (!popSelected.size) return;
          const ids = [...popSelected];
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/player/move', {
            playerIds: ids,
            targetTeamId: targetTeam.id,
            register: !!m.querySelector('#pop_reg')?.checked
          }), (res: any) => res.message || `Перемещено: ${res.movedCount}`);
          if (r) {
            popChanged = true;
            popSelected.clear();
            updMoveBtn();
            await Promise.all([loadPopPlayers(), refreshRosterBadge()]);
          }
        };
        m.querySelector('#pop_create_go').onclick = async () => {
          const nameVal = m.querySelector('#pop_new_name').value.trim();
          if (!nameVal) return __cliCtx.toast('Введите имя игрока', true);
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/player', {
            name: nameVal,
            pos: m.querySelector('#pop_new_pos').value,
            born: m.querySelector('#pop_new_born').value.trim(),
            nation: m.querySelector('#pop_new_nation').value.trim() || 'Россия',
            number: m.querySelector('#pop_new_num').value || null,
            teamId: targetTeam.id,
            register: !!m.querySelector('#pop_new_reg')?.checked
          }), (res: any) => `Игрок ${res.player?.name || nameVal} создан в «${targetTeam.name}»`);
          if (r) {
            popChanged = true;
            m.querySelector('#pop_new_name').value = '';
            m.querySelector('#pop_new_num').value = '';
            await refreshRosterBadge();
          }
        };
        const closePop = () => {
          m.remove();
          if (popChanged && typeof onDone === 'function') onDone();
        };
        m.querySelector('#pop_close').onclick = closePop;
        loadPopPlayers();
      });
    };

    const teamForm = (t: any, defaultComp: any = '') => {
      const curLogo = t?.logo || '';
      const initComp = t?.comp || defaultComp || (__cliCtx.AC_FILT === 'national' ? 'national' : (__cliCtx.AC_FILT === 'europe' ? 'europe' : 'rpl'));
      const compChoices = (__cliCtx.S.st?.comps || []).filter((c: any) => c.type === 'league' || c.type === 'abroad' || c.type === 'national');
      const isInitNat = initComp === 'national' || initComp === 'national_u21';
      const fmtFormComp = (c: any) => {
        if (c.id === 'europe') return '🌍 Европа / свой клуб';
        if (c.id === 'national') return t?.id === 'tm_nt_main' ? '🇷🇺 Сборная России' : '🏳️ Сборная';
        if (c.id === 'national_u21') return t?.id === 'tm_nt_u21' ? '🇷🇺 Сборная России U21' : '🏳️ Сборная U21';
        return c.name;
      };
      const defaultCountry = t?.country || (isInitNat ? '' : (initComp === 'europe' ? 'Европа' : 'Россия'));
      const m = __cliCtx.modal(`
      <h3>${t ? 'Команда: ' + __cliCtx.e(t.name) : (isInitNat ? '🏳️ Новая сборная' : (initComp === 'europe' ? '🌍 Новый зарубежный клуб (Европа)' : 'Новая команда'))}</h3>
      <div class="logo-preview-box">
        <img id="prevImg" class="t-logo lg" src="${curLogo}" alt="Превью логотипа"/>
        <div>
          <div style="font-weight:600">Эмблема команды</div>
          <div class="small muted">Векторный SVG или URL изображения</div>
        </div>
      </div>
      <label>Название</label><input id="tn" value="${__cliCtx.e(t?.name || '')}" placeholder="${isInitNat ? 'Например: Сборная Испании или Аргентина' : 'Например: Реал Мадрид или Спартак'}">
      <div class="row" style="gap:10px;flex-wrap:wrap">
        <div style="flex:1;min-width:200px">
          <label>Лига / Категория</label>
          <select id="tc">${compChoices.map((c: any) => `<option value="${c.id}" ${initComp === c.id ? 'selected' : ''}>${__cliCtx.e(fmtFormComp(c))}</option>`).join('')}</select>
        </div>
        <div style="flex:1;min-width:160px">
          <label>Страна</label>
          <input id="tcountry" value="${__cliCtx.e(defaultCountry)}" placeholder="${isInitNat ? 'Испания, Бразилия, Германия…' : 'Испания, Франция, Россия…'}">
        </div>
      </div>
      <label>Основной клуб (для дубля / молодёжки)</label>
      <select id="tparent">
        <option value="">— Автоматически по названию —</option>
        ${T.filter((x: any) => x.id !== t?.id).map((x: any) => `<option value="${x.id}" ${t?.parentTeamId === x.id ? 'selected' : ''}>${__cliCtx.e(x.name)} (${__cliCtx.e(teamCatLabel(x))})</option>`).join('')}
      </select>
      <label>Логотип (SVG Data URI или URL ссылки на картинку)</label>
      <input id="tlogo" value="${__cliCtx.e(curLogo)}" placeholder="Оставьте пустым для авто-генерации герба">
      <label>Город</label><input id="tci" value="${__cliCtx.e(t?.city || '')}">
      <div class="row" style="gap:8px;align-items:flex-end;flex-wrap:wrap">
        <div style="flex:1;min-width:220px"><label>Стадион</label><input id="ts" value="${__cliCtx.e(t?.stadium || '')}"></div>
        ${t ? `<button type="button" class="btn alt sm" id="t_open_stad_pass" style="margin-bottom:2px">🏟️ Паспорт арены</button>` : ''}
      </div>
      <div class="row">
        <div style="flex:1"><label>Широта (для погоды)</label><input id="tla" value="${t?.lat ?? ''}"></div>
        <div style="flex:1"><label>Долгота</label><input id="tlo" value="${t?.lon ?? ''}"></div>
      </div>
      <div class="row">
        <div style="flex:1"><label>Репутация клуба (1–100)</label><input type="number" id="trep" min="1" max="100" step="1" value="${Math.round(Number(t?.reputation ?? 60))}"></div>
        ${t ? `<div style="flex:1"><label>Народный рейтинг (10–100)</label><input type="number" id="tfan" min="10" max="100" step="1" value="${Math.round(Number(t?.fanPoints ?? 35))}"></div>` : ''}
      </div>
      <label class="small" style="display:flex;align-items:center;gap:8px;margin-top:10px;cursor:pointer">
        <input type="checkbox" id="thasowner" ${t?.hasOwner ? 'checked' : ''} style="width:auto">
        <span>👤 У команды есть владелец (если снято — управляет ИИ: сам выбирает состав и тактику без ТП)</span>
      </label>
      <div class="row" style="margin-top:16px">
        <button class="btn" id="tsv">Сохранить</button>
        ${t ? '<button class="btn alt" id="trg">Новый код</button><button class="btn alt" id="tcc">Убрать код</button><button class="btn red" id="tdl">Удалить</button>' : ''}
      </div>`, (m: any) => {
        const stadPassBtn = m.querySelector('#t_open_stad_pass');
        if (stadPassBtn && t) {
          stadPassBtn.onclick = async () => {
            const stMod = await __cliCtx.ensureStadiums();
            stMod.openStadiumModal(t.stadiumId || t.id, t);
          };
        }
        const inpLogo = m.querySelector('#tlogo');
        const prevImg = m.querySelector('#prevImg');
        inpLogo.oninput = () => {
          prevImg.src = inpLogo.value.trim() || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"/>';
        };
        m.querySelector('#tc')?.addEventListener('change', (ev: any) => {
          const cInp = m.querySelector('#tcountry');
          if (!cInp) return;
          const v = ev.target.value;
          if (v === 'europe' && (!cInp.value.trim() || cInp.value.trim() === 'Россия')) cInp.value = 'Европа';
          else if ((v === 'national' || v === 'national_u21') && (cInp.value.trim() === 'Европа' || cInp.value.trim() === 'Россия')) cInp.value = '';
          else if (v !== 'europe' && v !== 'national' && v !== 'national_u21' && cInp.value.trim() === 'Европа') cInp.value = 'Россия';
        });

        const send = (x: any) => __cliCtx.act(() => __cliCtx.api('/admin/team', {
          id: t?.id,
          name: m.querySelector('#tn').value,
          comp: m.querySelector('#tc').value,
          country: m.querySelector('#tcountry')?.value || '',
          parentTeamId: m.querySelector('#tparent').value || '',
          logo: m.querySelector('#tlogo').value,
          city: m.querySelector('#tci').value,
          stadium: m.querySelector('#ts').value,
          lat: m.querySelector('#tla').value,
          lon: m.querySelector('#tlo').value,
          reputation: m.querySelector('#trep')?.value,
          ...(t ? { fanPoints: m.querySelector('#tfan')?.value } : {}),
          hasOwner: !!m.querySelector('#thasowner')?.checked,
          ...x
        }), (r: any) => x.delete ? 'Команда удалена' : 'Команда сохранена').then(async (r: any) => {
          if (r) {
            if (!x.delete && r.team && isNatTeam(r.team) && __cliCtx.AC_FILT !== 'all' && __cliCtx.AC_FILT !== 'ai') __cliCtx.AC_FILT = 'national';
            m.remove();
            await __cliCtx.loadState();
            re();
          }
        });

        m.querySelector('#tsv').onclick = () => send({});
        if (t) {
          m.querySelector('#trg').onclick = () => send({ regen: 1 });
          m.querySelector('#tcc').onclick = () => send({ clearCode: 1 });
          m.querySelector('#tdl').onclick = () => confirm('Удалить команду? Игроки будут откреплены от клуба.') && send({ delete: 1 });
        }
      });
    };

    const addtBtn = __cliCtx.$('#addt');
    if (addtBtn) addtBtn.onclick = () => teamForm(null);
    const addtNatBtn = __cliCtx.$('#addt_nat');
    if (addtNatBtn) addtNatBtn.onclick = () => teamForm(null, 'national');
    const addtEuBtn = __cliCtx.$('#addt_eu');
    if (addtEuBtn) addtEuBtn.onclick = () => teamForm(null, 'europe');
    const impsqBtn = __cliCtx.$('#impsq');
    if (impsqBtn) impsqBtn.onclick = () => {
      __cliCtx.modal(`<h3>Импорт составов из файла</h3>
        <p class="muted small">Файл .txt: «Клуб:» → строки «номер, ФИО, позиция, возраст (дата рождения), гражданство», затем «Тренерский штаб:». Сначала нажмите «Проверить» — база при этом не меняется. Игроки с тем же ФИО и датой рождения обновляются, а не дублируются, поэтому файл можно загружать повторно, когда составы меняются.</p>
        <input type="file" id="sqf" accept=".txt,text/plain" multiple/>
        <textarea id="sqt" rows="5" style="width:100%;margin-top:8px" placeholder="…или вставьте текст с составами сюда"></textarea>
        <label class="small" style="display:block;margin:6px 0"><input type="checkbox" id="sqr"/> Убрать из составов клубов игроков, которых нет в файле (останутся в базе «без клуба»)</label>
        <label class="small" style="display:block;margin:6px 0"><input type="checkbox" id="sqs" checked/> Загрузить тренерский штаб</label>
        <div class="row" style="gap:8px;margin:8px 0"><button class="btn" id="sqc">Проверить</button><button class="btn" id="sqg" disabled>Загрузить в базу</button><button class="btn" id="sqx">Закрыть</button></div>
        <div id="sqo" style="max-height:50vh;overflow:auto"></div>`, (m: any) => {
        const out = m.querySelector('#sqo'), go = m.querySelector('#sqg'), txt = m.querySelector('#sqt');
        const stale = () => { go.disabled = true; };
        m.querySelector('#sqx').onclick = () => m.remove();
        m.querySelector('#sqf').onchange = async (ev: any) => {
          const parts: any = [];
          for (const f of ev.target.files) parts.push(await f.text());
          txt.value = parts.join('\n\n');
          stale();
        };
        txt.oninput = stale; m.querySelector('#sqr').onchange = stale; m.querySelector('#sqs').onchange = stale;
        const collectMap = () => {
          const map: any = {};
          out.querySelectorAll('select[data-club]').forEach((sel: any) => { if (sel.value) map[sel.dataset.club] = sel.value; });
          return map;
        };
        const run = async (apply: any) => {
          if (!txt.value.trim()) return __cliCtx.toast('Выберите файл или вставьте текст', true);
          const btn = apply ? go : m.querySelector('#sqc');
          btn.disabled = true;
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/squads/import', { text: txt.value, apply, replace: m.querySelector('#sqr').checked, staff: m.querySelector('#sqs').checked, map: collectMap() }),
            (r: any) => apply ? `Загружено: новых игроков ${r.totals.added}, обновлено ${r.totals.updated}, переведено ${r.totals.moved}, штаб ${r.totals.staffSet}` : false);
          btn.disabled = false;
          if (!r) return;
          const t = r.totals, bad = r.clubs.filter((c: any) => !c.teamId);
          const opts = (c: any) => `<option value="">— пропустить —</option>` + T.map((x: any) => `<option value="${x.id}">${__cliCtx.e(x.name)}</option>`).join('');
          out.innerHTML = `<p><b>${apply ? 'Готово' : 'Проверка'}:</b> клубов в файле ${t.clubs}, найдено команд ${t.matched}${t.unmatched ? `, <span style="color:var(--red,#c33)">не найдено ${t.unmatched}</span>` : ''}; игроков ${t.players}: новых <b>${t.added}</b>, обновлено ${t.updated}, переведено из других клубов ${t.moved}${t.removed ? `, убрано из составов ${t.removed}` : ''}; штаб: ${t.staffSet}.</p>`
            + (bad.length ? `<div class="panel"><b>Не удалось сопоставить — выберите команду и нажмите «Проверить» ещё раз:</b><table><tbody>${bad.map((c: any) => `<tr><td class="l">${__cliCtx.e(c.club)} (${c.players})</td><td><select data-club="${__cliCtx.e(c.club)}">${opts(c)}</select></td></tr>`).join('')}</tbody></table></div>` : '')
            + `<div class="wrap"><table><thead><tr><th class="l">Клуб в файле</th><th class="l">Команда в базе</th><th>Игроков</th><th>Новых</th><th>Обн.</th><th>Переведено</th><th>Убрано</th><th>Штаб</th></tr></thead><tbody>${r.clubs.filter((c: any) => c.teamId).map((c: any) => `<tr><td class="l">${__cliCtx.e(c.club)}</td><td class="l">${__cliCtx.e(c.team)}${c.how === 'alias' ? ' <span class="muted small" title="сопоставлено по таблице соответствий — проверьте">⚠</span>' : ''}</td><td>${c.players}</td><td>${c.added}</td><td>${c.updated}</td><td>${c.moved}</td><td>${c.removed}</td><td>${c.staffSet}${c.staffSkipped.length ? ` <span class="muted small" title="${__cliCtx.e(c.staffSkipped.join('; '))}">(+${c.staffSkipped.length} без роли)</span>` : ''}</td></tr>`).join('')}</tbody></table></div>`
            + (r.warnings.length ? `<details style="margin-top:8px"><summary class="small">Замечания (${r.warnings.length})</summary><ul class="small">${r.warnings.slice(0, 80).map((w: any) => `<li>${__cliCtx.e(w)}</li>`).join('')}${r.warnings.length > 80 ? `<li>…и ещё ${r.warnings.length - 80}</li>` : ''}</ul></details>` : '');
          if (apply) { go.disabled = true; re(); } else go.disabled = false;
        };
        m.querySelector('#sqc').onclick = () => run(false);
        go.onclick = () => run(true);
      });
    };
    ab.querySelectorAll('[data-populate-club]').forEach((b: any) => b.onclick = () => {
      const targetTeam = T.find((t: any) => t.id === b.dataset.populateClub);
      if (targetTeam) openPopulateClubModal(targetTeam, () => re());
    });
    ab.querySelectorAll('[data-club-squad]').forEach((b: any) => b.onclick = () => {
      __cliCtx.CLUB_TID = b.dataset.clubSquad;
      __cliCtx.CT = 'squad';
      location.hash = '#/club';
    });
    ab.querySelectorAll('[data-edit-rep]').forEach((b: any) => b.onclick = () => {
      const targetTeam = T.find((t: any) => t.id === b.dataset.editRep);
      if (targetTeam) __cliCtx.openClubReputationModal({ team: targetTeam, fanPoints: targetTeam.fanPoints ?? 35, onSaved: () => re() });
    });
    ab.querySelectorAll('[data-te]').forEach((b: any) => b.onclick = () => teamForm(T.find((t: any) => t.id === b.dataset.te)));
    ab.querySelectorAll('[data-im]').forEach((b: any) => b.onclick = () => {
      const t = T.find((x: any) => x.id === b.dataset.im);
      __cliCtx.modal(`<h3>Игроки ${__cliCtx.e(t.name)}</h3><p class="muted small">Вставьте список фамилий (по одной в строке или через запятую). Нейросеть заполнит карточки: позиция, возраст, стиль, достижения, статистика.</p><textarea id="nm" style="min-height:200px" placeholder="Иванов&#10;Петров&#10;Сидоров"></textarea><div class="row" style="margin-top:12px"><button class="btn" id="goi">Загрузить</button><button class="btn alt" id="gor">Обновить карточки (форма, новости)</button></div>`, (m: any) => {
        m.querySelector('#goi').onclick = async (ev: any) => {
          ev.target.disabled = true;
          ev.target.textContent = 'Работаю…';
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/import', { teamId: t.id, names: m.querySelector('#nm').value }), (r: any) => `Добавлено ${r.added}, из них найдено нейросетью: ${r.verified}`);
          if (r) { m.remove(); re(); }
          else { ev.target.disabled = false; ev.target.textContent = 'Загрузить'; }
        };
        m.querySelector('#gor').onclick = async (ev: any) => {
          ev.target.disabled = true;
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/refresh', { teamId: t.id }), (r: any) => `Обновлено карточек: ${r.updated}`);
          ev.target.disabled = false;
        };
      });
    });

    const openTransfermarktModal = (prefillTeam: any = null) => {
      const compChoices = (__cliCtx.S.st?.comps || []).filter((c: any) => c.type === 'league' || c.type === 'abroad' || c.type === 'national');
      const clubTeams = T.filter((x: any) => !isNatTeam(x));
      const natTeams = T.filter(isNatTeam);
      const defaultTmComp = __cliCtx.AC_FILT === 'national' ? 'national' : 'europe';
      let parsedData: any = null;
      let checkedSet = new Set();
      let compManualOverride = false;

      const fmtTmCompLabel = (c: any) => {
        if (c.id === 'national') return '🏳️ Сборная';
        if (c.id === 'national_u21') return '🏳️ Сборная U21';
        if (c.id === 'europe') return '🌍 Европа / свой клуб';
        return c.name;
      };

      __cliCtx.modal(`<div style="max-width:860px">
        <div class="row sp" style="margin-bottom:8px">
          <h3 style="margin:0">🌐 Парсер состава с Transfermarkt</h3>
          <button type="button" class="btn alt sm" id="tm_close">✕ Закрыть</button>
        </div>
        <p class="small muted" style="margin:0 0 10px">Введите название клуба/сборной (или выберите <b>Свободные агенты</b>) и ссылку или вставьте таблицу/HTML — система подтянет заявки, номера, позиции, даты рождения и гражданство.</p>

        <div class="row" style="gap:8px;flex-wrap:wrap">
          <div style="flex:1.4;min-width:210px">
            <label>Название клуба / сборной</label>
            <input id="tm_club" value="${__cliCtx.e(prefillTeam?.name || '')}" placeholder="Например: Зенит, Сборная Испании, Свободные агенты">
          </div>
          <div style="flex:1.2;min-width:200px">
            <label>Куда загрузить</label>
            <select id="tm_target">
              <option value="__new__" ${!prefillTeam ? 'selected' : ''}>➕ Создать новый клуб или сборную</option>
              <option value="__free__">🆓 Свободные агенты (без клуба)</option>
              ${natTeams.length ? `<optgroup label="🏳️ Сборные">${natTeams.map((x: any) => `<option value="${__cliCtx.e(x.id)}" ${prefillTeam?.id === x.id ? 'selected' : ''}>🏳️ ${__cliCtx.e(x.name)}</option>`).join('')}</optgroup>` : ''}
              ${clubTeams.length ? `<optgroup label="Клубы">${clubTeams.map((x: any) => `<option value="${__cliCtx.e(x.id)}" ${prefillTeam?.id === x.id ? 'selected' : ''}>${__cliCtx.e(x.name)} (${x.comp === 'europe' ? 'Европа' : __cliCtx.e(__cliCtx.compName(x.comp))})</option>`).join('')}</optgroup>` : ''}
            </select>
          </div>
          <div id="tm_comp_wrap" style="flex:1;min-width:170px;display:${prefillTeam ? 'none' : 'block'}">
            <label>Категория / лига</label>
            <select id="tm_comp">
              <option value="europe" ${defaultTmComp === 'europe' ? 'selected' : ''}>🌍 Европа / свой клуб</option>
              <option value="national" ${defaultTmComp === 'national' ? 'selected' : ''}>🏳️ Сборная</option>
              <option value="national_u21" ${(defaultTmComp as any) === 'national_u21' ? 'selected' : ''}>🏳️ Сборная U21</option>
              ${compChoices.filter((c: any) => c.id !== 'europe' && c.type !== 'national').map((c: any) => `<option value="${__cliCtx.e(c.id)}">${__cliCtx.e(fmtTmCompLabel(c))}</option>`).join('')}
            </select>
          </div>
        </div>

        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px">
          <div style="flex:1;min-width:210px">
            <label>Дополнительные данные (страна, лига, сезон)</label>
            <input id="tm_hint" value="${__cliCtx.e(prefillTeam ? [prefillTeam.country, prefillTeam.city].filter(Boolean).join(', ') : '')}" placeholder="Например: Россия РПЛ 2025/26 или Испания">
          </div>
          <div style="flex:1.2;min-width:220px">
            <label>Ссылка на Transfermarkt (необязательно)</label>
            <input id="tm_url" placeholder="https://www.transfermarkt.world/.../kader/verein/...">
          </div>
        </div>

        <details id="tm_raw_details" style="margin:8px 0;padding:8px 10px;border:1px dashed var(--line);border-radius:8px;background:#f8fafc">
          <summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:var(--deep)">📋 Обойти лимит ИИ / блокировку: вставить HTML или текст таблицы с Transfermarkt (без нейросети)</summary>
          <div class="small muted" style="margin:6px 0">Откройте страницу состава клуба или сборной на <b>transfermarkt.world</b> или <b>transfermarkt.ru</b> в своём браузере, выделите таблицу (или нажмите <code>Ctrl+A → Ctrl+C</code> / <code>Ctrl+U</code> для HTML) и вставьте ниже — разберём состав с флагами гражданства.</div>
          <textarea id="tm_raw_input" rows="4" placeholder="Вставьте сюда скопированный текст таблицы или HTML страницы Transfermarkt..." style="font-size:12px"></textarea>
          <div id="tm_raw_html_note" class="small" style="display:none;color:#065f46;margin-top:4px;font-weight:600"></div>
        </details>

        <div class="row" style="gap:8px;margin:10px 0">
          <button type="button" class="btn" id="tm_parse_btn" style="background:#0f766e;color:#fff">🔍 Загрузить состав с Transfermarkt</button>
          <span id="tm_status" class="small muted"></span>
        </div>

        <div id="tm_preview" style="display:none;margin-top:10px;border-top:1px solid var(--line);padding-top:10px">
          <div id="tm_club_meta" class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px;padding:8px 10px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px"></div>
          <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <div id="tm_club_opts_wrap" class="row" style="gap:10px;flex-wrap:wrap">
              <label class="small" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:0"><input type="checkbox" id="tm_reg" checked style="width:auto"> Включить в заявку</label>
              <label class="small" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:0" title="Текущие игроки этой команды, которых нет в списке импорта, будут переведены в свободные агенты"><input type="checkbox" id="tm_replace" style="width:auto"> Убрать отсутствующих из команды</label>
              <label class="small" id="tm_coach_wrap" style="display:none;align-items:center;gap:5px;cursor:pointer;margin:0"><input type="checkbox" id="tm_coach_chk" checked style="width:auto"> <span id="tm_coach_lbl"></span></label>
            </div>
            <div class="row" style="gap:6px">
              <button type="button" class="btn alt sm" id="tm_sel_all">Выбрать всех</button>
              <button type="button" class="btn alt sm" id="tm_sel_none">Снять</button>
            </div>
          </div>
          <div id="tm_tbl_wrap" style="max-height:330px;overflow:auto;border:1px solid var(--line);border-radius:8px"></div>
          <div class="row sp" style="margin-top:12px;gap:8px">
            <span id="tm_cnt_lbl" class="small muted"></span>
            <button type="button" class="btn" id="tm_apply_btn" style="background:#15803d;color:#fff">✅ Импортировать выбранных</button>
          </div>
        </div>
      </div>`, (m: any) => {
        m.querySelector('#tm_close').onclick = () => m.remove();
        const targetSel = m.querySelector('#tm_target');
        const compWrap = m.querySelector('#tm_comp_wrap');
        const compSel = m.querySelector('#tm_comp');
        const clubOptsWrap = m.querySelector('#tm_club_opts_wrap');
        const clubInp = m.querySelector('#tm_club');
        const urlInp = m.querySelector('#tm_url');
        const rawInpEl = m.querySelector('#tm_raw_input');
        const rawHtmlNote = m.querySelector('#tm_raw_html_note');
        let pastedHtmlInput = '';
        if (rawInpEl) {
          rawInpEl.addEventListener('paste', (ev: any) => {
            const htmlClip = ev.clipboardData?.getData('text/html') || '';
            if (htmlClip && (/<table/i.test(htmlClip) || /hauptlink|flaggenrahmen|inline-table|<tr\b/i.test(htmlClip))) {
              pastedHtmlInput = htmlClip;
              if (rawHtmlNote) {
                rawHtmlNote.textContent = '✅ Из буфера обмена захвачена HTML-таблица (номера, даты, флаги гражданства)';
                rawHtmlNote.style.display = 'block';
              }
            } else {
              pastedHtmlInput = '';
              if (rawHtmlNote) rawHtmlNote.style.display = 'none';
            }
          });
          rawInpEl.addEventListener('input', (ev: any) => {
            if (ev.inputType !== 'insertFromPaste') {
              pastedHtmlInput = '';
              if (rawHtmlNote) rawHtmlNote.style.display = 'none';
            } else if (!rawInpEl.value.trim()) {
              pastedHtmlInput = '';
              if (rawHtmlNote) rawHtmlNote.style.display = 'none';
            }
          });
        }
        const maybeAutoComp = () => {
          if (compManualOverride || !compSel || targetSel.value !== '__new__') return;
          const nm = (clubInp.value || '').trim();
          const u = (urlInp?.value || '').trim();
          if (/\bсборн/i.test(nm) || /nationalmannschaft/i.test(u)) {
            compSel.value = /\bu-?21\b|молод[её]ж/i.test(nm) ? 'national_u21' : 'national';
          }
        };
        compSel?.addEventListener('change', () => { compManualOverride = true; });
        clubInp?.addEventListener('input', maybeAutoComp);
        urlInp?.addEventListener('input', maybeAutoComp);

        const syncTargetUi = () => {
          const v = targetSel.value;
          compWrap.style.display = v === '__new__' ? 'block' : 'none';
          if (clubOptsWrap) clubOptsWrap.style.display = v === '__free__' ? 'none' : 'flex';
          if (v === '__free__' && !clubInp.value.trim()) {
            clubInp.placeholder = 'Необязательно (импорт в свободные агенты)';
          } else {
            clubInp.placeholder = 'Например: Зенит, Сборная Испании, Свободные агенты';
          }
          if (v !== '__new__' && v !== '__free__') {
            const tm = T.find((x: any) => x.id === v);
            if (tm && !clubInp.value.trim()) clubInp.value = tm.name;
          }
        };
        targetSel.onchange = syncTargetUi;

        const updateCount = () => {
          const cntLbl = m.querySelector('#tm_cnt_lbl');
          const applyBtn = m.querySelector('#tm_apply_btn');
          const total = parsedData?.players?.length || 0;
          const sel = checkedSet.size;
          if (cntLbl) cntLbl.textContent = `Выбрано игроков: ${sel} из ${total}`;
          if (applyBtn) {
            applyBtn.disabled = sel === 0;
            applyBtn.textContent = `✅ Импортировать выбранных (${sel})`;
          }
        };

        const renderTable = () => {
          const wrap = m.querySelector('#tm_tbl_wrap');
          if (!wrap || !parsedData) return;
          const rows = parsedData.players || [];
          wrap.innerHTML = `<table style="margin:0"><thead><tr>
            <th style="width:32px">✓</th>
            <th>№</th>
            <th class="l">Игрок</th>
            <th class="l">Поз.</th>
            <th>Дата рожд.</th>
            <th class="l">Гражданство</th>
            <th class="l">База</th>
          </tr></thead><tbody>${rows.map((p: any, idx: any) => `<tr>
            <td><input type="checkbox" data-tm-idx="${idx}" ${checkedSet.has(idx) ? 'checked' : ''} style="width:auto"></td>
            <td><input type="number" min="1" max="99" data-tm-num="${idx}" value="${p.number ?? ''}" style="width:52px;padding:3px 5px;font-size:12px;text-align:center"></td>
            <td class="l"><input data-tm-name="${idx}" value="${__cliCtx.e(p.name)}" style="min-width:160px;padding:3px 6px;font-size:12.5px"></td>
            <td class="l"><select data-tm-pos="${idx}" style="width:74px;padding:3px 4px;font-size:12px">${__cliCtx.CLIENT_POSES.map((pos: any) => `<option value="${pos}" ${p.pos === pos ? 'selected' : ''}>${pos}</option>`).join('')}</select></td>
            <td><input data-tm-born="${idx}" value="${__cliCtx.e(p.born || '')}" placeholder="ГГГГ-ММ-ДД" style="width:100px;padding:3px 5px;font-size:12px"></td>
            <td class="l"><input data-tm-nation="${idx}" list="nat_list" value="${__cliCtx.e(p.nation || '')}" placeholder="Страна" style="width:120px;padding:3px 6px;font-size:12px"></td>
            <td class="l small">${p.existsInDb ? `<span class="tag sm" style="background:#fef3c7;color:#92400e">${__cliCtx.e(p.existingTeam || 'в базе')}</span>` : `<span class="tag sm" style="background:#dcfce7;color:#166534">новый</span>`}</td>
          </tr>`).join('')}</tbody></table>`;

          wrap.querySelectorAll('[data-tm-idx]').forEach((cb: any) => {
            cb.onchange = () => {
              const i = Number(cb.dataset.tmIdx);
              if (cb.checked) checkedSet.add(i); else checkedSet.delete(i);
              updateCount();
            };
          });
          wrap.querySelectorAll('[data-tm-num]').forEach((inp: any) => {
            inp.oninput = () => { const v = parseInt(inp.value, 10); parsedData.players[Number(inp.dataset.tmNum)].number = Number.isFinite(v) ? v : null; };
          });
          wrap.querySelectorAll('[data-tm-name]').forEach((inp: any) => {
            inp.oninput = () => { parsedData.players[Number(inp.dataset.tmName)].name = inp.value; };
          });
          wrap.querySelectorAll('[data-tm-pos]').forEach((sel: any) => {
            sel.onchange = () => { parsedData.players[Number(sel.dataset.tmPos)].pos = sel.value; };
          });
          wrap.querySelectorAll('[data-tm-born]').forEach((inp: any) => {
            inp.oninput = () => { parsedData.players[Number(inp.dataset.tmBorn)].born = inp.value; };
          });
          wrap.querySelectorAll('[data-tm-nation]').forEach((inp: any) => {
            inp.oninput = () => { parsedData.players[Number(inp.dataset.tmNation)].nation = inp.value; };
          });
          updateCount();
        };

        m.querySelector('#tm_sel_all').onclick = () => {
          if (!parsedData) return;
          parsedData.players.forEach((_: any, i: any) => checkedSet.add(i));
          renderTable();
        };
        m.querySelector('#tm_sel_none').onclick = () => {
          checkedSet.clear();
          renderTable();
        };

        m.querySelector('#tm_parse_btn').onclick = async () => {
          const btn = m.querySelector('#tm_parse_btn');
          const status = m.querySelector('#tm_status');
          const tidVal = targetSel.value;
          const clubName = clubInp.value.trim();
          const urlVal = m.querySelector('#tm_url').value.trim();
          const hintVal = m.querySelector('#tm_hint').value.trim();
          const rawTextInput = (m.querySelector('#tm_raw_input')?.value || '').trim();
          const rawInput = (pastedHtmlInput && rawTextInput) ? pastedHtmlInput : rawTextInput;
          if (!clubName && !urlVal && !rawInput) {
            return __cliCtx.toast('Введите название клуба/сборной, ссылку или вставьте данные Transfermarkt', true);
          }
          btn.disabled = true;
          btn.textContent = rawInput ? '⚡ Разбираю…' : '⏳ Ищу состав…';
          status.textContent = rawInput ? 'Разбираю вставленные данные…' : 'Обращаюсь к Transfermarkt и проверяю заявку…';
          try {
            const compVal = m.querySelector('#tm_comp')?.value || prefillTeam?.comp || 'europe';
            const r = await __cliCtx.api('/admin/transfermarkt/parse', {
              teamId: (tidVal !== '__new__' && tidVal !== '__free__') ? tidVal : undefined,
              clubName: clubName || (tidVal === '__free__' ? 'Свободные агенты' : ''),
              comp: compVal,
              hint: hintVal,
              url: urlVal,
              rawInput,
              rawText: rawTextInput
            });
            parsedData = r;
            checkedSet = new Set((r.players || []).map((_: any, i: any) => i));
            const ci = r.clubInfo || {};
            if (ci.name && !clubInp.value.trim() && tidVal !== '__free__') clubInp.value = ci.name;
            if (ci.isNational && !compManualOverride && compSel && tidVal === '__new__') {
              compSel.value = /\bu-?21\b|молод[её]ж/i.test(ci.name || clubName) ? 'national_u21' : 'national';
            }
            const metaBox = m.querySelector('#tm_club_meta');
            metaBox.innerHTML = `<div style="flex:1;min-width:220px"><b>${__cliCtx.e(tidVal === '__free__' ? '🆓 Свободные агенты (без клуба)' : (ci.name || clubName))}</b> <span class="tag sm" style="background:#ecfdf5;color:#065f46">${__cliCtx.e(r.source === 'transfermarkt_html' ? 'HTML Transfermarkt' : 'Поиск Transfermarkt')}</span><div class="small muted">${__cliCtx.e(r.sourceNote || '')}</div></div>
              <div class="small muted">${[ci.country ? (ci.isNational ? '🏳️ ' : '🌍 ') + ci.country : '', ci.city ? '🏙️ ' + ci.city : '', ci.stadium ? '🏟️ ' + ci.stadium : ''].filter(Boolean).map(__cliCtx.e).join(' · ')}</div>`;
            const coachWrap = m.querySelector('#tm_coach_wrap');
            const coachLbl = m.querySelector('#tm_coach_lbl');
            if (ci.coachName && tidVal !== '__free__') {
              coachWrap.style.display = 'inline-flex';
              coachLbl.textContent = `Гл. тренер: ${ci.coachName}`;
            } else {
              coachWrap.style.display = 'none';
            }
            m.querySelector('#tm_preview').style.display = 'block';
            renderTable();
            status.textContent = `Найдено игроков: ${(r.players || []).length}`;
          } catch (err: any) {
            status.textContent = '';
            const msg = err?.message || 'Не удалось загрузить состав';
            if (/квот|quota|вставьте/i.test(msg)) {
              const det = m.querySelector('#tm_raw_details');
              if (det) det.open = true;
            }
            __cliCtx.toast(msg, true);
          } finally {
            btn.disabled = false;
            btn.textContent = '🔍 Загрузить состав с Transfermarkt';
          }
        };

        m.querySelector('#tm_apply_btn').onclick = async () => {
          if (!parsedData) return;
          const selected = (parsedData.players || []).filter((_: any, i: any) => checkedSet.has(i));
          if (!selected.length) return __cliCtx.toast('Выберите хотя бы одного игрока', true);
          const tidVal = targetSel.value;
          const isFree = tidVal === '__free__';
          const ci = parsedData.clubInfo || {};
          const btn = m.querySelector('#tm_apply_btn');
          btn.disabled = true;
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfermarkt/apply', {
            freeAgents: isFree,
            teamId: (!isFree && tidVal !== '__new__') ? tidVal : undefined,
            forceCreate: tidVal === '__new__',
            clubName: clubInp.value.trim() || ci.name,
            comp: m.querySelector('#tm_comp')?.value || 'europe',
            country: ci.country || '',
            city: ci.city || '',
            stadium: ci.stadium || '',
            coachName: (!isFree && m.querySelector('#tm_coach_chk')?.checked) ? (ci.coachName || '') : '',
            applyCoach: !isFree && !!m.querySelector('#tm_coach_chk')?.checked && !!ci.coachName,
            register: !isFree && !!m.querySelector('#tm_reg')?.checked,
            replace: !isFree && !!m.querySelector('#tm_replace')?.checked,
            players: selected
          }), (res: any) => {
            const st = res.stats || {};
            if (res.freeAgents) {
              return `Свободные агенты: добавлено ${st.added || 0}, обновлено ${st.updated || 0}, освобождено из клубов ${st.moved || 0}`;
            }
            return `«${res.team?.name}»: новых ${st.added || 0}, обн. ${st.updated || 0}, переведено ${st.moved || 0}${st.registered ? `, в заявке +${st.registered}` : ''}`;
          });
          if (r) {
            if (r.team && isNatTeam(r.team) && __cliCtx.AC_FILT !== 'all' && __cliCtx.AC_FILT !== 'ai') __cliCtx.AC_FILT = 'national';
            m.remove();
            re();
          } else {
            btn.disabled = false;
          }
        };
      });
    };

    const impTmBtn = __cliCtx.$('#imp_tm');
    if (impTmBtn) impTmBtn.onclick = () => openTransfermarktModal(null);
    ab.querySelectorAll('[data-tm-team]').forEach((b: any) => b.onclick = () => {
      const t = T.find((x: any) => x.id === b.dataset.tmTeam);
      if (t) openTransfermarktModal(t);
    });
  }
  else if (__cliCtx.AT === 'platform_stats') {
    __cliCtx.ensureAnalytics().then((m: any) => {
      if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
      return m.renderAdminPlatformStatsTab(ab, {
        api: __cliCtx.api,
        e: __cliCtx.e,
        fmtD: __cliCtx.fmtD,
        toast: __cliCtx.toast,
        teamLogo: __cliCtx.teamLogo,
        isAdmin: () => true,
        onConfigChanged: (cfg: any) => {
          if (__cliCtx.S.st) __cliCtx.S.st.wrappedConfig = cfg;
          __cliCtx.drawChrome();
        },
      });
    }).catch((err: any) => {
      if (renderSeq === __cliCtx.ADMIN_RENDER_SEQ && ab.isConnected) {
        ab.innerHTML = `<div class="panel warn">${__cliCtx.e(err.message)}</div>`;
      }
    });
  }
  else if (__cliCtx.AT === 'participants') {
    const resp = await __cliCtx.api('/admin/participants');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const sum = resp.summary || {};
    const allParticipants = Array.isArray(resp.participants) ? resp.participants : [];

    const fmtAgoRu = (ts: any) => {
      if (!ts) return 'Ни разу';
      const diff = Math.max(0, Date.now() - Number(ts));
      const mins = Math.floor(diff / 60000);
      if (mins < 1) return 'Только что';
      if (mins < 60) return `${mins} мин. назад`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `${hrs} ч. назад`;
      const days = Math.floor(hrs / 24);
      if (days === 1) return '1 день назад';
      if (days < 5) return `${days} дн. назад`;
      return `${days} дн. назад`;
    };
    const fmtMskDt = (ts: any) => {
      if (!ts) return '—';
      try {
        return new Date(Number(ts)).toLocaleString('ru-RU', {
          timeZone: 'Europe/Moscow',
          day: '2-digit',
          month: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }) + ' МСК';
      } catch {
        return '—';
      }
    };
    const fmtMatchDate = (m: any) => {
      if (!m) return '';
      const d = (sum.timeMode === 'real' ? (m.realDate || m.date) : m.date) || '';
      const t = (sum.timeMode === 'real' ? (m.realTime || m.time) : m.time) || '';
      return `${d ? __cliCtx.fmtD(d) : ''}${t ? ' ' + t : ''}`.trim();
    };
    const statusBadgeHtml = (p: any) => {
      if (p.onlineNow) {
        return '<span class="tag sm" style="background:#dcfce7;color:#15803d;border-color:#86efac;font-weight:700">🟢 Онлайн сейчас</span>';
      }
      if (p.activityStatus === 'active') {
        return `<span class="tag sm" style="background:#ecfdf5;color:#047857;border-color:#a7f3d0;font-weight:700">🟢 Активен · ${__cliCtx.e(fmtAgoRu(p.lastSeenAt || p.lastLineupAt))}</span>`;
      }
      if (p.activityStatus === 'idle') {
        return `<span class="tag sm" style="background:#fef3c7;color:#92400e;border-color:#fcd34d;font-weight:700">🟡 ${__cliCtx.e(fmtAgoRu(p.lastSeenAt))}</span>`;
      }
      return `<span class="tag sm" style="background:#fee2e2;color:#b91c1c;border-color:#fca5a5;font-weight:700">${p.lastSeenAt ? `🔴 Неактивен · ${__cliCtx.e(fmtAgoRu(p.lastSeenAt))}` : '🔴 Не заходил'}</span>`;
    };

    const filterList = () => {
      const qNorm = String(__cliCtx.PART_Q || '').toLowerCase().replace(/ё/g, 'е').trim();
      let list = allParticipants.filter((p: any) => {
        if (__cliCtx.PART_ONLY_CODES && !p.code) return false;
        if (__cliCtx.PART_COMP !== 'all') {
          if (__cliCtx.PART_COMP === '2la') {
            if (!String(p.comp || '').startsWith('2la')) return false;
          } else if (__cliCtx.PART_COMP === '2lb') {
            if (!String(p.comp || '').startsWith('2lb')) return false;
          } else if (__cliCtx.PART_COMP === 'media') {
            if (p.comp !== 'media' && p.comp !== 'media_div2') return false;
          } else if (p.comp !== __cliCtx.PART_COMP) {
            return false;
          }
        }
        if (__cliCtx.PART_STATUS === 'online' && !p.onlineNow) return false;
        if (__cliCtx.PART_STATUS === 'owned' && !p.hasOwner) return false;
        if (__cliCtx.PART_STATUS === 'ai' && p.hasOwner) return false;
        if (__cliCtx.PART_STATUS === 'active' && p.activityStatus !== 'online' && p.activityStatus !== 'active') return false;
        if (__cliCtx.PART_STATUS === 'no_lineup' && !(p.hasOwner && p.nextMatch && !p.nextMatch.submitted)) return false;
        if (__cliCtx.PART_STATUS === 'inactive' && p.activityStatus !== 'inactive' && p.activityStatus !== 'idle') return false;
        if (qNorm) {
          const hay = `${p.name || ''} ${p.ownerName || ''} ${p.telegramUsername || ''} ${p.code || ''} ${p.compName || ''}`.toLowerCase().replace(/ё/g, 'е');
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      });
      if (__cliCtx.PART_SORT === 'recent') {
        list = [...list].sort((a: any, b: any) => (b.onlineNow ? 1 : 0) - (a.onlineNow ? 1 : 0) || (Number(b.lastSeenAt || 0) - Number(a.lastSeenAt || 0)) || a.name.localeCompare(b.name, 'ru'));
      } else if (__cliCtx.PART_SORT === 'stale') {
        list = [...list].sort((a: any, b: any) => (Number(a.lastSeenAt || 0) - Number(b.lastSeenAt || 0)) || a.name.localeCompare(b.name, 'ru'));
      } else if (__cliCtx.PART_SORT === 'lineups') {
        list = [...list].sort((a: any, b: any) => (b.consecutiveSubmittedCount - a.consecutiveSubmittedCount) || (b.submittedUpcomingCount - a.submittedUpcomingCount) || a.name.localeCompare(b.name, 'ru'));
      }
      return list;
    };

    const renderParticipantsRows = (list: any) => {
      if (!list.length) {
        return '<tr><td colspan="6" class="empty">Участники по заданным фильтрам не найдены.</td></tr>';
      }
      return list.map((p: any) => {
        const isExpanded = __cliCtx.PART_EXPANDED.has(p.id);
        const nm = p.nextMatch;
        let nextHtml = '<span class="muted small">Нет предстоящих матчей</span>';
        if (nm) {
          nextHtml = `
            <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${nm.submitted
                ? '<span class="tag sm" style="background:#dcfce7;color:#15803d;border-color:#86efac;font-weight:700">✅ Подан</span>'
                : (!p.hasOwner
                  ? '<span class="tag sm" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe;font-weight:700">🤖 Выберет ИИ</span>'
                  : (nm.partial
                    ? '<span class="tag sm" style="background:#fef3c7;color:#92400e;border-color:#fcd34d;font-weight:700">⏳ Частично (1/2)</span>'
                    : '<span class="tag sm" style="background:#fee2e2;color:#b91c1c;border-color:#fca5a5;font-weight:700">⚠️ Не подан</span>'))}
              <span class="small"><b>${__cliCtx.e(nm.label || nm.compName)}</b></span>
            </div>
            <div class="small muted" style="margin-top:2px">${nm.isHome ? 'vs' : '@'} ${__cliCtx.e(nm.opponentName)}${fmtMatchDate(nm) ? ` · ${__cliCtx.e(fmtMatchDate(nm))}` : ''}</div>`;
        }

        let throughHtml = '';
        if (!p.totalScheduled) {
          throughHtml = '<span class="muted small">Календарь пуст</span>';
        } else if (p.consecutiveSubmittedCount > 0) {
          throughHtml = `<div class="small" style="color:#15803d;font-weight:700">До: ${__cliCtx.e(p.submittedThroughLabel || '')}</div>
            <div class="small muted">Подряд: ${p.consecutiveSubmittedCount} из ${p.totalScheduled}${p.submittedUpcomingCount > p.consecutiveSubmittedCount ? ` · всего ${p.submittedUpcomingCount}` : ''}${p.submittedThroughDate ? ` (по ${__cliCtx.e(__cliCtx.fmtD(p.submittedThroughDate))})` : ''}</div>`;
        } else if (!p.hasOwner) {
          throughHtml = `<div class="small" style="color:#1d4ed8;font-weight:600">🤖 Авто-управление ИИ (${p.totalScheduled} игр)</div>
            <div class="small muted">Состав и тактика подбираются ИИ без ТП</div>`;
        } else if (p.submittedUpcomingCount > 0) {
          throughHtml = `<div class="small" style="color:#b45309;font-weight:700">Ближайший не подан</div>
            <div class="small muted">Есть ${p.submittedUpcomingCount} из ${p.totalScheduled} (до: ${__cliCtx.e(p.furthestSubmittedLabel || '')})</div>`;
        } else {
          throughHtml = `<div class="small" style="color:#b91c1c;font-weight:600">Не поданы (0 из ${p.totalScheduled})</div>`;
        }

        const expandRow = isExpanded ? `
          <tr style="background:#f8fafc">
            <td colspan="6" style="padding:10px 14px">
              <div style="font-size:12px;font-weight:700;color:#334155;margin-bottom:6px">📅 Ближайшие матчи клуба «${__cliCtx.e(p.name)}» (подано ${p.submittedUpcomingCount} из ${p.totalScheduled}):</div>
              ${p.upcomingFixtures?.length ? `
                <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(235px,1fr));gap:6px">
                  ${p.upcomingFixtures.map((fx: any) => `
                    <div style="padding:6px 9px;border-radius:7px;background:#fff;border:1px solid ${fx.submitted ? '#86efac' : (fx.partial ? '#fcd34d' : '#fecaca')};display:flex;justify-content:space-between;align-items:center;gap:6px">
                      <div style="min-width:0">
                        <div style="font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${__cliCtx.e(fx.compName)}${fx.label ? ` · ${__cliCtx.e(fx.label)}` : ''}</div>
                        <div class="muted" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${fx.isHome ? 'Дома' : 'В гостях'} · ${__cliCtx.e(fx.opponentName)}</div>
                        <div class="muted" style="font-size:10.5px">${__cliCtx.e(fmtMatchDate(fx))}${fx.savedAt ? ` · сохр. ${__cliCtx.e(fmtMskDt(fx.savedAt))}` : ''}</div>
                      </div>
                      <span class="tag sm" style="flex-shrink:0;background:${fx.submitted ? '#dcfce7' : (fx.partial ? '#fef3c7' : '#fee2e2')};color:${fx.submitted ? '#15803d' : (fx.partial ? '#92400e' : '#b91c1c')}">${fx.submitted ? '✅' : (fx.partial ? '1/2' : '❌')}</span>
                    </div>
                  `).join('')}
                </div>
              ` : '<div class="muted small">Нет предстоящих матчей в расписании.</div>'}
            </td>
          </tr>` : '';

        return `
          <tr>
            <td class="l" style="min-width:210px">
              <div class="t-cell" style="align-items:flex-start">
                ${p.logo ? `<img class="t-logo sm" src="${p.logo}" alt="" style="margin-top:2px"/>` : ''}
                <div>
                  <div>
                    <b class="team-clickable" data-open-team-stats="${p.id}" style="cursor:pointer" title="Открыть информацию и статистику клуба">${__cliCtx.e(p.name)}</b>
                    <span class="tag sm" style="margin-left:4px;font-size:10.5px">${__cliCtx.e(p.compName)}</span>
                    <button type="button" class="tag sm" data-part-owner="${p.id}" data-cur-owner="${p.hasOwner ? '1' : '0'}" style="margin-left:4px;font-size:10.5px;cursor:pointer;${p.hasOwner ? 'background:#dcfce7;color:#166534;border-color:#86efac' : 'background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe'}" title="Переключить: с владельцем / ИИ без владельца">${p.hasOwner ? '👤 Владелец' : '🤖 ИИ'}</button>
                  </div>
                  <div class="small muted" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:2px">
                    ${p.ownerName ? `<span>👤 ${__cliCtx.e(p.ownerName)}</span>` : ''}
                    ${p.telegramUsername ? `<span>@${__cliCtx.e(p.telegramUsername)}</span>` : (p.tgLinked ? '<span>TG привязан</span>' : '')}
                    ${p.code ? `<span class="code" data-cp="${__cliCtx.e(p.code)}" style="cursor:pointer;font-size:11px;padding:1px 5px" title="Скопировать код входа">${__cliCtx.e(p.code)}</span>` : '<span style="font-size:11px">без кода</span>'}
                  </div>
                </div>
              </div>
            </td>
            <td class="l" style="min-width:190px">
              <div>${statusBadgeHtml(p)}</div>
              <div class="small muted" style="margin-top:3px">
                Визит: <b>${__cliCtx.e(fmtMskDt(p.lastSeenAt))}</b>
                ${p.lastLoginAt && p.lastLoginAt !== p.lastSeenAt ? `<br>Вход: ${__cliCtx.e(fmtMskDt(p.lastLoginAt))}` : ''}
                ${p.lastPath ? `<br>Страница: <code>${__cliCtx.e(p.lastPath)}</code>` : ''}
              </div>
            </td>
            <td style="white-space:nowrap">
              ${(p.comp === 'europe' || p.comp === 'national' || p.comp === 'national_u21')
                ? `<b>${p.squadCount}</b> <span class="muted small">в заявке</span>`
                : `${p.seasonSubmitted
                    ? `<span class="tag sm" style="background:#dcfce7;color:#15803d;font-weight:700">✅ Подана</span>`
                    : (!p.hasOwner ? `<span class="tag sm" style="background:#eff6ff;color:#1d4ed8;font-weight:700">🤖 Авто ИИ</span>` : `<span class="tag sm" style="background:#f1f5f9;color:#475569">Черновик</span>`)}
                  <div class="small muted" style="margin-top:2px">${p.squadCount}/28 (сост. ${p.rosterCount})</div>`}
            </td>
            <td class="l" style="min-width:205px">${nextHtml}</td>
            <td class="l" style="min-width:210px">
              ${throughHtml}
              ${p.lastLineupAt ? `<div class="small muted">Посл. отправка: ${__cliCtx.e(fmtAgoRu(p.lastLineupAt))}</div>` : ''}
            </td>
            <td style="text-align:right;white-space:nowrap">
              <div class="row" style="gap:4px;justify-content:flex-end;flex-wrap:wrap">
                ${(p.hasOwner || p.ownerName || p.tgLinked || p.activeSessionsCount > 0 || p.lastLoginAt)
                  ? `<button type="button" class="btn sm" data-part-kick="${__cliCtx.e(p.id)}" data-part-kick-team="${__cliCtx.e(p.name)}" data-part-kick-owner="${__cliCtx.e(p.ownerName || '')}" data-part-kick-user="${__cliCtx.e(p.telegramUsername || '')}" data-part-kick-seen="${__cliCtx.e(fmtAgoRu(p.lastSeenAt || p.lastLoginAt))}" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5" title="Убрать пользователя из клуба (сброс сессий, Telegram и кода)">🚫 Убрать</button>`
                  : ''}
                ${p.tgId
                  ? `<button type="button" class="btn sm" data-part-msg="${__cliCtx.e(p.tgId)}" data-part-label="${__cliCtx.e(p.ownerName || '')}" data-part-user="${__cliCtx.e(p.telegramUsername || '')}" data-part-team="${__cliCtx.e(p.name)}" style="background:#0284c7;color:#fff" title="Отправить личное сообщение в Telegram-бот">✉️ В бот</button>`
                  : `<button type="button" class="btn alt sm" data-part-link-tg="${__cliCtx.e(p.id)}" title="Привязать Telegram ID этого участника">+ TG</button>`}
                ${p.totalScheduled ? `<button type="button" class="btn alt sm" data-part-expand="${p.id}">${isExpanded ? 'Скрыть туры' : `По турам (${p.upcomingFixtures?.length || 0})`}</button>` : ''}
                <button type="button" class="btn alt sm" data-part-club="${p.id}" title="Открыть кабинет этого клуба">🏟️ Клуб</button>
              </div>
            </td>
          </tr>
          ${expandRow}`;
      }).join('');
    };

    ab.innerHTML = `
      <div class="panel" style="margin-bottom:12px">
        <div class="row sp" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <div>
            <h3 style="margin:0;font-size:17px">👥 Участники и активность клубов (${__cliCtx.e(sum.season || '')})</h3>
            <div class="small muted">Отслеживание последних заходов, онлайна, сезонной заявки и подачи составов на предстоящие туры.</div>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn sm" id="part_open_rating_btn" style="background:#7c3aed;color:#fff">🏆 Топ активных</button>
            <button type="button" class="btn sm" id="part_open_bot_msg_btn" style="background:#0284c7;color:#fff">✉️ Рассылка в бот</button>
            <button type="button" class="btn alt sm" id="part_refresh_btn">🔄 Обновить</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:14px">
          <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#15803d">${sum.onlineClubs || 0} <span style="font-size:12px;font-weight:600">клубов</span></div>
            <div class="small" style="color:#166534;font-weight:600">🟢 Сейчас онлайн</div>
            <div class="muted" style="font-size:11px">Всего на сайте: ${sum.totalSiteOnline || 1}</div>
          </div>
          <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#0f172a">${sum.active24h || 0}</div>
            <div class="small" style="color:#334155;font-weight:600">✅ Активны за 24 часа</div>
            <div class="muted" style="font-size:11px">С кодом входа: ${sum.withCodesCount || 0}</div>
          </div>
          <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#1d4ed8">${sum.ownedClubsCount || 0} / ${sum.aiClubsCount || 0}</div>
            <div class="small" style="color:#1e40af;font-weight:600">👤 Владелец / 🤖 ИИ</div>
            <div class="muted" style="font-size:11px">Подано: ${sum.nextMatchSubmitted || 0} · Ждут (владельцы): ${sum.nextMatchMissing || 0}</div>
          </div>
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#b91c1c">${sum.inactiveCount || 0}</div>
            <div class="small" style="color:#991b1b;font-weight:600">🔴 Давно / не заходили</div>
            <div class="muted" style="font-size:11px">Пауза 1–3 дня: ${sum.idleCount || 0}</div>
          </div>
        </div>

        <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">
          <input id="part_q" type="search" value="${__cliCtx.e(__cliCtx.PART_Q)}" placeholder="🔍 Поиск клуба, менеджера, @tg или кода..." style="flex:1;min-width:210px">
          <select id="part_comp" style="min-width:165px">
            <option value="all" ${__cliCtx.PART_COMP === 'all' ? 'selected' : ''}>Все лиги (${allParticipants.length})</option>
            <option value="rpl" ${__cliCtx.PART_COMP === 'rpl' ? 'selected' : ''}>РПЛ</option>
            <option value="fnl" ${__cliCtx.PART_COMP === 'fnl' ? 'selected' : ''}>Первая лига (ФНЛ)</option>
            <option value="media" ${__cliCtx.PART_COMP === 'media' ? 'selected' : ''}>Медиалига</option>
            <option value="2la" ${__cliCtx.PART_COMP === '2la' ? 'selected' : ''}>Вторая лига А</option>
            <option value="2lb" ${__cliCtx.PART_COMP === '2lb' ? 'selected' : ''}>Вторая лига Б</option>
            <option value="europe" ${__cliCtx.PART_COMP === 'europe' ? 'selected' : ''}>Европа</option>
          </select>
          <select id="part_status" style="min-width:195px">
            <option value="all" ${__cliCtx.PART_STATUS === 'all' ? 'selected' : ''}>Все клубы и статусы</option>
            <option value="owned" ${__cliCtx.PART_STATUS === 'owned' ? 'selected' : ''}>👤 Только с владельцем (контроль ТП)</option>
            <option value="ai" ${__cliCtx.PART_STATUS === 'ai' ? 'selected' : ''}>🤖 Без владельца (ИИ · без ТП)</option>
            <option value="online" ${__cliCtx.PART_STATUS === 'online' ? 'selected' : ''}>🟢 Только онлайн сейчас</option>
            <option value="active" ${__cliCtx.PART_STATUS === 'active' ? 'selected' : ''}>✅ Активные (за 24 ч)</option>
            <option value="no_lineup" ${__cliCtx.PART_STATUS === 'no_lineup' ? 'selected' : ''}>⚠️ Не подан (у владельцев)</option>
            <option value="inactive" ${__cliCtx.PART_STATUS === 'inactive' ? 'selected' : ''}>🔴 Неактивные / > 24 ч назад</option>
          </select>
          <select id="part_sort" style="min-width:195px">
            <option value="league" ${__cliCtx.PART_SORT === 'league' ? 'selected' : ''}>Сорт: По лиге и названию</option>
            <option value="recent" ${__cliCtx.PART_SORT === 'recent' ? 'selected' : ''}>Сорт: Сначала свежие визиты</option>
            <option value="stale" ${__cliCtx.PART_SORT === 'stale' ? 'selected' : ''}>Сорт: Сначала неактивные</option>
            <option value="lineups" ${__cliCtx.PART_SORT === 'lineups' ? 'selected' : ''}>Сорт: По поданным турам</option>
          </select>
          <label class="small" style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:0">
            <input type="checkbox" id="part_only_codes" ${__cliCtx.PART_ONLY_CODES ? 'checked' : ''} style="width:auto"> Только с кодом входа
          </label>
        </div>
      </div>

      <div class="panel">
        <div class="row sp" style="margin-bottom:8px;flex-wrap:wrap;gap:6px">
          <div class="small muted" id="part_shown_count"></div>
        </div>
        <div class="wrap" style="overflow-x:auto">
          <table style="width:100%;font-size:13px">
            <thead>
              <tr>
                <th class="l">Клуб / Участник</th>
                <th class="l">Последний визит</th>
                <th>Заявка (${__cliCtx.e(sum.season || '')})</th>
                <th class="l">Ближайший матч</th>
                <th class="l">Составы (до какого тура)</th>
                <th></th>
              </tr>
            </thead>
            <tbody id="part_tbody"></tbody>
          </table>
        </div>
      </div>
    `;

    const paintParticipantsTable = () => {
      const filtered = filterList();
      const tbody = __cliCtx.$('#part_tbody');
      const cnt = __cliCtx.$('#part_shown_count');
      if (cnt) cnt.textContent = `Показано участников: ${filtered.length} из ${allParticipants.length}`;
      if (tbody) tbody.innerHTML = renderParticipantsRows(filtered);
      ab.querySelectorAll('#part_tbody [data-cp]').forEach((s: any) => {
        s.onclick = () => { navigator.clipboard?.writeText(s.dataset.cp); __cliCtx.toast('Код скопирован'); };
      });
      ab.querySelectorAll('#part_tbody [data-part-expand]').forEach((b: any) => {
        b.onclick = () => {
          const tid = b.dataset.partExpand;
          if (__cliCtx.PART_EXPANDED.has(tid)) __cliCtx.PART_EXPANDED.delete(tid);
          else __cliCtx.PART_EXPANDED.add(tid);
          paintParticipantsTable();
        };
      });
      ab.querySelectorAll('#part_tbody [data-part-club]').forEach((b: any) => {
        b.onclick = () => {
          __cliCtx.CLUB_TID = b.dataset.partClub;
          location.hash = '#/club';
        };
      });
      ab.querySelectorAll('#part_tbody [data-part-kick]').forEach((b: any) => {
        b.onclick = () => {
          openRemoveClubUserModal({
            teamId: b.dataset.partKick,
            teamName: b.dataset.partKickTeam,
            ownerName: b.dataset.partKickOwner,
            telegramUsername: b.dataset.partKickUser,
            lastSeenText: b.dataset.partKickSeen
          }, () => re());
        };
      });
      ab.querySelectorAll('#part_tbody [data-part-msg]').forEach((b: any) => {
        b.onclick = () => {
          openQuickBotMsgModal({
            tgId: b.dataset.partMsg,
            label: b.dataset.partLabel,
            username: b.dataset.partUser,
            teamName: b.dataset.partTeam
          });
        };
      });
      ab.querySelectorAll('#part_tbody [data-part-link-tg]').forEach((b: any) => {
        b.onclick = () => {
          __cliCtx.BOT_MSG_LINK_TEAM = b.dataset.partLinkTg || '';
          __cliCtx.AT = 'bot_msg';
          re();
        };
      });
      ab.querySelectorAll('#part_tbody [data-part-owner]').forEach((b: any) => {
        b.onclick = async () => {
          const nextOwned = b.dataset.curOwner !== '1';
          b.disabled = true;
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/team-owner', { teamId: b.dataset.partOwner, hasOwner: nextOwned }),
            (res: any) => res.hasOwner ? `«${res.team?.name}»: отмечен владелец (контроль ТП)` : `«${res.team?.name}»: переведён на управление ИИ (без ТП)`);
          if (r) re();
          else b.disabled = false;
        };
      });
    };

    paintParticipantsTable();
    if (__cliCtx.$('#part_open_rating_btn')) __cliCtx.$('#part_open_rating_btn').onclick = () => { __cliCtx.AT = 'users_rating'; re(); };
    if (__cliCtx.$('#part_open_bot_msg_btn')) __cliCtx.$('#part_open_bot_msg_btn').onclick = () => { __cliCtx.AT = 'bot_msg'; re(); };
    if (__cliCtx.$('#part_refresh_btn')) __cliCtx.$('#part_refresh_btn').onclick = re;
    if (__cliCtx.$('#part_q')) __cliCtx.$('#part_q').oninput = (ev: any) => { __cliCtx.PART_Q = ev.target.value || ''; paintParticipantsTable(); };
    if (__cliCtx.$('#part_comp')) __cliCtx.$('#part_comp').onchange = (ev: any) => { __cliCtx.PART_COMP = ev.target.value; paintParticipantsTable(); };
    if (__cliCtx.$('#part_status')) __cliCtx.$('#part_status').onchange = (ev: any) => { __cliCtx.PART_STATUS = ev.target.value; paintParticipantsTable(); };
    if (__cliCtx.$('#part_sort')) __cliCtx.$('#part_sort').onchange = (ev: any) => { __cliCtx.PART_SORT = ev.target.value; paintParticipantsTable(); };
    if (__cliCtx.$('#part_only_codes')) __cliCtx.$('#part_only_codes').onchange = (ev: any) => { __cliCtx.PART_ONLY_CODES = !!ev.target.checked; paintParticipantsTable(); };
  }
  else if (__cliCtx.AT === 'users_rating') {
    const resp = await __cliCtx.api('/admin/users-rating');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const sum = resp.summary || {};
    const allUsers = Array.isArray(resp.users) ? resp.users : [];
    const topActive = Array.isArray(resp.topActive) ? resp.topActive : [];
    const recentRemovals = Array.isArray(resp.recentRemovals) ? resp.recentRemovals : [];

    const fmtAgoRu = (ts: any) => {
      if (!ts) return 'Ни разу';
      const diff = Math.max(0, Date.now() - Number(ts));
      const mins = Math.floor(diff / 60000);
      if (mins < 1) return 'Только что';
      if (mins < 60) return `${mins} мин. назад`;
      const hrs = Math.floor(mins / 60);
      if (hrs < 24) return `${hrs} ч. назад`;
      const days = Math.floor(hrs / 24);
      return `${days} дн. назад`;
    };
    const fmtMskDt = (ts: any) => {
      if (!ts) return '—';
      try {
        return new Date(Number(ts)).toLocaleString('ru-RU', {
          timeZone: 'Europe/Moscow',
          day: '2-digit',
          month: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }) + ' МСК';
      } catch {
        return '—';
      }
    };
    const tierBadgeHtml = (u: any) => {
      if (u.onlineNow) {
        return '<span class="tag sm" style="background:#dcfce7;color:#15803d;border-color:#86efac;font-weight:700">🟢 Онлайн</span>';
      }
      if (u.tier === 'top') {
        return '<span class="tag sm" style="background:#fef3c7;color:#b45309;border-color:#fcd34d;font-weight:700">🔥 Топ-актив</span>';
      }
      if (u.tier === 'active') {
        return '<span class="tag sm" style="background:#ecfdf5;color:#047857;border-color:#a7f3d0;font-weight:700">🟢 Активен</span>';
      }
      if (u.tier === 'low') {
        return '<span class="tag sm" style="background:#ffedd5;color:#c2410c;border-color:#fdba74;font-weight:700">🟡 Слабый</span>';
      }
      return '<span class="tag sm" style="background:#fee2e2;color:#b91c1c;border-color:#fca5a5;font-weight:700">🔴 Неактивен</span>';
    };
    const safeImgUrl = (url: any) => {
      const s = String(url || '').trim();
      if (!s) return '';
      if (/^(https?:\/\/|\/|data:image\/(png|jpeg|jpg|webp|svg\+xml))/i.test(s)) return s;
      return '';
    };

    const filterUsers = () => {
      const qNorm = String(__cliCtx.UR_Q || '').toLowerCase().replace(/ё/g, 'е').trim();
      let list = allUsers.filter((u: any) => {
        if (__cliCtx.UR_FILT === 'clubs' && u.kind !== 'club') return false;
        if (__cliCtx.UR_FILT === 'top' && u.tier !== 'top') return false;
        if (__cliCtx.UR_FILT === 'candidates' && !u.removalCandidate) return false;
        if (__cliCtx.UR_FILT === 'inactive' && u.tier !== 'inactive' && u.tier !== 'low') return false;
        if (__cliCtx.UR_FILT === 'spectators' && u.kind !== 'spectator') return false;
        if (qNorm) {
          const hay = `${u.displayName || ''} ${u.teamName || ''} ${u.telegramUsername || ''} ${u.tgId || ''} ${u.compName || ''}`.toLowerCase().replace(/ё/g, 'е');
          if (!hay.includes(qNorm)) return false;
        }
        return true;
      });
      if (__cliCtx.UR_SORT === 'score_asc') {
        list = [...list].sort((a: any, b: any) => (a.score - b.score) || (Number(a.lastSeenAt || 0) - Number(b.lastSeenAt || 0)));
      } else if (__cliCtx.UR_SORT === 'recent') {
        list = [...list].sort((a: any, b: any) => (b.onlineNow ? 1 : 0) - (a.onlineNow ? 1 : 0) || (Number(b.lastSeenAt || 0) - Number(a.lastSeenAt || 0)) || (b.score - a.score));
      } else if (__cliCtx.UR_SORT === 'lineups') {
        list = [...list].sort((a: any, b: any) => (b.lineupsSubmittedTotal - a.lineupsSubmittedTotal) || (b.score - a.score));
      } else {
        list = [...list].sort((a: any, b: any) => (a.rank - b.rank));
      }
      return list;
    };

    const medalOf = (idx: any) => idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`;

    ab.innerHTML = `
      <div class="panel" style="margin-bottom:12px">
        <div class="row sp" style="gap:10px;flex-wrap:wrap;margin-bottom:12px">
          <div>
            <h3 style="margin:0;font-size:17px">🏆 Рейтинг активности пользователей (${__cliCtx.e(sum.season || '')})</h3>
            <div class="small muted">Оценка строится по реальным действиям: онлайн и визиты, поданные составы, заявка на сезон, трансферы, прогнозы и реклама (с вычетом ТП).</div>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn alt sm" id="ur_open_part_btn">👥 Участники клубов</button>
            <button type="button" class="btn alt sm" id="ur_refresh_btn">🔄 Обновить</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px">
          <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#0f172a">${sum.totalUsers || 0}</div>
            <div class="small" style="color:#334155;font-weight:600">👤 Всего в рейтинге</div>
            <div class="muted" style="font-size:11px">В клубах: ${sum.clubManagersCount || 0} · Зрители: ${sum.spectatorsCount || 0}</div>
          </div>
          <div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#b45309">${sum.topCount || 0}</div>
            <div class="small" style="color:#92400e;font-weight:600">🔥 Топ-актив</div>
            <div class="muted" style="font-size:11px">Онлайн сейчас: ${sum.onlineNowCount || 0}</div>
          </div>
          <div style="background:#f0fdf4;border:1px solid #86efac;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#15803d">${sum.activeCount || 0}</div>
            <div class="small" style="color:#166534;font-weight:600">🟢 Активные</div>
            <div class="muted" style="font-size:11px">Слабые (1–3 дн.): ${sum.lowCount || 0}</div>
          </div>
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:10px 12px">
            <div style="font-size:20px;font-weight:800;color:#b91c1c">${sum.inactiveCount || 0}</div>
            <div class="small" style="color:#991b1b;font-weight:600">🔴 Неактивные</div>
            <div class="muted" style="font-size:11px">Кандидаты на снятие с клуба: ${sum.removalCandidatesCount || 0}</div>
          </div>
        </div>

        ${topActive.length ? `
          <div style="margin-bottom:14px">
            <div style="font-size:13px;font-weight:800;color:#1e293b;margin-bottom:8px">👑 Топ самых активных пользователей</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px">
              ${topActive.slice(0, 8).map((u: any, idx: any) => {
                const avatar = safeImgUrl(u.teamLogo) || safeImgUrl(u.photoUrl);
                return `
                  <div style="background:${idx === 0 ? 'linear-gradient(135deg,#fffbeb,#fef3c7)' : '#ffffff'};border:1.5px solid ${idx === 0 ? '#f59e0b' : (idx < 3 ? '#cbd5e1' : '#e2e8f0')};border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:6px">
                    <div class="row sp" style="gap:6px;align-items:flex-start">
                      <div class="row" style="gap:8px;align-items:center;min-width:0;flex:1">
                        <span style="font-size:16px;font-weight:800;flex-shrink:0">${medalOf(idx)}</span>
                        ${avatar ? `<img src="${__cliCtx.e(avatar)}" alt="" style="width:26px;height:26px;border-radius:6px;object-fit:contain;flex-shrink:0">` : ''}
                        <div style="min-width:0">
                          <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${__cliCtx.e(u.displayName)}</div>
                          <div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${u.teamName ? `${__cliCtx.e(u.teamName)} · ${__cliCtx.e(u.compName)}` : 'Зритель / Прогнозы'}</div>
                        </div>
                      </div>
                      <span class="tag sm" style="background:#0f172a;color:#fff;font-weight:800;flex-shrink:0">${u.score} б.</span>
                    </div>
                    <div class="row sp" style="gap:6px;flex-wrap:wrap;font-size:11px;color:#475569">
                      <span>${u.onlineNow ? '🟢 Онлайн' : `🕒 ${__cliCtx.e(fmtAgoRu(u.lastSeenAt))}`}</span>
                      <span>📋 ${u.lineupsSubmittedTotal} сост. · 🎯 ${u.predictionsCount} прог.</span>
                    </div>
                  </div>`;
              }).join('')}
            </div>
          </div>
        ` : ''}

        <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">
          <input id="ur_q" type="search" value="${__cliCtx.e(__cliCtx.UR_Q)}" placeholder="🔍 Поиск пользователя, клуба или @username..." style="flex:1;min-width:210px">
          <select id="ur_filt" style="min-width:210px">
            <option value="all" ${__cliCtx.UR_FILT === 'all' ? 'selected' : ''}>Все пользователи (${allUsers.length})</option>
            <option value="clubs" ${__cliCtx.UR_FILT === 'clubs' ? 'selected' : ''}>🏟️ Менеджеры клубов (${sum.clubManagersCount || 0})</option>
            <option value="candidates" ${__cliCtx.UR_FILT === 'candidates' ? 'selected' : ''}>⚠️ Кандидаты на удаление из клуба (${sum.removalCandidatesCount || 0})</option>
            <option value="top" ${__cliCtx.UR_FILT === 'top' ? 'selected' : ''}>🔥 Топ-актив (${sum.topCount || 0})</option>
            <option value="inactive" ${__cliCtx.UR_FILT === 'inactive' ? 'selected' : ''}>🔴 Неактивные и слабые</option>
            <option value="spectators" ${__cliCtx.UR_FILT === 'spectators' ? 'selected' : ''}>🎫 Зрители без клуба (${sum.spectatorsCount || 0})</option>
          </select>
          <select id="ur_sort" style="min-width:205px">
            <option value="score_desc" ${__cliCtx.UR_SORT === 'score_desc' ? 'selected' : ''}>Сорт: Топ активных (баллы ↓)</option>
            <option value="score_asc" ${__cliCtx.UR_SORT === 'score_asc' ? 'selected' : ''}>Сорт: Неактивные (баллы ↑)</option>
            <option value="recent" ${__cliCtx.UR_SORT === 'recent' ? 'selected' : ''}>Сорт: Свежие визиты</option>
            <option value="lineups" ${__cliCtx.UR_SORT === 'lineups' ? 'selected' : ''}>Сорт: По поданным составам</option>
          </select>
        </div>
      </div>

      <div class="panel">
        <div class="row sp" style="margin-bottom:8px;flex-wrap:wrap;gap:6px">
          <div class="small muted" id="ur_shown_count"></div>
        </div>
        <div class="wrap" style="overflow-x:auto">
          <table style="width:100%;font-size:13px">
            <thead>
              <tr>
                <th>#</th>
                <th class="l">Пользователь / Клуб</th>
                <th>Уровень</th>
                <th>Баллы</th>
                <th class="l">Активность в клубе и на сайте</th>
                <th class="l">Последний визит</th>
                <th></th>
              </tr>
            </thead>
            <tbody id="ur_tbody"></tbody>
          </table>
        </div>
      </div>

      ${recentRemovals.length ? `
        <div class="panel" style="margin-top:12px">
          <h4 style="margin:0 0 8px;font-size:14px">🗂️ Последние удаления из клубов (${recentRemovals.length})</h4>
          <div style="display:grid;gap:6px">
            ${recentRemovals.slice(0, 8).map((rm: any) => `
              <div class="row sp" style="padding:6px 10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;font-size:12px;gap:8px;flex-wrap:wrap">
                <div>
                  <b>${__cliCtx.e(rm.teamName || 'Клуб')}</b> · снят: <b>${__cliCtx.e(rm.ownerName || 'Участник')}</b>
                  ${rm.tgUsername ? ` (<span>@${__cliCtx.e(rm.tgUsername)}</span>)` : ''}
                  ${rm.reason ? ` — <span class="muted">${__cliCtx.e(rm.reason)}</span>` : ''}
                </div>
                <div class="small muted">${__cliCtx.e(fmtMskDt(rm.at))}${rm.rotateCode ? ' · код обновлён' : ''}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    const paintUsersTable = () => {
      const list = filterUsers();
      const cntEl = __cliCtx.$('#ur_shown_count');
      const tbody = __cliCtx.$('#ur_tbody');
      if (cntEl) cntEl.textContent = `Показано пользователей: ${list.length} из ${allUsers.length}`;
      if (!tbody) return;
      if (!list.length) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty">По выбранным фильтрам пользователей нет.</td></tr>';
        return;
      }
      tbody.innerHTML = list.map((u: any) => {
        const logoUrl = safeImgUrl(u.teamLogo);
        const photoUrl = safeImgUrl(u.photoUrl);
        const bd = u.breakdown || {};
        return `
          <tr style="${u.removalCandidate ? 'background:#fff5f5' : ''}">
            <td style="font-weight:800;white-space:nowrap">${u.rank <= 3 ? medalOf(u.rank - 1) : `#${u.rank}`}</td>
            <td class="l" style="min-width:210px">
              <div class="row" style="gap:8px;align-items:center">
                ${logoUrl
                  ? `<img src="${__cliCtx.e(logoUrl)}" class="t-logo sm" alt="">`
                  : (photoUrl ? `<img src="${__cliCtx.e(photoUrl)}" style="width:24px;height:24px;border-radius:50%;object-fit:cover" alt="">` : '')}
                <div>
                  <div style="font-weight:700">${__cliCtx.e(u.displayName)}</div>
                  <div class="small muted">
                    ${u.teamName
                      ? `<b class="team-clickable" data-open-team-stats="${__cliCtx.e(u.teamId)}" style="cursor:pointer">${__cliCtx.e(u.teamName)}</b> · ${__cliCtx.e(u.compName)}`
                      : '🎫 Зритель / Прогнозы'}
                    ${u.telegramUsername ? ` · @${__cliCtx.e(u.telegramUsername)}` : ''}
                  </div>
                </div>
              </div>
            </td>
            <td style="white-space:nowrap">
              ${tierBadgeHtml(u)}
              ${u.removalCandidate ? '<div style="font-size:10.5px;color:#b91c1c;font-weight:700;margin-top:2px">⚠️ Кандидат на снятие</div>' : ''}
            </td>
            <td style="white-space:nowrap">
              <span class="tag sm" style="background:#0f172a;color:#fff;font-weight:800;font-size:12px">${u.score} б.</span>
              <div class="small muted" style="font-size:10px;margin-top:2px" title="Свежесть + Визиты + Составы + Клуб + Интерактив - ТП">
                +${bd.recencyPts || 0}/+${bd.visitsPts || 0}/+${bd.lineupsPts || 0}${bd.techPenalty ? `/<span style="color:#dc2626">-${bd.techPenalty}</span>` : ''}
              </div>
            </td>
            <td class="l" style="min-width:220px;font-size:12px">
              <div>
                ${u.kind === 'club'
                  ? `Составы: <b>${u.lineupsSubmittedTotal}</b>${u.totalScheduled ? ` (ближ.: ${u.nextMatchSubmitted ? '✅' : '❌'}, ${u.submittedUpcomingCount}/${u.totalScheduled})` : ''} · Заявка: ${u.seasonSubmitted ? '✅' : '—'}`
                  : 'Без клуба'}
              </div>
              <div class="small muted">
                Визиты: <b>${u.visitsCount}</b> · Трансферы: ${u.transfersCount} · Прогнозы: ${u.predictionsCount} · Реклама: ${u.adsCount}${u.techDefeatsCount ? ` · <span style="color:#dc2626;font-weight:700">ТП: ${u.techDefeatsCount}</span>` : ''}
              </div>
            </td>
            <td class="l" style="white-space:nowrap;font-size:12px">
              <div><b>${__cliCtx.e(fmtAgoRu(u.lastSeenAt))}</b></div>
              <div class="small muted">${__cliCtx.e(fmtMskDt(u.lastSeenAt))}</div>
            </td>
            <td style="text-align:right;white-space:nowrap">
              <div class="row" style="gap:4px;justify-content:flex-end;flex-wrap:wrap">
                ${u.kind === 'club' && u.teamId
                  ? `<button type="button" class="btn sm" data-ur-kick="${__cliCtx.e(u.teamId)}" data-ur-team="${__cliCtx.e(u.teamName)}" data-ur-owner="${__cliCtx.e(u.displayName)}" data-ur-user="${__cliCtx.e(u.telegramUsername || '')}" data-ur-seen="${__cliCtx.e(fmtAgoRu(u.lastSeenAt))}" style="background:#fee2e2;color:#b91c1c;border:1px solid #fca5a5" title="Убрать пользователя из клуба">🚫 Убрать</button>`
                  : ''}
                ${u.tgId
                  ? `<button type="button" class="btn sm" data-ur-msg="${__cliCtx.e(u.tgId)}" data-ur-label="${__cliCtx.e(u.displayName)}" data-ur-user="${__cliCtx.e(u.telegramUsername || '')}" data-ur-team="${__cliCtx.e(u.teamName || '')}" style="background:#0284c7;color:#fff" title="Написать в Telegram-бот">✉️ В бот</button>`
                  : ''}
                ${u.teamId
                  ? `<button type="button" class="btn alt sm" data-ur-club="${__cliCtx.e(u.teamId)}" title="Открыть кабинет клуба">🏟️ Клуб</button>`
                  : ''}
              </div>
            </td>
          </tr>
        `;
      }).join('');

      ab.querySelectorAll('#ur_tbody [data-ur-kick]').forEach((b: any) => {
        b.onclick = () => {
          openRemoveClubUserModal({
            teamId: b.dataset.urKick,
            teamName: b.dataset.urTeam,
            ownerName: b.dataset.urOwner,
            telegramUsername: b.dataset.urUser,
            lastSeenText: b.dataset.urSeen
          }, () => re());
        };
      });
      ab.querySelectorAll('#ur_tbody [data-ur-msg]').forEach((b: any) => {
        b.onclick = () => {
          openQuickBotMsgModal({
            tgId: b.dataset.urMsg,
            label: b.dataset.urLabel,
            username: b.dataset.urUser,
            teamName: b.dataset.urTeam
          });
        };
      });
      ab.querySelectorAll('#ur_tbody [data-ur-club]').forEach((b: any) => {
        b.onclick = () => {
          __cliCtx.CLUB_TID = b.dataset.urClub;
          location.hash = '#/club';
        };
      });
    };

    paintUsersTable();
    if (__cliCtx.$('#ur_open_part_btn')) __cliCtx.$('#ur_open_part_btn').onclick = () => { __cliCtx.AT = 'participants'; re(); };
    if (__cliCtx.$('#ur_refresh_btn')) __cliCtx.$('#ur_refresh_btn').onclick = re;
    if (__cliCtx.$('#ur_q')) __cliCtx.$('#ur_q').oninput = (ev: any) => { __cliCtx.UR_Q = ev.target.value || ''; paintUsersTable(); };
    if (__cliCtx.$('#ur_filt')) __cliCtx.$('#ur_filt').onchange = (ev: any) => { __cliCtx.UR_FILT = ev.target.value; paintUsersTable(); };
    if (__cliCtx.$('#ur_sort')) __cliCtx.$('#ur_sort').onchange = (ev: any) => { __cliCtx.UR_SORT = ev.target.value; paintUsersTable(); };
  }
  else if (__cliCtx.AT === 'bot_msg') {
    const data = await __cliCtx.api('/admin/telegram/recipients');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const recipients = Array.isArray(data.recipients) ? data.recipients : [];
    const clubsWithoutTg = Array.isArray(data.clubsWithoutTg) ? data.clubsWithoutTg : [];
    const history = Array.isArray(data.history) ? data.history : [];
    const validIds = new Set(recipients.map((r: any) => r.tgId));
    for (const id of [...__cliCtx.BOT_MSG_SEL]) {
      if (!validIds.has(id)) __cliCtx.BOT_MSG_SEL.delete(id);
    }
    const clubRecipients = recipients.filter((r: any) => Boolean(r.teamId));

    const fmtMskFull = (ts: any) => {
      if (!ts) return '—';
      try {
        return new Date(Number(ts)).toLocaleString('ru-RU', {
          timeZone: 'Europe/Moscow',
          day: '2-digit',
          month: '2-digit',
          year: '2-digit',
          hour: '2-digit',
          minute: '2-digit'
        }) + ' МСК';
      } catch {
        return '—';
      }
    };

    const getFilteredRecipients = () => {
      const qNorm = String(__cliCtx.BOT_MSG_Q || '').toLowerCase().replace(/ё/g, 'е').trim();
      if (!qNorm) return recipients;
      return recipients.filter((r: any) => {
        const hay = `${r.displayName || ''} ${r.teamName || ''} ${r.compName || ''} ${r.username || ''} ${r.tgId || ''}`.toLowerCase().replace(/ё/g, 'е');
        return hay.includes(qNorm);
      });
    };

    const getTargetCount = () => {
      if (__cliCtx.BOT_MSG_MODE === 'all') return recipients.length;
      if (__cliCtx.BOT_MSG_MODE === 'clubs') return clubRecipients.length;
      if (__cliCtx.BOT_MSG_MODE === 'custom_id') return String(__cliCtx.BOT_MSG_CUSTOM_ID || '').trim() ? 1 : 0;
      return __cliCtx.BOT_MSG_SEL.size;
    };

    const allTeamOpts = [
      ...(clubsWithoutTg.length ? [`<optgroup label="Клубы без привязанного Telegram">${clubsWithoutTg.map((c: any) => `<option value="${__cliCtx.e(c.id)}" ${__cliCtx.BOT_MSG_LINK_TEAM === c.id ? 'selected' : ''}>${__cliCtx.e(c.name)} (${__cliCtx.e(c.compName)})</option>`).join('')}</optgroup>`] : []),
      `<optgroup label="Все клубы">${T.slice().sort((a: any, b: any) => a.name.localeCompare(b.name, 'ru')).map((t: any) => `<option value="${__cliCtx.e(t.id)}" ${__cliCtx.BOT_MSG_LINK_TEAM === t.id ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}</optgroup>`
    ].join('');

    const renderLastResHtml = () => {
      if (!__cliCtx.BOT_MSG_LAST_RES) return '';
      const r = __cliCtx.BOT_MSG_LAST_RES;
      const items = Array.isArray(r.results) ? r.results : [];
      return `
        <div style="margin-top:12px;padding:10px 12px;border-radius:8px;border:1px solid ${r.failedCount ? '#fde68a' : '#86efac'};background:${r.failedCount ? '#fffbeb' : '#f0fdf4'}">
          <div style="font-weight:700;font-size:13px;margin-bottom:6px">
            Результат отправки: доставлено <b>${r.sentCount || 0}</b> из <b>${r.totalTargets || 0}</b>${r.failedCount ? `, ошибок: <span style="color:#b91c1c">${r.failedCount}</span>` : ' ✅'}
          </div>
          <div style="max-height:150px;overflow-y:auto;display:flex;flex-direction:column;gap:4px">
            ${items.map((it: any) => `
              <div class="small" style="display:flex;justify-content:space-between;gap:8px;padding:3px 6px;background:#fff;border-radius:5px;border:1px solid #e2e8f0">
                <span>${it.ok ? '✅' : '❌'} <b>${__cliCtx.e(it.label || it.tgId)}</b></span>
                <span class="muted">${it.ok ? 'Доставлено' : __cliCtx.e(it.error || 'Ошибка')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    };

    ab.innerHTML = `
      <div class="panel" style="margin-bottom:12px">
        <div class="row sp" style="gap:10px;flex-wrap:wrap">
          <div>
            <h3 style="margin:0;font-size:17px">✉️ Сообщения пользователям в Telegram-бот</h3>
            <div class="small muted">Отправляйте сообщения всем участникам сразу, владельцам клубов, выбранным пользователям или по конкретному Telegram ID.</div>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <button type="button" class="btn alt sm" id="bm_sync_btn" title="Загрузить пользователей, которые писали /start боту">🔄 Подтянуть из бота</button>
            <button type="button" class="btn alt sm" id="bm_refresh_btn">🔄 Обновить</button>
          </div>
        </div>
        <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">
          ${data.hasBotToken
            ? `<span class="tag sm" style="background:#dcfce7;color:#15803d;border-color:#86efac;font-weight:700">✅ Бот подключён</span>`
            : `<span class="tag sm" style="background:#fee2e2;color:#b91c1c;border-color:#fca5a5;font-weight:700">⚠️ Токен бота не задан (вкладка «Настройки»)</span>`}
          <span class="tag sm">👥 Всего контактов: <b>${recipients.length}</b></span>
          <span class="tag sm">🏟️ Привязано клубов: <b>${clubRecipients.length}</b></span>
          ${data.defaultChannel ? `<span class="tag sm">📢 Канал: <code>${__cliCtx.e(data.defaultChannel)}</code></span>` : ''}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:12px;margin-bottom:12px;align-items:start">
        <div class="panel">
          <h3 style="margin:0 0 10px;font-size:16px">📨 Написать сообщение</h3>
          <div class="small muted" style="margin-bottom:6px">Кому отправить:</div>
          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px" id="bm_mode_tabs">
            <button type="button" class="btn sm ${__cliCtx.BOT_MSG_MODE === 'all' ? '' : 'alt'}" data-bm-mode="all">📢 Всем (${recipients.length})</button>
            <button type="button" class="btn sm ${__cliCtx.BOT_MSG_MODE === 'clubs' ? '' : 'alt'}" data-bm-mode="clubs">🏟️ Клубам (${clubRecipients.length})</button>
            <button type="button" class="btn sm ${__cliCtx.BOT_MSG_MODE === 'selected' ? '' : 'alt'}" data-bm-mode="selected">🎯 Выбранным (<span id="bm_sel_badge">${__cliCtx.BOT_MSG_SEL.size}</span>)</button>
            <button type="button" class="btn sm ${__cliCtx.BOT_MSG_MODE === 'custom_id' ? '' : 'alt'}" data-bm-mode="custom_id">🆔 По Telegram ID</button>
          </div>

          <div id="bm_custom_wrap" style="margin-bottom:10px;display:${__cliCtx.BOT_MSG_MODE === 'custom_id' ? 'block' : 'none'}">
            <label class="small muted" style="display:block;margin-bottom:4px">Числовой Telegram ID пользователя (или @username канала)</label>
            <input id="bm_custom_id" value="${__cliCtx.e(__cliCtx.BOT_MSG_CUSTOM_ID)}" placeholder="Например: 123456789 или @mychannel" style="width:100%">
          </div>

          <div id="bm_sel_summary" class="small" style="margin-bottom:10px;padding:7px 10px;border-radius:6px;background:#f8fafc;border:1px solid #e2e8f0;display:${__cliCtx.BOT_MSG_MODE === 'selected' ? 'flex' : 'none'};justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span id="bm_sel_summary_txt"></span>
            <button type="button" class="btn alt sm" id="bm_clear_sel_btn">Очистить</button>
          </div>

          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:8px">
            <span class="small muted" style="align-self:center">Шаблон:</span>
            <button type="button" class="btn alt sm" data-bm-tpl="welcome">📘 Новичку</button>
            <button type="button" class="btn alt sm" data-bm-tpl="lineup">⏰ О составе</button>
            <button type="button" class="btn alt sm" data-bm-tpl="news">📢 Важная новость</button>
            <button type="button" class="btn alt sm" data-bm-tpl="round">⚽ Старт тура</button>
          </div>

          <div class="row sp" style="gap:8px;margin-bottom:6px;flex-wrap:wrap">
            <div class="row" style="gap:10px;align-items:center">
              <label class="small" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;margin:0">
                <input type="radio" name="bm_parse" value="HTML" ${__cliCtx.BOT_MSG_PARSE === 'HTML' ? 'checked' : ''} style="width:auto"> HTML
              </label>
              <label class="small" style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;margin:0">
                <input type="radio" name="bm_parse" value="plain" ${__cliCtx.BOT_MSG_PARSE === 'plain' ? 'checked' : ''} style="width:auto"> Обычный текст
              </label>
            </div>
            <span class="small muted">Поддержка: &lt;b&gt;, &lt;i&gt;, &lt;code&gt;</span>
          </div>

          <textarea id="bm_text" rows="7" maxlength="8000" placeholder="Введите текст сообщения для пользователей..." style="width:100%;font-size:14px;line-height:1.45">${__cliCtx.e(__cliCtx.BOT_MSG_TEXT)}</textarea>

          <div class="row sp" style="margin-top:10px;gap:8px;flex-wrap:wrap">
            <span class="small muted" id="bm_char_cnt">${__cliCtx.BOT_MSG_TEXT.length} / 8000</span>
            <button type="button" class="btn" id="bm_send_btn" style="background:#0284c7;color:#fff;font-weight:700" ${!data.hasBotToken ? 'disabled' : ''}>
              📨 Отправить (<span id="bm_target_cnt">${getTargetCount()}</span>)
            </button>
          </div>
          <div id="bm_last_res_wrap">${renderLastResHtml()}</div>
        </div>

        <div class="panel">
          <div class="row sp" style="margin-bottom:8px;gap:8px;flex-wrap:wrap">
            <h3 style="margin:0;font-size:16px">👥 Получатели в боте</h3>
            <div class="row" style="gap:4px;flex-wrap:wrap">
              <button type="button" class="btn alt sm" id="bm_sel_vis_btn">Выбрать всех</button>
              <button type="button" class="btn alt sm" id="bm_sel_clubs_btn">Только клубы</button>
            </div>
          </div>
          <input id="bm_q" type="search" value="${__cliCtx.e(__cliCtx.BOT_MSG_Q)}" placeholder="🔍 Поиск по имени, клубу, @username или Telegram ID..." style="width:100%;margin-bottom:8px">
          <div id="bm_rec_list" style="max-height:390px;overflow-y:auto;display:flex;flex-direction:column;gap:6px"></div>

          <details style="margin-top:12px;border-top:1px solid #e2e8f0;padding-top:10px" ${__cliCtx.BOT_MSG_LINK_TEAM ? 'open' : ''}>
            <summary style="cursor:pointer;font-weight:700;font-size:13px;color:#0f172a">➕ Добавить или привязать Telegram ID к клубу</summary>
            <div class="small muted" style="margin:6px 0 8px">
              Если пользователь ещё не открывал Mini App в Telegram, укажите его числовой Telegram ID вручную (узнать можно через @userinfobot), и он сразу появится в списке рассылки.
            </div>
            <div style="display:grid;gap:8px">
              <input id="bm_link_tgid" placeholder="Telegram ID (только цифры, например 512345678)">
              <input id="bm_link_name" placeholder="Имя или @username (необязательно)">
              <select id="bm_link_team">
                <option value="">— Без привязки к клубу (просто пользователь) —</option>
                ${allTeamOpts}
              </select>
              <button type="button" class="btn alt sm" id="bm_link_save_btn">💾 Сохранить контакт</button>
            </div>
          </details>
        </div>
      </div>

      <div class="panel">
        <h3 style="margin:0 0 10px;font-size:16px">📜 История отправок (${history.length})</h3>
        ${history.length ? `
          <div class="wrap" style="overflow-x:auto">
            <table style="width:100%;font-size:13px">
              <thead>
                <tr>
                  <th class="l">Время</th>
                  <th class="l">Получатели</th>
                  <th>Доставка</th>
                  <th class="l">Текст</th>
                </tr>
              </thead>
              <tbody>
                ${history.map((h: any) => `
                  <tr>
                    <td class="l" style="white-space:nowrap">${__cliCtx.e(fmtMskFull(h.at))}</td>
                    <td class="l"><b>${__cliCtx.e(h.targetSummary || '')}</b></td>
                    <td style="white-space:nowrap">
                      <span class="tag sm" style="background:${h.failedCount ? '#fef3c7' : '#dcfce7'};color:${h.failedCount ? '#92400e' : '#15803d'};font-weight:700">
                        ✅ ${Number(h.sentCount || 0)} / ${Number(h.targetCount || 0)}
                      </span>
                      ${h.failedCount ? `<span class="small" style="color:#b91c1c;margin-left:4px">(${Number(h.failedCount)} ош.)</span>` : ''}
                    </td>
                    <td class="l" style="max-width:440px">
                      <div class="small" style="white-space:pre-wrap;word-break:break-word;max-height:66px;overflow:hidden">${__cliCtx.e(h.text || '')}</div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `<div class="small muted">История рассылок через сайт пока пуста.</div>`}
      </div>
    `;

    const paintComposerCounters = () => {
      const cnt = getTargetCount();
      if (__cliCtx.$('#bm_sel_badge')) __cliCtx.$('#bm_sel_badge').textContent = String(__cliCtx.BOT_MSG_SEL.size);
      if (__cliCtx.$('#bm_target_cnt')) __cliCtx.$('#bm_target_cnt').textContent = String(cnt);
      if (__cliCtx.$('#bm_custom_wrap')) __cliCtx.$('#bm_custom_wrap').style.display = __cliCtx.BOT_MSG_MODE === 'custom_id' ? 'block' : 'none';
      if (__cliCtx.$('#bm_sel_summary')) {
        __cliCtx.$('#bm_sel_summary').style.display = __cliCtx.BOT_MSG_MODE === 'selected' ? 'flex' : 'none';
        const names = recipients.filter((r: any) => __cliCtx.BOT_MSG_SEL.has(r.tgId)).slice(0, 3).map((r: any) => r.teamName ? `${r.displayName} (${r.teamName})` : r.displayName);
        const extra = __cliCtx.BOT_MSG_SEL.size > 3 ? ` и ещё ${__cliCtx.BOT_MSG_SEL.size - 3}` : '';
        if (__cliCtx.$('#bm_sel_summary_txt')) {
          __cliCtx.$('#bm_sel_summary_txt').innerHTML = __cliCtx.BOT_MSG_SEL.size
            ? `Выбрано: <b>${__cliCtx.BOT_MSG_SEL.size}</b> (${__cliCtx.e(names.join(', '))}${__cliCtx.e(extra)})`
            : 'Отметьте галочками нужных участников справа или нажмите «Только ему».';
        }
      }
      ab.querySelectorAll('#bm_mode_tabs [data-bm-mode]').forEach((btn: any) => {
        const active = btn.dataset.bmMode === __cliCtx.BOT_MSG_MODE;
        btn.className = `btn sm ${active ? '' : 'alt'}`;
      });
    };

    const paintRecipientsList = () => {
      const box = __cliCtx.$('#bm_rec_list');
      if (!box) return;
      const list = getFilteredRecipients();
      if (!list.length) {
        box.innerHTML = recipients.length
          ? `<div class="small muted" style="padding:14px;text-align:center">Никого не найдено по запросу «${__cliCtx.e(__cliCtx.BOT_MSG_Q)}».</div>`
          : `<div class="small muted" style="padding:14px;background:#f8fafc;border-radius:8px;border:1px dashed #cbd5e1;line-height:1.5">
              Пока нет пользователей бота в базе.<br>
              • Пользователи добавляются автоматически при входе через Telegram Mini App,<br>
              • Нажмите <b>«🔄 Подтянуть из бота»</b> сверху, если участники уже нажимали <code>/start</code>,<br>
              • Или добавьте нужный Telegram ID вручную в блоке ниже.
            </div>`;
        return;
      }
      box.innerHTML = list.map((r: any) => {
        const checked = __cliCtx.BOT_MSG_SEL.has(r.tgId);
        return `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;border:1px solid ${checked ? '#38bdf8' : '#e2e8f0'};background:${checked ? '#f0f9ff' : '#fff'};border-radius:8px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;flex:1;min-width:0;margin:0">
              <input type="checkbox" data-bm-chk="${__cliCtx.e(r.tgId)}" ${checked ? 'checked' : ''} style="width:auto;flex-shrink:0">
              ${r.teamLogo ? `<img class="t-logo sm" src="${r.teamLogo}" alt="" style="flex-shrink:0">` : ''}
              <div style="min-width:0;flex:1">
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${__cliCtx.e(r.displayName)}
                  ${r.teamName ? `<span class="tag sm" style="margin-left:4px;font-size:10.5px">${__cliCtx.e(r.teamName)}</span>` : ''}
                  ${r.blockedBot ? `<span class="tag sm" style="background:#fee2e2;color:#b91c1c;margin-left:4px;font-size:10px">Бот заблокирован</span>` : ''}
                </div>
                <div class="small muted" style="font-size:11px">
                  ${r.username ? `@${__cliCtx.e(r.username)} · ` : ''}ID ${__cliCtx.e(r.tgId)}${r.compName ? ` · ${__cliCtx.e(r.compName)}` : ''}
                </div>
              </div>
            </label>
            <button type="button" class="btn alt sm" data-bm-only="${__cliCtx.e(r.tgId)}" title="Выбрать только этого пользователя" style="flex-shrink:0">✉️ Только ему</button>
          </div>
        `;
      }).join('');

      box.querySelectorAll('[data-bm-chk]').forEach((chk: any) => {
        chk.onchange = () => {
          const id = chk.dataset.bmChk;
          if (chk.checked) __cliCtx.BOT_MSG_SEL.add(id);
          else __cliCtx.BOT_MSG_SEL.delete(id);
          if (__cliCtx.BOT_MSG_SEL.size > 0 && __cliCtx.BOT_MSG_MODE !== 'selected') __cliCtx.BOT_MSG_MODE = 'selected';
          paintComposerCounters();
          paintRecipientsList();
        };
      });
      box.querySelectorAll('[data-bm-only]').forEach((btn: any) => {
        btn.onclick = () => {
          const id = btn.dataset.bmOnly;
          __cliCtx.BOT_MSG_SEL.clear();
          __cliCtx.BOT_MSG_SEL.add(id);
          __cliCtx.BOT_MSG_MODE = 'selected';
          paintComposerCounters();
          paintRecipientsList();
          const ta = __cliCtx.$('#bm_text');
          if (ta) ta.focus();
        };
      });
    };

    paintComposerCounters();
    paintRecipientsList();

    ab.querySelectorAll('#bm_mode_tabs [data-bm-mode]').forEach((btn: any) => {
      btn.onclick = () => {
        __cliCtx.BOT_MSG_MODE = btn.dataset.bmMode;
        paintComposerCounters();
      };
    });
    if (__cliCtx.$('#bm_custom_id')) __cliCtx.$('#bm_custom_id').oninput = (ev: any) => {
      __cliCtx.BOT_MSG_CUSTOM_ID = ev.target.value || '';
      paintComposerCounters();
    };
    if (__cliCtx.$('#bm_clear_sel_btn')) __cliCtx.$('#bm_clear_sel_btn').onclick = () => {
      __cliCtx.BOT_MSG_SEL.clear();
      paintComposerCounters();
      paintRecipientsList();
    };
    if (__cliCtx.$('#bm_sel_vis_btn')) __cliCtx.$('#bm_sel_vis_btn').onclick = () => {
      for (const r of getFilteredRecipients()) __cliCtx.BOT_MSG_SEL.add(r.tgId);
      __cliCtx.BOT_MSG_MODE = 'selected';
      paintComposerCounters();
      paintRecipientsList();
    };
    if (__cliCtx.$('#bm_sel_clubs_btn')) __cliCtx.$('#bm_sel_clubs_btn').onclick = () => {
      __cliCtx.BOT_MSG_SEL.clear();
      for (const r of getFilteredRecipients()) {
        if (r.teamId) __cliCtx.BOT_MSG_SEL.add(r.tgId);
      }
      __cliCtx.BOT_MSG_MODE = 'selected';
      paintComposerCounters();
      paintRecipientsList();
    };
    if (__cliCtx.$('#bm_q')) __cliCtx.$('#bm_q').oninput = (ev: any) => {
      __cliCtx.BOT_MSG_Q = ev.target.value || '';
      paintRecipientsList();
    };
    ab.querySelectorAll('input[name="bm_parse"]').forEach((radio: any) => {
      radio.onchange = () => { __cliCtx.BOT_MSG_PARSE = radio.value === 'plain' ? 'plain' : 'HTML'; };
    });
    if (__cliCtx.$('#bm_text')) __cliCtx.$('#bm_text').oninput = (ev: any) => {
      __cliCtx.BOT_MSG_TEXT = ev.target.value || '';
      if (__cliCtx.$('#bm_char_cnt')) __cliCtx.$('#bm_char_cnt').textContent = `${__cliCtx.BOT_MSG_TEXT.length} / 8000`;
    };
    ab.querySelectorAll('[data-bm-tpl]').forEach((btn: any) => {
      btn.onclick = () => {
        const t = btn.dataset.bmTpl;
        const tplMap: Record<string, any> = {
          welcome: '👋 <b>Добро пожаловать в Вирт РПЛ и Кубок России!</b>\n\n<b>1. Можно играть сразу (без кода):</b>\n• Делайте прогнозы в «Прогноз на тур» за VLF Coins и очки\n• Голосуйте в «Симпатиях» и смотрите LIVE-трансляции и «Матч ТВ»\n• Профиль подтягивается из Telegram автоматически\n\n<b>2. Если вы получили код клуба (XXXX-XXXX):</b>\n• Введите код во вкладке «Войти» → откроется «Мой клуб»\n• ✈️ Логистика выезда закрывается <b>за 60 минут</b> до начала гостевого матча (МСК)\n• ⚽ Состав и тактика закрываются <b>за 10 минут</b> до старта (обязательно 11 игроков и вратарь, иначе ТП 0:3)\n\n📘 Подробная памятка всегда открыта в приложении во вкладке <b>«Новичкам»</b>!',
          lineup: '⏰ <b>Напоминание о составе!</b>\nНе забудьте подать состав и тактику своего клуба на ближайший матч на сайте лиги.',
          news: '📢 <b>Важное объявление администрации</b>\n',
          round: '⚽ <b>Новый тур уже открыт!</b>\nПроверьте расписание матчей и подготовьте команду к игре.'
        };
        const txt = tplMap[t] || '';
        const ta = __cliCtx.$('#bm_text');
        if (ta) {
          ta.value = txt;
          __cliCtx.BOT_MSG_TEXT = txt;
          if (__cliCtx.$('#bm_char_cnt')) __cliCtx.$('#bm_char_cnt').textContent = `${__cliCtx.BOT_MSG_TEXT.length} / 8000`;
          ta.focus();
        }
      };
    });

    if (__cliCtx.$('#bm_refresh_btn')) __cliCtx.$('#bm_refresh_btn').onclick = re;
    if (__cliCtx.$('#bm_sync_btn')) __cliCtx.$('#bm_sync_btn').onclick = async (ev: any) => {
      const btn = ev.currentTarget;
      btn.disabled = true;
      const prev = btn.textContent;
      btn.textContent = 'Синхронизация...';
      try {
        const res = await __cliCtx.api('/admin/telegram/sync-bot-users', {});
        __cliCtx.toast(`Проверено обновлений: ${res.updatesChecked}, найдено: ${res.usersFound} (+${res.added} новых)`);
        re();
      } catch (err: any) {
        __cliCtx.toast(err.message || 'Не удалось подтянуть пользователей', true);
        btn.disabled = false;
        btn.textContent = prev;
      }
    };
    if (__cliCtx.$('#bm_link_save_btn')) __cliCtx.$('#bm_link_save_btn').onclick = async () => {
      const tgId = String(__cliCtx.$('#bm_link_tgid')?.value || '').trim();
      const displayName = String(__cliCtx.$('#bm_link_name')?.value || '').trim();
      const teamId = String(__cliCtx.$('#bm_link_team')?.value || '').trim();
      const isUserOnly = displayName.startsWith('@');
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/telegram/link-club', {
        tgId,
        teamId,
        username: isUserOnly ? displayName : '',
        displayName: isUserOnly ? '' : displayName
      }), 'Контакт сохранён');
      if (r) {
        __cliCtx.BOT_MSG_LINK_TEAM = '';
        re();
      }
    };

    const executeSend = async () => {
      const btn = __cliCtx.$('#bm_send_btn');
      const text = String(__cliCtx.$('#bm_text')?.value || '').trim();
      if (!text) return __cliCtx.toast('Введите текст сообщения', true);
      const payload = {
        mode: __cliCtx.BOT_MSG_MODE,
        parseMode: __cliCtx.BOT_MSG_PARSE,
        text,
        customChatId: __cliCtx.BOT_MSG_MODE === 'custom_id' ? String(__cliCtx.$('#bm_custom_id')?.value || '').trim() : '',
        recipientIds: __cliCtx.BOT_MSG_MODE === 'selected' ? [...__cliCtx.BOT_MSG_SEL] : []
      };
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Отправка...';
      }
      try {
        const res = await __cliCtx.api('/admin/telegram/send-direct', payload);
        __cliCtx.BOT_MSG_LAST_RES = res;
        if (res.sentCount > 0 && res.failedCount === 0) {
          __cliCtx.toast(`Доставлено сообщений: ${res.sentCount}`);
          __cliCtx.BOT_MSG_TEXT = '';
        } else if (res.sentCount > 0) {
          __cliCtx.toast(`Отправлено: ${res.sentCount}, ошибок: ${res.failedCount}`, true);
        } else {
          __cliCtx.toast('Не удалось доставить ни одного сообщения', true);
        }
        re();
      } catch (err: any) {
        __cliCtx.toast(err.message || 'Ошибка отправки', true);
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = `📨 Отправить (<span id="bm_target_cnt">${getTargetCount()}</span>)`;
        }
      }
    };

    if (__cliCtx.$('#bm_send_btn')) __cliCtx.$('#bm_send_btn').onclick = () => {
      const text = String(__cliCtx.$('#bm_text')?.value || '').trim();
      if (!text) return __cliCtx.toast('Введите текст сообщения', true);
      const targetCnt = getTargetCount();
      if (!targetCnt) return __cliCtx.toast('Выберите хотя бы одного получателя', true);
      if (targetCnt > 1) {
        __cliCtx.confirmModal({
          title: 'Подтверждение рассылки в бот',
          msg: `Отправить это сообщение в Telegram-бот сразу ${targetCnt} получателям?`,
          okText: `Да, отправить (${targetCnt})`,
          okStyle: 'background:#0284c7;color:#fff;font-weight:700',
          onOk: executeSend
        });
      } else {
        executeSend();
      }
    };
  }
  else if (__cliCtx.AT === 'stadiums') {
    await __cliCtx.ensureStadiums().then((m: any) => m.renderAdminStadiumsTab(ab, ov, re));
  }
  else if (__cliCtx.AT === 'channels') {
    await __cliCtx.ensureChannels().then((m: any) => m.renderAdminChannelsTab(ab, ov, re));
  }
  else if (__cliCtx.AT === 'tv') {
    await __cliCtx.ensureMatchTv().then((m: any) => m.renderAdminTvTab(ab, ov, re));
  }
  else if (__cliCtx.AT === 'players') {
    const isNatPlTeam = (t: any) => !!(t && (t.national || t.nationalForeign || String(t.id || '').startsWith('tm_nt') || t.comp === 'national' || t.comp === 'national_u21'));
    const natTeams = T.filter(isNatPlTeam);
    const realTeams = T.filter((t: any) => !isNatPlTeam(t));
    const euTeams = realTeams.filter((t: any) => t.comp === 'europe');
    const ruTeams = realTeams.filter((t: any) => t.comp !== 'europe');
    const buildFilterClubOpts = (sel: any) => `
      <option value="" ${sel === '' ? 'selected' : ''}>Все команды и игроки</option>
      <option value="__europe__" ${sel === '__europe__' ? 'selected' : ''}>🌍 Вся Европа (клубы + пул)</option>
      <option value="__abroad_pool__" ${sel === '__abroad_pool__' ? 'selected' : ''}>🌍 Просто «Европа» (вне клубов)</option>
      <option value="__national__" ${sel === '__national__' ? 'selected' : ''}>🏳️ Игроки сборных</option>
      <option value="__free__" ${sel === '__free__' ? 'selected' : ''}>🆓 Свободные агенты (без клуба)</option>
      ${natTeams.length ? `<optgroup label="🏳️ Сборные">${natTeams.map((t: any) => `<option value="${t.id}" ${sel === t.id ? 'selected' : ''}>🏳️ ${__cliCtx.e(t.name)}</option>`).join('')}</optgroup>` : ''}
      ${euTeams.length ? `<optgroup label="🌍 Созданные клубы (Европа)">${euTeams.map((t: any) => `<option value="${t.id}" ${sel === t.id ? 'selected' : ''}>🌍 ${__cliCtx.e(t.name)}</option>`).join('')}</optgroup>` : ''}
      <optgroup label="🏆 Клубы России и Медиалиги">${ruTeams.map((t: any) => `<option value="${t.id}" ${sel === t.id ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}</optgroup>
    `;
    const buildPlayerTargetOpts = (selTeamId: any, isAbroadPool: any) => {
      const selVal = selTeamId ? selTeamId : (isAbroadPool ? '__europe__' : '');
      return `
        <option value="" ${selVal === '' ? 'selected' : ''}>🆓 Без клуба (свободный агент)</option>
        <option value="__europe__" ${selVal === '__europe__' ? 'selected' : ''}>🌍 Европа (зарубежный пул / свой зарубежный клуб)</option>
        ${natTeams.length ? `<optgroup label="🏳️ Сборные">${natTeams.map((t: any) => `<option value="${t.id}" ${selVal === t.id ? 'selected' : ''}>🏳️ ${__cliCtx.e(t.name)}${t.country ? ` (${__cliCtx.e(t.country)})` : ''}</option>`).join('')}</optgroup>` : ''}
        ${euTeams.length ? `<optgroup label="🌍 Созданные клубы (Европа)">${euTeams.map((t: any) => `<option value="${t.id}" ${selVal === t.id ? 'selected' : ''}>🌍 ${__cliCtx.e(t.name)}${t.country ? ` (${__cliCtx.e(t.country)})` : ''}</option>`).join('')}</optgroup>` : ''}
        <optgroup label="🏆 Клубы России и Медиалиги">${ruTeams.map((t: any) => `<option value="${t.id}" ${selVal === t.id ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}</optgroup>
      `;
    };
    const buildAbroadDatalist = () => {
      const names = new Set(['Европа', ...(ov.abroadPoolNames || []), ...(ov.foreignClubPresets || []).map((c: any) => c.name)]);
      return `<datalist id="f_abroad_dl">${[...names].map((n: any) => `<option value="${__cliCtx.e(n)}">`).join('')}</datalist>`;
    };

    ab.innerHTML = `<div class="panel">
      <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:14px;background:#fef2f2;border:1.5px solid #fca5a5;padding:12px 14px;border-radius:8px">
        <div>
          <div style="font-weight:800;color:#991b1b;font-size:15px">Управление базой футболистов</div>
          <div class="small" style="color:#7f1d1d;margin-top:2px">Удаление всех игроков из базы.</div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button class="btn sm" id="btn_clear_all_players" style="background:#dc2626;color:#fff;font-weight:800;cursor:pointer">🗑️ Удалить всех игроков из базы</button>
        </div>
      </div>
      <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:14px;background:#eff6ff;border:1.5px solid #bfdbfe;padding:12px 14px;border-radius:8px">
        <div style="flex:1;min-width:240px">
          <div style="font-weight:800;color:#1e3a8a;font-size:15px">Портреты футболистов (ИИ)</div>
          <div class="small" style="color:#1e40af;margin-top:2px">Нейросеть заполняет карточку: стиль игры, достижения, статистику за 2 сезона, форму, характер, новости. Один игрок — кнопка «Портрет» в его строке.</div>
          <label class="small" style="display:flex;align-items:center;gap:6px;margin-top:6px;cursor:pointer"><input type="checkbox" id="por_empty" style="width:auto"> только тем, у кого портрета ещё нет</label>
          <div id="por_status" class="small" style="margin-top:6px;font-weight:700;color:#1e3a8a"></div>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-start">
          <button class="btn sm" id="btn_por_club" style="font-weight:700">🧑‍🎨 Портреты выбранного клуба</button>
          <button class="btn sm" id="btn_por_all" style="background:#1d4ed8;color:#fff;font-weight:800">🧑‍🎨 Портреты всем игрокам</button>
          <button class="btn red sm" id="btn_por_stop" style="display:none">Остановить</button>
        </div>
      </div>
      <div class="row"><input id="pq" value="${__cliCtx.e(__cliCtx.AP_QUERY)}" placeholder="Поиск по фамилии или зарубежному клубу" style="flex:1;min-width:200px"><select id="pt" style="max-width:270px">${buildFilterClubOpts(__cliCtx.AP_TEAM_FILT)}</select><button class="btn" id="pnew">+ Игрок</button></div><div id="plist" class="wrap" style="margin-top:10px"></div></div>`;

    const openMovePlayerModal = (pl: any, onMoved: any) => {
      const isPool = !pl.teamId && !!pl.abroadClub;
      const m = __cliCtx.modal(`
        <h3>↔ Переместить игрока: ${__cliCtx.e(pl.name)}</h3>
        <div class="small muted" style="margin-bottom:10px">Текущий статус: <b>${pl.isAbroad ? '🌍 ' : ''}${__cliCtx.e(pl.team)}</b></div>
        <label>Куда переместить</label>
        <select id="mv_teamId">${buildPlayerTargetOpts(pl.teamId, isPool)}</select>
        <div id="mv_abroad_wrap" style="display:${isPool ? '' : 'none'};margin-top:8px;padding:10px;background:#eef2ff;border:1px solid #c7d2fe;border-radius:8px">
          <label style="color:#3730a3;font-weight:600">Зарубежный клуб или пул (можно оставить «Европа»)</label>
          <input id="mv_abroadClub" list="f_abroad_dl" value="${__cliCtx.e(pl.abroadClub || 'Европа')}" placeholder="Европа, Монако, Реал Мадрид…">
          <label style="color:#3730a3;font-weight:600">Страна (необязательно)</label>
          <input id="mv_abroadCountry" value="${__cliCtx.e(pl.abroadCountry || '')}" placeholder="Например: Европа, Франция, Испания">
          ${buildAbroadDatalist()}
        </div>
        <label class="small" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:10px"><input type="checkbox" id="mv_reg" checked style="width:auto"> Автоматически включить в заявку нового клуба</label>
        <div class="row sp" style="margin-top:14px">
          <button type="button" class="btn" id="mv_save">↔ Переместить</button>
          <button type="button" class="btn alt" id="mv_cancel">Отмена</button>
        </div>`, (m: any) => {
        const sel = m.querySelector('#mv_teamId');
        const aw = m.querySelector('#mv_abroad_wrap');
        sel.onchange = () => {
          aw.style.display = sel.value === '__europe__' ? '' : 'none';
          if (sel.value === '__europe__' && !m.querySelector('#mv_abroadClub').value.trim()) {
            m.querySelector('#mv_abroadClub').value = 'Европа';
          }
        };
        m.querySelector('#mv_cancel').onclick = () => m.remove();
        m.querySelector('#mv_save').onclick = async () => {
          const target = sel.value || '__free__';
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/player/move', {
            playerId: pl.id,
            targetTeamId: target,
            abroadClub: target === '__europe__' ? (m.querySelector('#mv_abroadClub').value.trim() || 'Европа') : '',
            abroadCountry: target === '__europe__' ? m.querySelector('#mv_abroadCountry').value.trim() : '',
            register: !!m.querySelector('#mv_reg')?.checked
          }), (res: any) => res.message || 'Игрок перемещён');
          if (r) { m.remove(); if (typeof onMoved === 'function') onMoved(); }
        };
      });
    };

    const load = async () => {
      if (__cliCtx.AT !== 'players' || !isAlive()) return;
      __cliCtx.AP_QUERY = __cliCtx.$('#pq')?.value || '';
      __cliCtx.AP_TEAM_FILT = __cliCtx.$('#pt')?.value || '';
      const l = await __cliCtx.api(`/admin/players?q=${encodeURIComponent(__cliCtx.AP_QUERY)}&teamId=${encodeURIComponent(__cliCtx.AP_TEAM_FILT)}`);
      if (__cliCtx.AT !== 'players' || !isAlive() || !__cliCtx.$('#plist')) return;
      __cliCtx.$('#plist').innerHTML = `<table><thead><tr><th>№</th><th class="l">Имя</th><th>Поз.</th><th>Возр.</th><th class="l">Гражданство / Легионер</th><th class="l">Клуб</th><th class="l">Статус / Дисциплина</th><th class="l">Карточка</th><th></th></tr></thead><tbody>${l.map((p: any) => {
        const leg = __cliCtx.resolveLegionBadge(p);
        const legBadge = `<span class="tag" style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;${leg.tagClass === 'legion' ? 'background:#fee2e2;color:#991b1b;border-color:#fca5a5' : (leg.tagClass === 'eaeu' ? 'background:#f0fdf4;color:#166534;border-color:#bbf7d0' : 'background:#eff6ff;color:#1e40af;border-color:#bfdbfe')}" title="${__cliCtx.e(leg.details || '')}">${__cliCtx.e(leg.label)}</span>`;
        const gd = __cliCtx.getGameDate();
        const isExp = !!(p.loanUntil && gd && p.loanUntil < gd);
        const hasLn = !!(p.loanFrom || p.loanUntil || (p.loanTerm && /аренд/i.test(p.loanTerm)));
        return `<tr>
          <td><b style="color:#1e3a8a">${p.number || p.num || '—'}</b></td>
          <td class="l"><a href="javascript:void(0)" data-player-stats="${__cliCtx.e(p.id)}" style="color:inherit;font-weight:700">${__cliCtx.e(p.name)}</a>${hasLn ? `<div class="small" style="color:${isExp ? '#b91c1c' : '#0369a1'};font-weight:600">🔄 В аренде${p.loanFrom ? ` из ${__cliCtx.e(p.loanFrom)}` : ''}${p.loanUntil ? ` до ${__cliCtx.e(__cliCtx.fmtRuDate(p.loanUntil))}${isExp ? ' (истекла)' : ''}` : ''}</div>${__cliCtx.formatClientLoanStatsHtml(p)}` : ''}</td>
          <td>${__cliCtx.clientPosBadgeHtml(p)}</td>
          <td>${__cliCtx.age(p.born)}${__cliCtx.isBday(p.born) ? ' 🎂' : ''}</td>
          <td class="l" style="white-space:nowrap">${legBadge}</td>
          <td class="l"><div class="t-cell">${p.teamLogo ? `<img class="t-logo" src="${p.teamLogo}" alt=""/>` : ''}<span>${p.isAbroad && !p.teamLogo ? '🌍 ' : ''}${__cliCtx.e(p.team)}</span>${p.teamComp === 'europe' ? ' <span class="tag sm" style="background:#eef2ff;color:#3730a3;border-color:#c7d2fe">Европа</span>' : ''}</div></td>
          <td class="l">${(() => {
            const parts: any = [];
            if (p.banText) parts.push(`<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5">${__cliCtx.e(p.banText)}</span>`);
            if (p.out && p.outText) parts.push(`<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fcd34d">${__cliCtx.e(p.outText)}</span>`);
            if (p.yellowText) parts.push(`<div class="muted small" style="margin-top:2px">🟨 ${__cliCtx.e(p.yellowText)}</div>`);
            return parts.length ? parts.join(' ') : '<span class="muted small">готов</span>';
          })()}</td>
          <td class="l">${p.portraitNotFound ? '<span class="tag" style="background:#fef2f2;color:#991b1b;border-color:#fca5a5" title="Игрок не найден в достоверных данных — заполните карточку вручную">не найден в ИИ</span>' : (p.verified ? '<span class="tag">нейросеть</span>' : '<span class="tag bg">вручную / пусто</span>')}</td>
          <td style="white-space:nowrap">${(p.familyTargets || []).map((ft: any) => `<button type="button" class="btn alt sm" data-admin-fam-move="${p.id}" data-from="${__cliCtx.e(p.teamId)}" data-to="${__cliCtx.e(ft.id)}" style="border-color:#86efac;color:#14532d;background:#f0fdf4" title="Быстрый перевод в «${__cliCtx.e(ft.name)}»">${ft.isMain ? '↑ В основу' : `→ ${__cliCtx.e(ft.name)}`}</button>`).join(' ')} <button class="btn alt sm" data-pm="${p.id}" style="border-color:#a5b4fc;color:#3730a3;background:#eef2ff" title="Переместить в другой клуб, Европу или свободные агенты">↔ Переместить</button> <button class="btn alt sm" data-pl-loan="${p.id}" title="Настроить или изменить срок аренды">${hasLn ? '✏️ Срок' : '🔄 Аренда'}</button> <button class="btn sm" data-pp="${p.id}" title="Сделать портрет (ИИ)">🧑‍🎨 Портрет</button> <button class="btn alt sm" data-pe="${p.id}">Править</button></td>
        </tr>`;
      }).join('') || '<tr><td colspan="9" class="empty">В базе данных нет игроков. Вы можете добавить игрока кнопкой «+ Игрок»</td></tr>'}</tbody></table>`;
      __cliCtx.$('#plist').querySelectorAll('[data-pe]').forEach((b: any) => b.onclick = () => pform(l.find((p: any) => p.id === b.dataset.pe)));
      __cliCtx.$('#plist').querySelectorAll('[data-pm]').forEach((b: any) => b.onclick = () => {
        const pl = l.find((p: any) => p.id === b.dataset.pm);
        if (pl) openMovePlayerModal(pl, load);
      });
      __cliCtx.$('#plist').querySelectorAll('[data-admin-fam-move]').forEach((b: any) => b.onclick = async () => {
        b.disabled = true;
        const r = await __cliCtx.act(() => __cliCtx.api('/club/family/transfer', { teamId: b.dataset.from, playerId: b.dataset.adminFamMove, toTeamId: b.dataset.to, register: true }), (res: any) => res.message || 'Игрок переведён');
        if (r) load();
        else b.disabled = false;
      });
      __cliCtx.$('#plist').querySelectorAll('[data-pl-loan]').forEach((b: any) => b.onclick = () => {
        const pl = l.find((p: any) => p.id === b.dataset.plLoan);
        if (pl) __cliCtx.openAdminLoanModal(pl, load);
      });
      __cliCtx.$('#plist').querySelectorAll('[data-pp]').forEach((b: any) => b.onclick = async () => {
        const old = b.textContent;
        b.disabled = true; b.textContent = 'Работаю…';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/player/portrait', { playerId: b.dataset.pp }), 'Портрет готов');
        b.disabled = false; b.textContent = old;
        if (r) load();
      });
    };

    // портреты многим сразу: фоновая задача с прогрессом
    let porTimer: any = null;
    const porShow = (s: any) => {
      const el = __cliCtx.$('#por_status'); if (!el || !isAlive()) return clearInterval(porTimer);
      if (__cliCtx.$('#btn_por_stop')) __cliCtx.$('#btn_por_stop').style.display = s.running ? '' : 'none';
      if (__cliCtx.$('#btn_por_club')) __cliCtx.$('#btn_por_club').disabled = !!s.running;
      if (__cliCtx.$('#btn_por_all')) __cliCtx.$('#btn_por_all').disabled = !!s.running;
      if (s.running) el.textContent = `⏳ ${s.scope}: обработано ${s.done} из ${s.total} (обновлено ${s.updated}, не найдено ${s.notFound}, ошибок ${s.failed})`;
      else if (s.total) el.textContent = `✅ ${s.scope}: готово ${s.done} из ${s.total} — обновлено ${s.updated}, не найдено ${s.notFound}, ошибок ${s.failed}${s.error ? '. ' + s.error : ''}`;
      else el.textContent = '';
    };
    const porPoll = async () => {
      if (__cliCtx.AT !== 'players' || !isAlive()) return clearInterval(porTimer);
      let s: any; try { s = await __cliCtx.api('/admin/players/portraits-status'); } catch (x: any) { return clearInterval(porTimer); }
      if (__cliCtx.AT !== 'players' || !isAlive()) return clearInterval(porTimer);
      porShow(s);
      if (!s.running) { clearInterval(porTimer); porTimer = null; load(); }
    };
    const porStart = async (teamId: any) => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/players/portraits-all', { teamId, onlyEmpty: !!__cliCtx.$('#por_empty')?.checked }), (r: any) => `Запущено: ${r.total} игроков (${r.scope})`);
      if (r && isAlive()) { clearInterval(porTimer); porTimer = setInterval(porPoll, 2500); porPoll(); }
    };
    const btnPorAll = __cliCtx.$('#btn_por_all');
    if (btnPorAll) btnPorAll.onclick = () => {
      if (confirm('Сделать портреты ВСЕМ игрокам базы? Это много запросов к нейросети и может занять много времени (идёт в фоне, можно остановить).')) porStart('');
    };
    const btnPorClub = __cliCtx.$('#btn_por_club');
    if (btnPorClub) btnPorClub.onclick = () => {
      const tid = __cliCtx.$('#pt')?.value;
      if (!tid || tid.startsWith('__')) return __cliCtx.toast('Выберите конкретный клуб из списка команд', true);
      porStart(tid);
    };
    const btnPorStop = __cliCtx.$('#btn_por_stop');
    if (btnPorStop) btnPorStop.onclick = async () => { await __cliCtx.api('/admin/players/portraits-stop', {}); __cliCtx.toast('Останавливаю после текущей пачки…'); };
    porPoll(); // если задача уже идёт — подхватить прогресс

    const btnClearAllPl = __cliCtx.$('#btn_clear_all_players');
    if (btnClearAllPl) btnClearAllPl.onclick = async () => {
      if (!confirm('Вы уверены, что хотите удалить ВСЕХ игроков из базы данных? Это действие очистит списки игроков во всех клубах.')) return;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/players/clear-all', {}), 'Все игроки удалены из базы данных');
      if (r) load();
    };

    const pform = (p: any) => {
      const f = (k: any, l: any, ta?: any) => `<label>${l}</label>${ta ? `<textarea id="f_${k}" style="min-height:60px">${__cliCtx.e(p?.[k] || '')}</textarea>` : `<input id="f_${k}" value="${__cliCtx.e(p?.[k] || '')}">`}`;
      const banCompOpts = (__cliCtx.S.st?.comps || []).filter((c: any) => c.id !== 'friendly_match' && c.type !== 'abroad' && c.type !== 'national');
      const pTeamObj = T.find((t: any) => t.id === p?.teamId);
      const banByCompMap = (p?.banByComp && typeof p.banByComp === 'object') ? p.banByComp : {};
      const activeBanComps = Object.keys(banByCompMap).filter((k: any) => (banByCompMap[k]?.left || 0) > 0);
      const initBanComp = (p?.banLeft > 0)
        ? 'all'
        : (activeBanComps[0] || (pTeamObj?.comp === 'playoff_rpl_fnl' ? 'playoff' : pTeamObj?.comp) || 'rpl');
      const initBanEntry = initBanComp === 'all'
        ? { left: p?.banLeft || 0, reason: p?.banReason || '', label: p?.banLabel || '' }
        : (banByCompMap[initBanComp] || { left: 0, reason: '', label: '' });
      const hasAnyBan = !!(p?.banLeft > 0 || p?.banUntil || activeBanComps.length > 0);
      const defTid = p ? (p.teamId || '') : (__cliCtx.AP_TEAM_FILT === '__free__' ? '' : (__cliCtx.AP_TEAM_FILT === '__abroad_pool__' || __cliCtx.AP_TEAM_FILT === '__europe__' ? '__europe__' : __cliCtx.AP_TEAM_FILT));
      const defIsAbroadPool = p ? (!p.teamId && !!p.abroadClub) : (defTid === '__europe__');
      __cliCtx.modal(`<h3>${p ? __cliCtx.e(p.name) : 'Новый игрок'}</h3>
        <div class="row">
          <div style="flex:2">${f('name', 'Имя')}</div>
          <div style="flex:1"><label>Игровой номер (№)</label><input type="number" id="f_number" value="${__cliCtx.e(p?.number ?? p?.num ?? '')}" placeholder="№" min="1" max="99"></div>
        </div>
        <div class="row">
          <div style="flex:1">
            <label>Основная позиция</label>
            <select id="f_pos">${(__cliCtx.CLIENT_POSES.includes(__cliCtx.clientNormPos(p?.pos || 'ЦП')) ? __cliCtx.CLIENT_POSES : [__cliCtx.clientNormPos(p?.pos || 'ЦП'), ...__cliCtx.CLIENT_POSES]).map((pos: any) => `<option value="${pos}" ${__cliCtx.clientNormPos(p?.pos || 'ЦП') === pos ? 'selected' : ''}>${pos}</option>`).join('')}</select>
          </div>
          <div style="flex:1">${f('born', 'Дата рождения (ГГГГ или ГГГГ-ММ-ДД)')}</div>
        </div>
        <div>
          <label>Дополнительные позиции (до 2, всего до 3 с основной)</label>
          <div id="f_alt_pos_wrap" style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px"></div>
        </div>
        <div class="row">
          <div style="flex:1">${f('nation', 'Гражданство/Страна (Россия, Белоруссия, Армения, Казахстан, Бразилия и т.д.)')}</div>
          <div style="flex:1">
            <label>Клуб / Европа</label>
            <select id="f_teamId">${buildPlayerTargetOpts(defTid === '__europe__' ? '' : defTid, defIsAbroadPool)}</select>
          </div>
        </div>
        <div id="f_abroad_wrap" style="display:${defIsAbroadPool ? '' : 'none'};background:#eef2ff;border:1px solid #c7d2fe;margin:8px 0;padding:10px;border-radius:8px">
          <div class="row" style="gap:10px;flex-wrap:wrap">
            <div style="flex:1.4;min-width:180px">
              <label style="color:#3730a3;font-weight:600">Зарубежный клуб или пул</label>
              <input id="f_abroadClub" list="f_abroad_dl" value="${__cliCtx.e(p?.abroadClub || 'Европа')}" placeholder="Европа или название зарубежного клуба">
              ${buildAbroadDatalist()}
            </div>
            <div style="flex:1;min-width:140px">
              <label style="color:#3730a3;font-weight:600">Страна (необязательно)</label>
              <input id="f_abroadCountry" value="${__cliCtx.e(p?.abroadCountry || '')}" placeholder="Европа, Испания, Англия…">
            </div>
          </div>
          <div class="small" style="color:#4338ca;margin-top:4px">Оставьте «Европа» — игрок будет числиться в европейском пуле, откуда его можно перенести в любой созданный клуб.</div>
        </div>
        <div class="panel" style="background:var(--soft);margin:8px 0;padding:10px">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600">
            <input type="checkbox" id="f_playedForOtherNationalTeam" ${p?.playedForOtherNationalTeam ? 'checked' : ''} style="width:auto">
            <span>Заигран за другую национальную сборную</span>
          </label>
          <div class="small muted" style="margin-top:4px">
            ⚠️ <b>Регламент РПЛ:</b> российский паспорт не спасает — если игрок сыграл за другую национальную сборную, он остаётся легионером.
          </div>
          <div style="margin-top:8px">
            <label>Название другой сборной (если заигран):</label>
            <input id="f_otherNationalTeam" value="${__cliCtx.e(p?.otherNationalTeam || '')}" placeholder="Например: Армения, Грузия, Сербия, Казахстан">
          </div>
        </div>
        
        <!-- Секция Дисквалификации -->
        <div class="panel" style="background:#fef2f2;border:1px solid #fecaca;margin:10px 0;padding:12px">
          <div class="row sp" style="margin-bottom:8px;flex-wrap:wrap;gap:6px">
            <h4 style="margin:0;color:#991b1b;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <span>🔴 Дисквалификация игрока</span>
              ${hasAnyBan ? `<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#f87171">${__cliCtx.e(p?.banText || 'Активна')}</span>` : '<span class="tag" style="background:#fff;color:#6b7280">Нет</span>'}
            </h4>
            <button type="button" class="btn sm" id="quick_clear_ban" style="background:#fff;color:#991b1b;border:1px solid #fca5a5">Снять всю дисквалификацию</button>
          </div>
          ${p?.yellowText ? `<div class="small" style="margin-bottom:8px;color:#92400e">🟨 <b>Жёлтые карточки (по турнирам):</b> ${__cliCtx.e(p.yellowText)}</div>` : ''}
          <div style="margin-bottom:8px">
            <label style="color:#991b1b;font-weight:600">Турнир дисквалификации</label>
            <select id="f_banComp">
              <option value="all" ${initBanComp === 'all' ? 'selected' : ''}>Все турниры (глобально)</option>
              ${banCompOpts.map((c: any) => {
                const cnt = banByCompMap[c.id]?.left || 0;
                return `<option value="${__cliCtx.e(c.id)}" ${initBanComp === c.id ? 'selected' : ''}>${__cliCtx.e(c.name)}${cnt > 0 ? ` (${cnt} м.)` : ''}</option>`;
              }).join('')}
            </select>
          </div>
          <div class="row" style="gap:10px">
            <div style="flex:1;min-width:140px">
              <label style="color:#991b1b;font-weight:600">Матчей дисквалификации</label>
              <input type="number" id="f_banLeft" min="0" max="25" value="${initBanEntry.left || 0}">
            </div>
            <div style="flex:1;min-width:160px">
              <label style="color:#991b1b;font-weight:600">Дисквалификация до даты (все турниры)</label>
              <input type="date" id="f_banUntil" value="${p?.banUntil || ''}">
            </div>
          </div>
          <div class="row" style="gap:10px;margin-top:6px">
            <div style="flex:1;min-width:160px">
              <label style="color:#991b1b;font-weight:600">Причина (красная, перебор ЖК, решение КДК)</label>
              <input id="f_banReason" value="${__cliCtx.e(initBanEntry.reason || '')}" placeholder="например: Прямая красная карточка / решение КДК">
            </div>
            <div style="flex:1;min-width:160px">
              <label style="color:#991b1b;font-weight:600">Метка срока</label>
              <input id="f_banLabel" value="${__cliCtx.e(initBanEntry.label || '')}" placeholder="например: 3 матча, до конца сезона, 2 месяца">
            </div>
          </div>
          <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
            <span class="small muted" style="align-self:center;font-weight:600">Быстро задать:</span>
            <button type="button" class="btn sm alt" id="btn_ban_1">+1 матч</button>
            <button type="button" class="btn sm alt" id="btn_ban_2">+2 матча</button>
            <button type="button" class="btn sm alt" id="btn_ban_3">+3 матча (КДК)</button>
            <button type="button" class="btn sm alt" id="btn_ban_5">+5 матчей</button>
            <button type="button" class="btn sm alt" id="btn_ban_1m">1 месяц</button>
          </div>
        </div>

        <!-- Секция Травмы -->
        <div class="panel" style="background:#fffbeb;border:1px solid #fde68a;margin:10px 0;padding:12px">
          <div class="row sp" style="margin-bottom:8px">
            <h4 style="margin:0;color:#92400e;display:flex;align-items:center;gap:6px">
              <span>🏥 Травма / Лазарет</span>
              ${p?.out && p.out.until ? '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#f59e0b">Травмирован</span>' : '<span class="tag" style="background:#fff;color:#6b7280">Здоров</span>'}
            </h4>
            <button type="button" class="btn sm" id="quick_clear_inj" style="background:#fff;color:#92400e;border:1px solid #fcd34d">Здоров (снять травму)</button>
          </div>
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;margin-bottom:8px">
            <input type="checkbox" id="f_hasInjury" ${p?.out && p.out.until ? 'checked' : ''} style="width:auto">
            <span>Игрок находится в лазарете (травмирован)</span>
          </label>
          <div class="row" style="gap:10px">
            <div style="flex:1;min-width:160px">
              <label style="color:#92400e;font-weight:600">Дата окончания травмы</label>
              <input type="date" id="f_outUntil" value="${p?.out?.until || ''}">
            </div>
            <div style="flex:1;min-width:120px">
              <label style="color:#92400e;font-weight:600">Срок травмы (дней)</label>
              <input type="number" id="f_outDays" min="1" max="365" value="${p?.out?.days || ''}" placeholder="дней">
            </div>
          </div>
          <div style="margin-top:6px">
            <label style="color:#92400e;font-weight:600">Характер травмы / диагноз</label>
            <input id="f_outReason" value="${__cliCtx.e(p?.out?.reason || p?.out?.label || '')}" placeholder="например: Разрыв крестообразных связок, растяжение мышцы, сотрясение">
          </div>
          <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
            <span class="small muted" style="align-self:center;font-weight:600">Быстро задать:</span>
            <button type="button" class="btn sm alt" id="btn_inj_7">7 дней</button>
            <button type="button" class="btn sm alt" id="btn_inj_14">14 дней (2 нед)</button>
            <button type="button" class="btn sm alt" id="btn_inj_30">1 месяц</button>
            <button type="button" class="btn sm alt" id="btn_inj_60">2 месяца</button>
            <button type="button" class="btn sm alt" id="btn_inj_90">3 месяца (кресты)</button>
            <button type="button" class="btn sm alt" id="btn_inj_180">6 месяцев</button>
          </div>
        </div>

        <!-- Секция Аренды -->
        <div class="panel" style="background:#f0f9ff;border:1px solid #bae6fd;margin:10px 0;padding:12px">
          <div class="row sp" style="margin-bottom:8px;flex-wrap:wrap;gap:6px">
            <h4 style="margin:0;color:#0369a1;display:flex;align-items:center;gap:6px">
              <span>🔄 Аренда игрока</span>
              ${(p?.loanFrom || p?.loanUntil) ? `<span class="tag" style="background:#e0f2fe;color:#0369a1;border-color:#7dd3fc">В аренде${p?.loanUntil ? ' до ' + __cliCtx.e(__cliCtx.fmtRuDate(p.loanUntil)) : ''}</span>` : '<span class="tag" style="background:#fff;color:#6b7280">На контракте</span>'}
            </h4>
            <button type="button" class="btn sm" id="quick_clear_loan" style="background:#fff;color:#0369a1;border:1px solid #7dd3fc">Снять аренду</button>
          </div>
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;margin-bottom:8px">
            <input type="checkbox" id="f_isLoan" ${(p?.loanFrom || p?.loanUntil) ? 'checked' : ''} style="width:auto">
            <span>Игрок находится в аренде в этом клубе</span>
          </label>
          <div class="row" style="gap:10px">
            <div style="flex:1.4;min-width:160px">
              <label style="color:#0369a1;font-weight:600">В аренде из клуба</label>
              <input id="f_loanFrom" value="${__cliCtx.e(p?.loanFrom || '')}" placeholder="Например: Зенит или Реал Мадрид">
            </div>
            <div style="flex:1;min-width:155px">
              <label style="color:#0369a1;font-weight:600">Аренда до даты</label>
              <input type="date" id="f_loanUntil" value="${__cliCtx.e(p?.loanUntil || '')}">
            </div>
          </div>
          <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap;align-items:center">
            <span class="small muted" style="font-weight:600">🎮 Игровое время (${__cliCtx.e(__cliCtx.fmtRuDate(__cliCtx.getGameDate()))}):</span>
            <button type="button" class="btn sm alt" id="btn_loan_05">0.5 года (${__cliCtx.fmtRuDate(__cliCtx.defaultLoanUntil('loan_0.5'))})</button>
            <button type="button" class="btn sm alt" id="btn_loan_1">1 год / сезон (${__cliCtx.fmtRuDate(__cliCtx.defaultLoanUntil('loan_1'))})</button>
            <button type="button" class="btn sm alt" id="btn_loan_15">1.5 года (${__cliCtx.fmtRuDate(__cliCtx.defaultLoanUntil('loan_1.5'))})</button>
            <button type="button" class="btn sm alt" id="btn_loan_2">2 года (${__cliCtx.fmtRuDate(__cliCtx.defaultLoanUntil('loan_2'))})</button>
          </div>
          <div style="margin-top:6px">
            <label style="color:#0369a1;font-weight:600">Условия аренды</label>
            <input id="f_loanTerm" value="${__cliCtx.e(p?.loanTerm || '')}" placeholder="Например: Аренда с правом выкупа">
          </div>
        </div>

        ${f('style', 'Стиль игры', 1)}
        <label>Достижения (по одному в строке)</label>
        <textarea id="f_ach" style="min-height:60px">${__cliCtx.e((p?.achievements || []).join('\n'))}</textarea>
        ${f('stats2y', 'Статистика за 2 сезона', 1)}
        ${f('form', 'Текущая форма', 1)}
        ${f('character', 'Характер', 1)}
        ${f('news', 'Новости', 1)}
        <div class="row" style="margin-top:14px">
          <button class="btn" id="psv">Сохранить</button>
          ${p ? '<button class="btn alt" id="pgen">🧑‍🎨 Сделать портрет (ИИ)</button><button class="btn red" id="pdl">Удалить</button>' : ''}
        </div>`, (m: any) => {
        const g = (k: any) => m.querySelector('#f_' + k).value;
        const fTeamSel = m.querySelector('#f_teamId');
        const fAbroadWrap = m.querySelector('#f_abroad_wrap');
        if (fTeamSel && fAbroadWrap) {
          fTeamSel.addEventListener('change', () => {
            fAbroadWrap.style.display = fTeamSel.value === '__europe__' ? '' : 'none';
            if (fTeamSel.value === '__europe__' && !m.querySelector('#f_abroadClub').value.trim()) {
              m.querySelector('#f_abroadClub').value = 'Европа';
            }
          });
        }
        let selectedAltPos = new Set(__cliCtx.clientPlayerPositions(p).slice(1));
        const renderAltPosChips = () => {
          const wrap = m.querySelector('#f_alt_pos_wrap');
          const prim = m.querySelector('#f_pos')?.value || 'ЦП';
          if (!wrap) return;
          selectedAltPos.delete(prim);
          wrap.innerHTML = __cliCtx.CLIENT_POSES.filter((pos: any) => pos !== prim).map((pos: any) => {
            const on = selectedAltPos.has(pos);
            return `<button type="button" class="btn sm ${on ? '' : 'alt'}" data-adm-alt="${pos}" style="${on ? '' : 'opacity:.8'}">${on ? '✓ ' : ''}${pos}</button>`;
          }).join('');
          wrap.querySelectorAll('[data-adm-alt]').forEach((b: any) => {
            b.onclick = () => {
              const pos = b.dataset.admAlt;
              if (selectedAltPos.has(pos)) selectedAltPos.delete(pos);
              else {
                if (selectedAltPos.size >= 2) return __cliCtx.toast('Можно выбрать до 2 дополнительных позиций (всего 3)', true);
                selectedAltPos.add(pos);
              }
              renderAltPosChips();
            };
          });
        };
        renderAltPosChips();
        m.querySelector('#f_pos')?.addEventListener('change', renderAltPosChips);
        if (p) m.querySelector('#pgen').onclick = async (ev: any) => {
          ev.target.disabled = true; ev.target.textContent = 'Работаю…';
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/player/portrait', { playerId: p.id }), 'Портрет готов и сохранён');
          ev.target.disabled = false; ev.target.textContent = '🧑‍🎨 Сделать портрет (ИИ)';
          if (r && r.player) {
            for (const k of ['style', 'stats2y', 'form', 'character', 'news']) { const el = m.querySelector('#f_' + k); if (el) el.value = r.player[k] || ''; }
            if (r.player.pos && m.querySelector('#f_pos')) m.querySelector('#f_pos').value = __cliCtx.clientNormPos(r.player.pos);
            selectedAltPos = new Set(__cliCtx.clientPlayerPositions(r.player).slice(1));
            renderAltPosChips();
            m.querySelector('#f_ach').value = (r.player.achievements || []).join('\n');
            Object.assign(p, r.player);
            load();
          }
        };

        const addDaysToToday = (days: any) => {
          const d = new Date();
          d.setDate(d.getDate() + days);
          return d.toISOString().split('T')[0];
        };
        let clearAllBansFlag = false;
        m.querySelector('#f_banComp')?.addEventListener('change', (ev: any) => {
          clearAllBansFlag = false;
          const v = ev.target.value;
          const entry = v === 'all'
            ? { left: p?.banLeft || 0, reason: p?.banReason || '', label: p?.banLabel || '' }
            : (banByCompMap[v] || { left: 0, reason: '', label: '' });
          m.querySelector('#f_banLeft').value = entry.left || 0;
          m.querySelector('#f_banReason').value = entry.reason || '';
          m.querySelector('#f_banLabel').value = entry.label || '';
        });
        m.querySelector('#f_banLeft')?.addEventListener('input', () => { clearAllBansFlag = false; });
        m.querySelector('#f_banUntil')?.addEventListener('input', () => { clearAllBansFlag = false; });
        m.querySelector('#quick_clear_ban')?.addEventListener('click', () => {
          clearAllBansFlag = true;
          m.querySelector('#f_banLeft').value = 0;
          m.querySelector('#f_banUntil').value = '';
          m.querySelector('#f_banReason').value = '';
          m.querySelector('#f_banLabel').value = '';
        });
        m.querySelector('#btn_ban_1')?.addEventListener('click', () => { clearAllBansFlag = false; m.querySelector('#f_banLeft').value = 1; m.querySelector('#f_banReason').value = 'Вторая жёлтая карточка'; m.querySelector('#f_banLabel').value = '1 матч'; });
        m.querySelector('#btn_ban_2')?.addEventListener('click', () => { clearAllBansFlag = false; m.querySelector('#f_banLeft').value = 2; m.querySelector('#f_banReason').value = 'Прямая красная карточка'; m.querySelector('#f_banLabel').value = '2 матча'; });
        m.querySelector('#btn_ban_3')?.addEventListener('click', () => { clearAllBansFlag = false; m.querySelector('#f_banLeft').value = 3; m.querySelector('#f_banReason').value = 'Решение КДК РФС'; m.querySelector('#f_banLabel').value = '3 матча'; });
        m.querySelector('#btn_ban_5')?.addEventListener('click', () => { clearAllBansFlag = false; m.querySelector('#f_banLeft').value = 5; m.querySelector('#f_banReason').value = 'Решение КДК РФС (грубое нарушение)'; m.querySelector('#f_banLabel').value = '5 матчей'; });
        m.querySelector('#btn_ban_1m')?.addEventListener('click', () => { clearAllBansFlag = false; m.querySelector('#f_banUntil').value = addDaysToToday(30); m.querySelector('#f_banLabel').value = '1 месяц'; m.querySelector('#f_banReason').value = 'Дисквалификация на 1 месяц'; });

        const setInj = (days: any, label: any) => {
          const chk = m.querySelector('#f_hasInjury');
          if (chk) chk.checked = true;
          m.querySelector('#f_outDays').value = days;
          m.querySelector('#f_outUntil').value = addDaysToToday(days);
          if (!m.querySelector('#f_outReason').value || m.querySelector('#f_outReason').value.includes('травма')) {
            m.querySelector('#f_outReason').value = label;
          }
        };
        m.querySelector('#quick_clear_inj')?.addEventListener('click', () => {
          const chk = m.querySelector('#f_hasInjury');
          if (chk) chk.checked = false;
          m.querySelector('#f_outDays').value = '';
          m.querySelector('#f_outUntil').value = '';
          m.querySelector('#f_outReason').value = '';
        });
        m.querySelector('#btn_inj_7')?.addEventListener('click', () => setInj(7, 'Ушиб / легкое растяжение (7 дней)'));
        m.querySelector('#btn_inj_14')?.addEventListener('click', () => setInj(14, 'Растяжение мышцы (2 недели)'));
        m.querySelector('#btn_inj_30')?.addEventListener('click', () => setInj(30, 'Мышечный надрыв (1 месяц)'));
        m.querySelector('#btn_inj_60')?.addEventListener('click', () => setInj(60, 'Трещина / перелом (2 месяца)'));
        m.querySelector('#btn_inj_90')?.addEventListener('click', () => setInj(90, 'Разрыв крестообразных связок (3 месяца)'));
        m.querySelector('#btn_inj_180')?.addEventListener('click', () => setInj(180, 'Тяжелая травма колена (6 месяцев)'));

        m.querySelector('#quick_clear_loan')?.addEventListener('click', () => {
          const chk = m.querySelector('#f_isLoan');
          if (chk) chk.checked = false;
          m.querySelector('#f_loanFrom').value = '';
          m.querySelector('#f_loanUntil').value = '';
          m.querySelector('#f_loanTerm').value = '';
        });
        const setLoanPreset = (tp: any) => {
          const chk = m.querySelector('#f_isLoan');
          if (chk) chk.checked = true;
          m.querySelector('#f_loanUntil').value = __cliCtx.defaultLoanUntil(tp);
        };
        m.querySelector('#btn_loan_05')?.addEventListener('click', () => setLoanPreset('loan_0.5'));
        m.querySelector('#btn_loan_1')?.addEventListener('click', () => setLoanPreset('loan_1'));
        m.querySelector('#btn_loan_15')?.addEventListener('click', () => setLoanPreset('loan_1.5'));
        m.querySelector('#btn_loan_2')?.addEventListener('click', () => setLoanPreset('loan_2'));

        m.querySelector('#psv').onclick = async () => {
          const banCompVal = m.querySelector('#f_banComp')?.value || 'all';
          const banLeftVal = parseInt(m.querySelector('#f_banLeft')?.value || '0', 10) || 0;
          const banUntilVal = m.querySelector('#f_banUntil')?.value?.trim() || null;
          const banReasonVal = m.querySelector('#f_banReason')?.value?.trim() || '';
          const banLabelVal = m.querySelector('#f_banLabel')?.value?.trim() || '';

          const hasInjury = m.querySelector('#f_hasInjury')?.checked;
          const outUntilVal = m.querySelector('#f_outUntil')?.value?.trim();
          const outDaysVal = parseInt(m.querySelector('#f_outDays')?.value || '0', 10) || 0;
          const outReasonVal = m.querySelector('#f_outReason')?.value?.trim() || '';

          let outPayload: any = null;
          if (hasInjury && outUntilVal) {
            outPayload = {
              until: outUntilVal,
              days: outDaysVal || 14,
              label: outReasonVal || 'Травма',
              reason: outReasonVal || 'Травма'
            };
          }

          const isLoanVal = !!m.querySelector('#f_isLoan')?.checked;
          const loanFromVal = m.querySelector('#f_loanFrom')?.value?.trim() || '';
          const loanUntilVal = m.querySelector('#f_loanUntil')?.value?.trim() || '';
          const loanTermVal = m.querySelector('#f_loanTerm')?.value?.trim() || '';
          const selectedTeamVal = g('teamId');

          const r = await __cliCtx.act(() => __cliCtx.api('/admin/player', {
            banComp: banCompVal,
            banLeft: banLeftVal,
            banUntil: banUntilVal,
            banReason: banReasonVal,
            banLabel: banLabelVal,
            clearBan: clearAllBansFlag || (banLeftVal === 0 && !banUntilVal),
            clearAllBans: clearAllBansFlag,
            out: outPayload,
            clearInjury: !outPayload,
            isLoan: isLoanVal || !!(loanFromVal || loanUntilVal),
            clearLoan: !isLoanVal && !loanFromVal && !loanUntilVal,
            loanFrom: loanFromVal,
            loanUntil: loanUntilVal || null,
            loanTerm: loanTermVal,
            id: p?.id,
            name: g('name'),
            number: m.querySelector('#f_number')?.value || null,
            num: m.querySelector('#f_number')?.value || null,
            pos: g('pos'),
            altPositions: [...selectedAltPos],
            born: g('born'),
            nation: g('nation') || 'Россия',
            playedForOtherNationalTeam: m.querySelector('#f_playedForOtherNationalTeam')?.checked,
            otherNationalTeam: g('otherNationalTeam'),
            teamId: selectedTeamVal,
            abroadClub: selectedTeamVal === '__europe__' ? (m.querySelector('#f_abroadClub')?.value?.trim() || 'Европа') : '',
            abroadCountry: selectedTeamVal === '__europe__' ? (m.querySelector('#f_abroadCountry')?.value?.trim() || '') : '',
            style: g('style'),
            achievements: g('ach'),
            stats2y: g('stats2y'),
            form: g('form'),
            character: g('character'),
            news: g('news')
          }), 'Сохранено');
          if (r) { m.remove(); load(); }
        };
        if (p) m.querySelector('#pdl').onclick = async () => {
          if (confirm('Удалить игрока?')) {
            await __cliCtx.act(() => __cliCtx.api('/admin/player', { id: p.id, delete: 1 }), 'Удалён');
            m.remove(); load();
          }
        };
      });
    };

    let t: any;
    __cliCtx.$('#pq') && (__cliCtx.$('#pq').oninput = () => { clearTimeout(t); t = setTimeout(load, 250); });
    __cliCtx.$('#pt') && (__cliCtx.$('#pt').onchange = load);
    __cliCtx.$('#pnew') && (__cliCtx.$('#pnew').onclick = () => pform(null));
    load();
  }
  else if (__cliCtx.AT === 'internal') {
    const it = await __cliCtx.api('/admin/internal-tournament');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const logo = (u: any) => u ? `<img class="t-logo" src="${u}"/>` : '';
    ab.innerHTML = `<div class="panel"><h3>Внутренний турнир внутри РПЛ · ${__cliCtx.e(it.season)}</h3>
      <p class="muted small">Негласный турнир: в таблицы идут только очные матчи РПЛ между клубами одной группы. Отдельные матчи играть не нужно — результаты берутся из обычного календаря РПЛ. Очки: победа 3, ничья 1.</p></div>` +
      it.groups.map((g: any) => `<div class="panel"><h3>Группа «${__cliCtx.e(g.name)}» <span class="muted small">· сыграно ${g.played} из ${g.total}</span></h3>
        ${g.missing.length ? `<div class="warn" style="margin-bottom:8px">Нет в базе РПЛ: ${g.missing.map(__cliCtx.e).join(', ')}</div>` : ''}
        <div class="wrap"><table class="idx-table"><thead><tr><th>#</th><th class="l">Клуб</th><th>И</th><th>В</th><th>Н</th><th>П</th><th>Мячи</th><th>Р</th><th>О</th><th>Форма</th></tr></thead><tbody>
        ${g.rows.map((r: any) => `<tr><td>${r.pos}</td><td class="l"><div class="t-cell">${logo(r.logo)} ${__cliCtx.e(r.name)}</div></td><td>${r.p}</td><td>${r.w}</td><td>${r.d}</td><td>${r.l}</td><td>${r.gf}–${r.ga}</td><td>${r.gd > 0 ? '+' : ''}${r.gd}</td><td><b>${r.pts}</b></td><td>${__cliCtx.e(r.form)}</td></tr>`).join('')}
        </tbody></table></div>
        <details style="margin-top:10px"><summary class="small" style="cursor:pointer">Матчи группы (${g.games.length})</summary>
          ${g.games.length ? g.games.map((m: any) => `<div class="row sp" style="padding:5px 0;border-bottom:1px solid var(--line)"><span class="small muted" style="min-width:120px">${__cliCtx.fmtD(m.date)} ${m.time || ''} · тур ${m.round}</span><span style="flex:1"><a href="#/match/${m.id}">${__cliCtx.e(m.homeName)} — ${__cliCtx.e(m.awayName)}</a></span><b>${m.status === 'done' ? m.hg + ' : ' + m.ag : '—'}</b></div>`).join('') : '<div class="empty">В календаре РПЛ пока нет очных матчей этой группы.</div>'}
        </details></div>`).join('');
  }
  else if (__cliCtx.AT === 'derbies') {
    const d = await __cliCtx.api('/derbies');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const opts = T.map((t: any) => `<option value="${t.id}">${__cliCtx.e(t.name)}</option>`).join('');
    ab.innerHTML = `<div class="panel"><h3>Дерби и принципиальные соперники</h3><p class="muted small">Эти пары попадают в запрос каждого матча как «ПРОТИВОСТОЯНИЕ». Если пары здесь нет, нейросеть всё равно учтёт известное ей соперничество сама, но лучше вписать важное явно.</p>
    <table><thead><tr><th class="l">Пара</th><th class="l">Название</th><th class="l">Заметка</th><th></th></tr></thead><tbody>${d.map((x: any) => `<tr>
      <td class="l">
        <div class="t-cell">
          ${x.aLogo ? `<img class="t-logo" src="${x.aLogo}"/>` : ''} ${__cliCtx.e(x.aName)} — ${x.bLogo ? `<img class="t-logo" src="${x.bLogo}"/>` : ''} ${__cliCtx.e(x.bName)}
        </div>
      </td>
      <td class="l"><b>${__cliCtx.e(x.name)}</b> ${x.principled ? '<span class="tag" style="background:#ede9fe;color:#5b21b6;border-color:#c4b5fd">не дерби</span>' : '<span class="tag derby">дерби</span>'}</td>
      <td class="l small" style="white-space:normal">${__cliCtx.e(x.note)}</td>
      <td style="white-space:nowrap"><div class="row" style="gap:6px;justify-content:flex-end"><button class="btn alt sm" data-de="${x.id}">изменить</button><button class="btn alt sm" data-dd="${x.id}">убрать</button></div></td>
    </tr>`).join('')}</tbody></table></div>
    <div class="panel"><h3>Добавить пару</h3><div class="row"><select id="da" style="flex:1">${opts}</select><select id="db" style="flex:1">${opts}</select></div><label>Название</label><input id="dn" placeholder="Например: Южное дерби"><label>Заметка для нейросети</label><input id="dt" placeholder="Почему этот матч особенный"><label style="display:flex;gap:8px;align-items:center;margin-top:8px"><input type="checkbox" id="dpr" style="width:auto"> Просто принципиальный матч (не помечать как дерби)</label><div class="row" style="margin-top:12px"><button class="btn" id="dadd">Добавить</button></div></div>`;

    const btnDadd = ab.querySelector('#dadd');
    if (btnDadd) btnDadd.onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/derby', { a: __cliCtx.$('#da').value, b: __cliCtx.$('#db').value, name: __cliCtx.$('#dn').value, note: __cliCtx.$('#dt').value, principled: __cliCtx.$('#dpr').checked }), 'Добавлено');
      if (r) re();
    };
    ab.querySelectorAll('[data-de]').forEach((b: any) => b.onclick = () => {
      const item = d.find((x: any) => x.id === b.dataset.de);
      if (!item) return;
      __cliCtx.modal(`<h3>Редактировать противостояние</h3>
        <div class="small muted" style="margin-bottom:8px">${__cliCtx.e(item.aName)} — ${__cliCtx.e(item.bName)}</div>
        <label>Название</label><input id="de_name" value="${__cliCtx.e(item.name || '')}">
        <label>Описание / заметка для нейросети</label><textarea id="de_note" placeholder="Описание противостояния">${__cliCtx.e(item.note || '')}</textarea>
        <label style="display:flex;gap:8px;align-items:center;margin-top:10px">
          <input type="checkbox" id="de_pr" style="width:auto" ${item.principled ? 'checked' : ''}>
          Просто принципиальный матч (не дерби)
        </label>
        <div class="row" style="margin-top:14px;justify-content:flex-end">
          <button class="btn alt" id="de_cancel" type="button">Отмена</button>
          <button class="btn" id="de_save" type="button">Сохранить</button>
        </div>`, (mEl: any) => {
          mEl.querySelector('#de_cancel').onclick = () => mEl.remove();
          mEl.querySelector('#de_save').onclick = async () => {
            const r = await __cliCtx.act(() => __cliCtx.api('/admin/derby', {
              id: item.id,
              edit: 1,
              name: mEl.querySelector('#de_name').value,
              note: mEl.querySelector('#de_note').value,
              principled: mEl.querySelector('#de_pr').checked
            }), 'Обновлено');
            if (r) { mEl.remove(); re(); }
          };
        });
    });
    ab.querySelectorAll('[data-dd]').forEach((b: any) => b.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/derby', { id: b.dataset.dd, delete: 1 }));
      re();
    });
  }
  else if (__cliCtx.AT === 'referees') {
    const [rData, fxAll] = await Promise.all([
      __cliCtx.api('/admin/referees'),
      __cliCtx.api('/fixtures?compact=1').catch(() => [])
    ]);
    if (!isAlive()) return;
    const refs = rData.referees || [];
    const assts = rData.assistants || [];
    let rfLeagueFilter = window.__rfLeagueFilter || 'all';
    let rfVarFilter = window.__rfVarFilter || 'var_only';
    const hasRefLeague = (r: any, lg: any) => Array.isArray(r.leagues) && r.leagues.map((x: any) => String(x || '').toLowerCase()).includes(lg);
    const rplCount = refs.filter((r: any) => hasRefLeague(r, 'rpl')).length;
    const fnlCount = refs.filter((r: any) => hasRefLeague(r, 'fnl')).length;
    const filteredRefs = refs.filter((r: any) => rfLeagueFilter === 'all' ? true : hasRefLeague(r, rfLeagueFilter));
    const varSpecializedRefs = filteredRefs.filter((r: any) => r.varRole || Number(r.varMatches || 0) > 0 || Number(r.varRating || 0) > 0);
    const varPool = rfVarFilter === 'all' ? filteredRefs : (varSpecializedRefs.length ? varSpecializedRefs : filteredRefs);
    const varSortedRefs = [...varPool].sort((a: any, b: any) => {
      const dr = Number(b.varRating || 0) - Number(a.varRating || 0);
      if (Math.abs(dr) > 0.001) return dr;
      const dm = Number(b.varMatches || 0) - Number(a.varMatches || 0);
      if (dm !== 0) return dm;
      const dov = Number(b.varOverturnsTotal || 0) - Number(a.varOverturnsTotal || 0);
      if (dov !== 0) return dov;
      const dvr = (b.varRole ? 1 : 0) - (a.varRole ? 1 : 0);
      if (dvr !== 0) return dvr;
      return String(a.name || '').localeCompare(String(b.name || ''), 'ru');
    });
    const filteredAssts = assts.filter((a: any) => rfLeagueFilter === 'all' ? true : (!Array.isArray(a.leagues) || !a.leagues.length || hasRefLeague(a, rfLeagueFilter)));
    const aiSt = rData.aiStatus || {};
    const missingTotalAi = Math.max(Number(aiSt.missingHeadAi || 0), Number(aiSt.missingVarAi || 0));
    ab.innerHTML = `
      <div class="panel">
        <div class="row sp" style="margin-bottom:10px;gap:8px;flex-wrap:wrap">
          <h3 style="margin:0">Судейский корпус <span class="tag" style="background:#fef3c7;color:#92400e;margin-left:6px">🔒 Видно только администратору</span></h3>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button class="btn" id="rf_eval_ai_missing" ${!aiSt.hasLLM ? 'disabled title="Не настроен ключ ИИ"' : ''}>🤖 Оценить неоценённые матчи ИИ${missingTotalAi > 0 ? ` (${missingTotalAi})` : ''}</button>
            <button class="btn alt" id="rf_eval_ai_force" ${!aiSt.hasLLM ? 'disabled title="Не настроен ключ ИИ"' : ''}>🔄 Переоценить все матчи ИИ (2–10)</button>
            <button class="btn alt" id="rf_all_bio">Сделать / обновить портрет всем арбитрам (ИИ)</button>
          </div>
        </div>
        <div class="small muted" style="margin-bottom:10px">
          🤖 Оценки за каждый матч ставит ИИ-инспектор по шкале <b>от 2.00 до 10.00</b>.
          ${(aiSt.totalHeadDone || aiSt.totalVarDone)
            ? ` Оценено ИИ: главные — <b>${(aiSt.totalHeadDone || 0) - (aiSt.missingHeadAi || 0)}</b> из <b>${aiSt.totalHeadDone || 0}</b> · ВАР — <b>${(aiSt.totalVarDone || 0) - (aiSt.missingVarAi || 0)}</b> из <b>${aiSt.totalVarDone || 0}</b>.`
            : ' Завершённых матчей пока нет.'}
          ${!aiSt.hasLLM ? ' <b style="color:#b91c1c">(ключ нейросети сейчас не настроен)</b>' : ''}
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <input id="rf_name" placeholder="Имя и фамилия" style="flex:2;min-width:180px">
          <input id="rf_city" placeholder="Город" style="flex:1;min-width:110px">
          <input id="rf_bio" placeholder="Портрет арбитра (необязательно)" style="flex:2;min-width:200px">
          <select id="rf_league_preset" style="width:auto;min-width:170px">
            <option value="rpl,cup,friendly">Корпус РПЛ (+ Кубок)</option>
            <option value="fnl,cup,friendly">Корпус ФНЛ (+ Кубок)</option>
            <option value="rpl,fnl,cup,friendly">РПЛ и ФНЛ (+ Кубок)</option>
          </select>
          <input id="rf_leagues" value="rpl,cup,friendly" placeholder="Лиги (rpl,fnl,cup,friendly)" style="flex:1;min-width:140px">
          <button class="btn alt" id="rf_add">Добавить судью</button>
        </div>
      </div>
      <div class="panel wrap">
        <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <h3 style="margin:0">Таблица рейтинга главных и резервных арбитров (${filteredRefs.length}${rfLeagueFilter !== 'all' ? ` из ${refs.length}` : ''})</h3>
          <div class="row" style="gap:6px;flex-wrap:wrap" id="rf_league_filters">
            <button type="button" class="btn sm ${rfLeagueFilter === 'all' ? '' : 'alt'}" data-rfl="all">Все (${refs.length})</button>
            <button type="button" class="btn sm ${rfLeagueFilter === 'rpl' ? '' : 'alt'}" data-rfl="rpl">РПЛ (${rplCount})</button>
            <button type="button" class="btn sm ${rfLeagueFilter === 'fnl' ? '' : 'alt'}" data-rfl="fnl">ФНЛ (${fnlCount})</button>
          </div>
        </div>
        <p class="muted small">Рейтинг арбитра — среднее арифметическое оценок ИИ-инспектора за матчи в роли главного судьи (шкала <b>2.00–10.00</b>). В РПЛ и Пути РПЛ Кубка работают только судьи РПЛ, в ФНЛ — только судьи ФНЛ, в Пути регионов Кубка — судьи РПЛ и ФНЛ.</p>
        <table>
          <thead><tr><th>#</th><th class="l">Арбитр</th><th class="l">Город</th><th>Гл. матчи</th><th>ЖК</th><th>КК</th><th>Пен.</th><th>Ср. рейтинг</th><th></th></tr></thead>
          <tbody>
            ${filteredRefs.length ? filteredRefs.map((r: any, i: any) => {
              const extraRoles = (r.varMatches || 0) + (r.reserveMatches || 0);
              const hasMainR = Number(r.matches || 0) > 0 || Number(r.rating || 0) > 0;
              const mainR = Number(r.rating || 0);
              const ratingDisp = hasMainR ? mainR.toFixed(2) : '—';
              const mainColor = !hasMainR ? '#64748b' : mainR >= 7.8 ? '#15803d' : mainR < 6.0 ? '#b91c1c' : '#1e293b';
              const hasVarR = Number(r.varMatches || 0) > 0 || Number(r.varRating || 0) > 0;
              const isRpl = hasRefLeague(r, 'rpl');
              const isFnl = hasRefLeague(r, 'fnl');
              return `<tr>
              <td><b>${i + 1}</b></td>
              <td class="l">
                <a href="javascript:void(0)" data-rfp="${r.id}" style="font-weight:700;color:var(--deep);text-decoration:underline;text-underline-offset:3px">${__cliCtx.e(r.name)}</a>
                ${isRpl ? ` <span class="tag" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe">РПЛ</span>` : ''}
                ${isFnl ? ` <span class="tag" style="background:#ecfdf5;color:#166534;border-color:#86efac">ФНЛ</span>` : ''}
                ${r.varRole ? ` <span class="tag">${__cliCtx.e(r.varRole)}</span>` : ''}
                ${r.role && r.role !== 'Главный арбитр' ? ` <span class="tag" style="background:#f1f5f9;color:#475569">${__cliCtx.e(r.role)}</span>` : ''}
              </td>
              <td class="l">${__cliCtx.e(r.city)}</td>
              <td><b>${r.matches || 0}</b>${extraRoles > 0 ? `<div class="small muted">ВАР/рез: ${extraRoles}</div>` : ''}</td>
              <td>${r.yellows || 0}</td>
              <td>${r.reds || 0}</td>
              <td>${r.penalties || 0}</td>
              <td><b style="color:${mainColor}">${ratingDisp}</b>${hasVarR ? `<div class="small muted">ВАР: ${Number(r.varRating || 0).toFixed(2)}</div>` : ''}</td>
              <td><button class="btn alt sm" data-rfp="${r.id}">Профиль и история</button></td>
            </tr>`;
            }).join('') : `<tr><td colspan="9" class="muted" style="text-align:center;padding:18px">В выбранной категории пока нет арбитров</td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="panel wrap">
        <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <h3 style="margin:0">📺 Таблица рейтинга арбитров ВАР (VAR / AVAR) (${varSortedRefs.length})</h3>
          <div class="row" style="gap:6px;flex-wrap:wrap" id="rf_var_filters">
            <button type="button" class="btn sm ${rfVarFilter === 'var_only' ? '' : 'alt'}" data-rfv="var_only">Специалисты и матчи ВАР (${varSpecializedRefs.length})</button>
            <button type="button" class="btn sm ${rfVarFilter === 'all' ? '' : 'alt'}" data-rfv="all">Весь корпус (${filteredRefs.length})</button>
          </div>
        </div>
        <p class="muted small">Отдельный рейтинг работы в видеокомнате (VAR и AVAR, шкала <b>2.00–10.00</b>). Оценки главному VAR и ассистенту AVAR за каждый матч выставляет ИИ-инспектор с учётом точности вмешательств, проверок и допущенных просчётов.</p>
        <table>
          <thead><tr><th>#</th><th class="l">Арбитр</th><th class="l">Город</th><th>ВАР</th><th>АВАР</th><th>Пров.</th><th>Пересм.</th><th>Ошибки</th><th>Рейтинг ВАР</th><th></th></tr></thead>
          <tbody>
            ${varSortedRefs.length ? varSortedRefs.map((r: any, i: any) => {
              const hasVarRating = Number(r.varMatches || 0) > 0 || Number(r.varRating || 0) > 0;
              const varR = Number(r.varRating || 0);
              const varDisp = hasVarRating ? varR.toFixed(2) : '—';
              const varColor = !hasVarRating ? '#64748b' : varR >= 7.8 ? '#15803d' : varR < 6.0 ? '#b91c1c' : '#1e293b';
              const isRpl = hasRefLeague(r, 'rpl');
              const isFnl = hasRefLeague(r, 'fnl');
              return `<tr>
              <td><b>${i + 1}</b></td>
              <td class="l">
                <a href="javascript:void(0)" data-rfp="${r.id}" data-rftab="var_rating" style="font-weight:700;color:var(--deep);text-decoration:underline;text-underline-offset:3px">${__cliCtx.e(r.name)}</a>
                ${isRpl ? ` <span class="tag" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe">РПЛ</span>` : ''}
                ${isFnl ? ` <span class="tag" style="background:#ecfdf5;color:#166534;border-color:#86efac">ФНЛ</span>` : ''}
                ${r.varRole ? ` <span class="tag">${__cliCtx.e(r.varRole)}</span>` : ''}
              </td>
              <td class="l">${__cliCtx.e(r.city)}</td>
              <td><b>${r.varOnlyMatches || 0}</b></td>
              <td>${r.avarMatches || 0}</td>
              <td>${r.varChecksTotal || 0}</td>
              <td>${r.varOverturnsTotal || 0}</td>
              <td>${(r.varErrorsTotal || 0) > 0 ? `<b style="color:#b91c1c">${r.varErrorsTotal}</b>` : '0'}</td>
              <td><b style="color:${varColor}">${varDisp}</b></td>
              <td><button class="btn alt sm" data-rfp="${r.id}" data-rftab="var_rating">Разбор ВАР</button></td>
            </tr>`;
            }).join('') : `<tr><td colspan="10" class="muted" style="text-align:center;padding:18px">В выбранной категории пока нет арбитров ВАР</td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="panel wrap">
        <h3>Помощники судьи (${filteredAssts.length}${rfLeagueFilter !== 'all' ? ` из ${assts.length}` : ''})</h3>
        <table>
          <thead><tr><th>#</th><th class="l">Помощник</th><th class="l">Город</th><th>Матчи</th><th>Ср. рейтинг</th><th></th></tr></thead>
          <tbody>
            ${filteredAssts.length ? filteredAssts.map((a: any, i: any) => {
              const isRpl = hasRefLeague(a, 'rpl');
              const isFnl = hasRefLeague(a, 'fnl');
              return `<tr>
              <td>${i + 1}</td>
              <td class="l">
                <a href="javascript:void(0)" data-asp="${a.id}" style="font-weight:700;color:var(--deep);text-decoration:underline;text-underline-offset:3px">${__cliCtx.e(a.name)}</a>
                ${isRpl ? ` <span class="tag" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe">РПЛ</span>` : ''}
                ${isFnl ? ` <span class="tag" style="background:#ecfdf5;color:#166534;border-color:#86efac">ФНЛ</span>` : ''}
              </td>
              <td class="l">${__cliCtx.e(a.city || '—')}</td>
              <td>${a.matches || 0}</td>
              <td><b>${(Number(a.matches || 0) > 0 || Number(a.rating || 0) > 0) ? Number(a.rating || 0).toFixed(2) : '—'}</b></td>
              <td><button class="btn alt sm" data-asp="${a.id}">Портрет / профиль</button></td>
            </tr>`;
            }).join('') : `<tr><td colspan="6" class="muted" style="text-align:center;padding:18px">В выбранной категории пока нет помощников</td></tr>`}
          </tbody>
        </table>
      </div>
      <div class="panel" style="margin-top:14px">
        <h3 style="margin:0 0 8px">Назначение судей на туры (сбалансированная ротация и учёт города)</h3>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <select id="rf_assign_comp" style="width:auto">
            <option value="rpl">РПЛ</option>
            <option value="fnl">Первая лига (ФНЛ)</option>
            <option value="cup">FONBET Кубок России</option>
          </select>
          <input id="rf_assign_round" type="number" min="1" value="1" style="width:90px" placeholder="Тур №"/>
          <button class="btn" id="rf_assign_btn">Назначить судей на тур</button>
          <button class="btn alt" id="rf_reassign_btn" type="button">🔄 Перераспределить будущие туры</button>
        </div>
        <p class="small muted" style="margin:6px 0 0">Кнопка «Перераспределить будущие туры» равномерно распределяет главных арбитров РПЛ, Первой лиги и Кубка на ещё не сыгранные туры согласно их допуску (РПЛ / ФНЛ).</p>
      </div>
      <div class="panel" style="margin-top:14px">
        <h3 style="margin:0 0 6px">⚖️ Назначение бригады арбитров на отдельный матч</h3>
        <p class="muted small" style="margin:0 0 10px">Выберите любой матч сезона, чтобы вручную поменять главного арбитра, помощников, резервного судью, ВАР и АВАР.</p>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <select id="rf_match_comp" style="width:auto">
            <option value="rpl">РПЛ</option>
            <option value="fnl">Первая лига (ФНЛ)</option>
            <option value="cup">FONBET Кубок России</option>
            <option value="supercup">Суперкубок России</option>
            <option value="all">Все турниры</option>
          </select>
          <select id="rf_match_sel" style="flex:1;min-width:280px"></select>
          <button class="btn" id="rf_match_edit_btn" type="button">⚖️ Изменить бригаду судей</button>
        </div>
        <div id="rf_match_crew_preview" class="small muted"></div>
      </div>`;
    ab.querySelectorAll('[data-rfl]').forEach((btn: any) => btn.onclick = () => {
      window.__rfLeagueFilter = btn.dataset.rfl;
      re();
    });
    ab.querySelectorAll('[data-rfv]').forEach((btn: any) => btn.onclick = () => {
      window.__rfVarFilter = btn.dataset.rfv;
      re();
    });
    const rfPresetSel = __cliCtx.$('#rf_league_preset');
    const rfLeaguesInp = __cliCtx.$('#rf_leagues');
    if (rfPresetSel && rfLeaguesInp) {
      rfPresetSel.onchange = () => { rfLeaguesInp.value = rfPresetSel.value; };
    }
    const rfCompSel = __cliCtx.$('#rf_match_comp');
    const rfMatchSel = __cliCtx.$('#rf_match_sel');
    const rfPreview = __cliCtx.$('#rf_match_crew_preview');
    const fillMatchSelector = () => {
      const compVal = rfCompSel.value;
      const curSeason = __cliCtx.S.st?.season || __cliCtx.S.st?.settings?.season;
      const allFx = (Array.isArray(fxAll) ? fxAll : []).filter((x: any) => (!curSeason || !x.season || x.season === curSeason) && (compVal === 'all' || x.comp === compVal));
      const sortedFx = [...allFx].sort((a: any, b: any) => {
        const aDone = a.status === 'done' ? 1 : 0;
        const bDone = b.status === 'done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        return String(a.date || '').localeCompare(String(b.date || '')) || (Number(a.round || 0) - Number(b.round || 0));
      });
      if (!sortedFx.length) {
        rfMatchSel.innerHTML = '<option value="">Нет матчей в выбранном турнире</option>';
        rfPreview.innerHTML = '';
        return;
      }
      const prevVal = rfMatchSel.value;
      rfMatchSel.innerHTML = sortedFx.map((x: any) => {
        const sc = x.status === 'done' ? ` (${x.hg}:${x.ag})` : (x.status === 'live' ? ' [LIVE]' : '');
        const lbl = x.label || __cliCtx.compName(x.comp);
        return `<option value="${__cliCtx.e(x.id)}">${__cliCtx.e(lbl)} · ${__cliCtx.e(x.homeName || __cliCtx.teamName(x.home))} — ${__cliCtx.e(x.awayName || __cliCtx.teamName(x.away))}${sc}</option>`;
      }).join('');
      if (prevVal && sortedFx.some((x: any) => x.id === prevVal)) rfMatchSel.value = prevVal;
      renderCrewPreview();
    };
    const renderCrewPreview = () => {
      const fxObj = (Array.isArray(fxAll) ? fxAll : []).find((x: any) => x.id === rfMatchSel.value);
      if (!fxObj) { rfPreview.innerHTML = ''; return; }
      const hasVar = __cliCtx.clientFixtureSupportsVar(fxObj);
      if (!fxObj.refereeName) {
        rfPreview.innerHTML = `Текущая бригада: <i>не назначена</i>${!hasVar ? ' · <b>Без VAR</b>' : ''}`;
        return;
      }
      rfPreview.innerHTML = `Текущая бригада: <b>${__cliCtx.e(fxObj.refereeName)}</b>` +
        (fxObj.assistants?.length ? ` · Помощники: ${fxObj.assistants.map(__cliCtx.e).join(', ')}` : '') +
        (fxObj.reserveReferee ? ` · Резервный: ${__cliCtx.e(fxObj.reserveReferee)}` : '') +
        ((hasVar && fxObj.varReferee) ? ` · ВАР: ${__cliCtx.e(fxObj.varReferee)}` : '') +
        ((hasVar && fxObj.avarReferee) ? ` · АВАР: ${__cliCtx.e(fxObj.avarReferee)}` : '') +
        (!hasVar ? ' · <b>Без VAR</b>' : '');
    };
    rfCompSel.onchange = fillMatchSelector;
    rfMatchSel.onchange = renderCrewPreview;
    fillMatchSelector();
    const rfMatchEditBtn = __cliCtx.$('#rf_match_edit_btn');
    if (rfMatchEditBtn) rfMatchEditBtn.onclick = () => {
      const fxObj = (Array.isArray(fxAll) ? fxAll : []).find((x: any) => x.id === rfMatchSel.value);
      if (!fxObj && !rfMatchSel.value) return __cliCtx.toast('Выберите матч');
      window.openMatchRefereeModal?.(fxObj || rfMatchSel.value, (savedFx: any) => {
        if (fxObj && savedFx && fxObj !== savedFx) Object.assign(fxObj, savedFx);
        renderCrewPreview();
      });
    };
    const rfAssignBtn = __cliCtx.$('#rf_assign_btn');
    if (rfAssignBtn) rfAssignBtn.onclick = async () => {
      const comp = __cliCtx.$('#rf_assign_comp')?.value;
      const round = __cliCtx.$('#rf_assign_round')?.value;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/referees/assign-round', { comp, round }), `Судьи назначены на тур ${round}`);
      if (r) re();
    };
    const rfReassignBtn = __cliCtx.$('#rf_reassign_btn');
    if (rfReassignBtn) {
      rfReassignBtn.onclick = async () => {
        const res = await __cliCtx.act(() => __cliCtx.api('/admin/referees/reassign-upcoming', {}));
        if (res) {
          __cliCtx.toast(`Перераспределено матчей: ${res.count || 0} · задействовано главных судей: ${res.uniqueHeadRefs || 0}`);
          re();
        }
      };
    }
    const runBulkAiEval = async (force: any) => {
      const msg = force
        ? 'Все завершённые матчи переоценены ИИ (2.00–10.00)'
        : 'Неоценённые матчи получили оценки ИИ (2.00–10.00)';
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/referees/evaluate-ai', { force }), msg);
      if (r) {
        if (r.evaluated === 0 && !r.failed) __cliCtx.toast('Все завершённые матчи уже оценены ИИ');
        else __cliCtx.toast(`ИИ оценил матчей: ${r.evaluated || 0}${r.failed ? ` · ошибок: ${r.failed}` : ''}`);
        re();
      }
    };
    const rfEvalMissingBtn = __cliCtx.$('#rf_eval_ai_missing');
    if (rfEvalMissingBtn) rfEvalMissingBtn.onclick = () => runBulkAiEval(false);
    const rfEvalForceBtn = __cliCtx.$('#rf_eval_ai_force');
    if (rfEvalForceBtn) rfEvalForceBtn.onclick = () => runBulkAiEval(true);
    const rfAllBioBtn = __cliCtx.$('#rf_all_bio');
    if (rfAllBioBtn) rfAllBioBtn.onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/referees/portfolios-all', {}), 'Портреты всех арбитров и ассистентов обновлены');
      if (r) re();
    };
    const rfAddBtn = __cliCtx.$('#rf_add');
    if (rfAddBtn) rfAddBtn.onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/referee', {
        name: __cliCtx.$('#rf_name')?.value || '',
        city: __cliCtx.$('#rf_city')?.value || '',
        bio: __cliCtx.$('#rf_bio')?.value || '',
        rating: 0,
        leagues: (__cliCtx.$('#rf_leagues')?.value || '').split(',').map((s: any) => s.trim().toLowerCase()).filter(Boolean)
      }), 'Судья добавлен');
      if (r) re();
    };
    ab.querySelectorAll('[data-asp]').forEach((b: any) => b.onclick = () => {
      const a = assts.find((x: any) => x.id === b.dataset.asp);
      if (!a) return;
      const curLeagues = Array.isArray(a.leagues) ? a.leagues.map((x: any) => String(x || '').toLowerCase()) : ['rpl', 'cup', 'friendly'];
      const m = __cliCtx.modal(`
        <div class="row sp" style="margin-bottom:8px">
          <h3 style="margin:0">Профиль помощника судьи: ${__cliCtx.e(a.name)}</h3>
          <button type="button" class="btn alt sm" id="as_close">✕</button>
        </div>
        <p class="small"><b>Матчи:</b> ${a.matches || 0} · <b>Рейтинг:</b> ${Number(a.rating || 0).toFixed(2)} <span class="tag" style="background:#fef3c7;color:#92400e">🔒 Только для админа</span></p>
        <div class="row" style="gap:10px;flex-wrap:wrap;margin-bottom:8px">
          <div style="flex:1;min-width:160px">
            <label>Город</label>
            <input id="as_city_inp" value="${__cliCtx.e(a.city || '')}" placeholder="Например, Москва">
          </div>
          <div style="flex:1;min-width:180px">
            <label>Допуск к лигам</label>
            <div class="row" style="gap:12px;margin-top:6px">
              <label style="display:flex;align-items:center;gap:5px;font-weight:600;margin:0"><input type="checkbox" id="as_lg_rpl" ${curLeagues.includes('rpl') ? 'checked' : ''}> РПЛ</label>
              <label style="display:flex;align-items:center;gap:5px;font-weight:600;margin:0"><input type="checkbox" id="as_lg_fnl" ${curLeagues.includes('fnl') ? 'checked' : ''}> ФНЛ</label>
            </div>
          </div>
        </div>
        <label>Портрет помощника судьи (можно редактировать вручную)</label>
        <textarea id="as_bio_inp" rows="5" placeholder="Опишите манеру работы ассистента на линии, точность офсайдов, взаимодействие с главным арбитром...">${__cliCtx.e(a.bio || '')}</textarea>
        <div class="row" style="margin-top:12px">
          <button type="button" class="btn" id="as_save_bio">💾 Сохранить профиль</button>
        </div>
      `);
      m.querySelector('#as_close').onclick = () => m.remove();
      m.querySelector('#as_save_bio').onclick = async () => {
        const newBio = m.querySelector('#as_bio_inp').value;
        const newCity = m.querySelector('#as_city_inp').value.trim();
        const nextLeagues: any = [];
        if (m.querySelector('#as_lg_rpl').checked) nextLeagues.push('rpl');
        if (m.querySelector('#as_lg_fnl').checked) nextLeagues.push('fnl');
        nextLeagues.push('cup', 'friendly');
        const res = await __cliCtx.act(() => __cliCtx.api('/admin/assistant', { id: a.id, bio: newBio, city: newCity, leagues: nextLeagues }), 'Профиль помощника сохранён');
        if (res) {
          a.bio = newBio;
          a.city = newCity;
          a.leagues = nextLeagues;
          re();
        }
      };
    });

    const openRefereeModal = async (refId: any, initialTab: any = 'profile') => {
      const m = __cliCtx.modal('<div style="padding:20px;text-align:center" class="muted">Загрузка профиля, истории матчей и аналитики арбитра…</div>');
      if (m.firstElementChild) m.firstElementChild.style.maxWidth = '900px';
      let det: any;
      try {
        det = await __cliCtx.api('/admin/referee/' + encodeURIComponent(refId) + '/details');
      } catch (err: any) {
        m.remove();
        __cliCtx.toast(err.message || 'Не удалось загрузить профиль арбитра', true);
        return;
      }
      const r = det.referee || {};
      const history = det.history || [];
      const rb = det.ratingBreakdown || {};
      const vrb = det.varRatingBreakdown || {};
      const tc = det.tierComparison || {};
      const topSt = tc.top || {};
      const weakSt = tc.weak || {};
      const midSt = tc.mid || {};

      let activeModalTab = initialTab || 'profile';
      let histFilter = 'all';
      let ratingFilter = 'head';
      let varRatingFilter = 'all';

      const reloadRefDetails = async () => {
        try {
          const fresh = await __cliCtx.api('/admin/referee/' + encodeURIComponent(refId) + '/details');
          if (fresh && fresh.referee) {
            det = fresh;
            renderModalBody();
            re();
          }
        } catch (err: any) {
          __cliCtx.toast(err.message || 'Не удалось обновить данные арбитра', true);
        }
      };

      const tierBadge = (t: any, reason: any) => {
        if (t === 'top') return `<span class="tag" style="background:#fef2f2;color:#b91c1c;border-color:#fca5a5" title="${__cliCtx.e(reason || '')}">🔥 Топовый</span>`;
        if (t === 'weak') return `<span class="tag" style="background:#f1f5f9;color:#475569;border-color:#cbd5e1" title="${__cliCtx.e(reason || '')}">📉 Слабый</span>`;
        return `<span class="tag" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe" title="${__cliCtx.e(reason || '')}">⚖️ Обычный</span>`;
      };

      const fmtSigned = (v: any) => {
        const num = Number(v || 0);
        return (num > 0 ? '+' : '') + num.toFixed(2);
      };

      const sourceBadge = (src: any) => src === 'ai'
        ? `<span class="tag" style="background:#f0fdf4;color:#15803d;border-color:#86efac">🤖 ИИ-инспектор</span>`
        : `<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fcd34d">⏳ Не оценено ИИ</span>`;

      const renderFactorCard = (f: any) => {
        if (f.isContext) {
          return `<div style="border:1px solid var(--line);border-radius:6px;padding:7px 9px;background:#fcfcfd">
            <div class="row sp" style="margin-bottom:3px">
              <b class="small">${__cliCtx.e(f.label)}</b>
              <span class="small muted">контекст</span>
            </div>
            <div class="small muted" style="line-height:1.4">${__cliCtx.e(f.reason)}</div>
          </div>`;
        }
        const fv = Number(f.delta || 0);
        const valTxt = f.isBase ? fv.toFixed(2) : fmtSigned(fv);
        const fc = f.isBase ? (fv >= 7.8 ? '#15803d' : fv < 6.0 ? '#b91c1c' : '#1e293b') : (fv > 0 ? '#15803d' : fv < 0 ? '#b91c1c' : '#475569');
        return `<div style="border:1px solid var(--line);border-radius:6px;padding:7px 9px;background:#fcfcfd">
          <div class="row sp" style="margin-bottom:3px">
            <b class="small">${__cliCtx.e(f.label)}</b>
            <b class="small" style="color:${fc}">${valTxt}</b>
          </div>
          <div class="small muted" style="line-height:1.4">${__cliCtx.e(f.reason)}</div>
        </div>`;
      };

      const renderRatingMatches = () => {
        const history = det.history || [];
        const list = history.filter((h: any) => ratingFilter === 'head' ? h.roleInMatch === 'head' : true);
        if (!history.length) {
          return '<div class="empty">Отработанных матчей пока нет — подробная оценка за каждую игру появится после первого проведённого матча.</div>';
        }
        if (!list.length) {
          return '<div class="empty">Матчей в роли главного судьи пока нет. Переключите фильтр на «Все отработанные», чтобы увидеть игры в других ролях.</div>';
        }
        return `<div style="display:flex;flex-direction:column;gap:10px">
          ${list.map((h: any) => {
            const scoreTxt = `<b>${h.hg} : ${h.ag}</b>${h.pen ? ` <span class="small muted">(пен. ${h.pen[0]}:${h.pen[1]})</span>` : ''}`;
            if (h.roleInMatch !== 'head') {
              return `<div style="border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:#f8fafc">
                <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">
                  <div>
                    <a href="#/match/${h.fid}" data-close-modal="1" style="font-weight:700;color:var(--deep)">${__cliCtx.e(h.homeName)} — ${__cliCtx.e(h.awayName)}</a> · ${scoreTxt}
                    <span class="small muted" style="margin-left:6px">${__cliCtx.e(__cliCtx.fmtD(h.date || ''))} · ${__cliCtx.e(h.label || h.comp)}</span>
                  </div>
                  <div class="row" style="gap:6px">
                    ${tierBadge(h.tier, h.tierReason)}
                    <span class="tag">${__cliCtx.e(h.roleLabel)}</span>
                    ${(h.roleInMatch === 'var' || h.roleInMatch === 'avar') && h.varMatchRating != null
                      ? `<span class="tag" style="background:#eff6ff;color:#1d4ed8;border-color:#bfdbfe">📺 ВАР: ${Number(h.varMatchRating).toFixed(2)}</span>`
                      : `<span class="tag" style="background:#e2e8f0;color:#334155">без оценки гл. судьи</span>`}
                  </div>
                </div>
                <div class="small muted">${__cliCtx.e(h.ratingExplanation || '')}</div>
              </div>`;
            }
            const mr = h.evalSource === 'ai' && h.matchRating != null ? Number(h.matchRating) : null;
            const gColor = mr === null ? '#64748b' : (mr >= 7.8 ? '#15803d' : mr < 6.0 ? '#b91c1c' : '#334155');
            const gBg = mr === null ? '#f8fafc' : (mr >= 7.8 ? '#ecfdf5' : mr < 6.0 ? '#fef2f2' : '#f1f5f9');
            const gBorder = mr === null ? '#cbd5e1' : (mr >= 7.8 ? '#86efac' : mr < 6.0 ? '#fca5a5' : '#cbd5e1');
            return `<div style="border:1px solid var(--line);border-radius:10px;padding:12px;background:#fff">
              <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <div>
                  <div>
                    <a href="#/match/${h.fid}" data-close-modal="1" style="font-weight:700;color:var(--deep);font-size:15px">${__cliCtx.e(h.homeName)} — ${__cliCtx.e(h.awayName)}</a> · ${scoreTxt}
                  </div>
                  <div class="small muted" style="margin-top:3px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <span>${__cliCtx.e(__cliCtx.fmtD(h.date || ''))}${h.time ? ` ${__cliCtx.e(h.time)}` : ''} · ${__cliCtx.e(h.label || h.comp)}</span>
                    ${tierBadge(h.tier, h.tierReason)}
                    ${sourceBadge(h.evalSource)}
                  </div>
                </div>
                <div class="row" style="gap:8px;align-items:center">
                  <div style="display:flex;align-items:center;gap:6px;background:${gBg};border:1px solid ${gBorder};border-radius:8px;padding:6px 10px">
                    <span class="small muted">Оценка ИИ (2–10):</span>
                    <b style="color:${gColor};font-size:15px">${mr !== null ? mr.toFixed(2) : '—'}</b>
                  </div>
                  <button type="button" class="btn alt sm" data-eval-fid="${h.fid}">🤖 ${h.evalSource === 'ai' ? 'Переоценить ИИ' : 'Оценить ИИ'}</button>
                </div>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-bottom:8px">
                ${(h.ratingFactors || []).map(renderFactorCard).join('')}
              </div>

              <div class="small" style="padding:7px 10px;background:${h.evalSource === 'ai' ? '#f0fdf4' : '#fffbeb'};border:1px solid ${h.evalSource === 'ai' ? '#bbf7d0' : '#fde68a'};border-radius:6px;color:${h.evalSource === 'ai' ? '#14532d' : '#78350f'}">
                <b>Вердикт:</b> ${__cliCtx.e(h.ratingExplanation || '')}
              </div>
            </div>`;
          }).join('')}
        </div>`;
      };

      const renderVarRatingMatches = () => {
        const history = det.history || [];
        const varHist = history.filter((h: any) => h.roleInMatch === 'var' || h.roleInMatch === 'avar');
        const list = varHist.filter((h: any) => varRatingFilter === 'all' ? true : h.roleInMatch === varRatingFilter);
        if (!varHist.length) {
          return '<div class="empty">Отработанных матчей в роли VAR или AVAR пока нет — подробный разбор оценки видеокомнаты появится после первого матча на ВАР.</div>';
        }
        if (!list.length) {
          return '<div class="empty">Матчей в выбранной роли видеокомнаты пока нет.</div>';
        }
        return `<div style="display:flex;flex-direction:column;gap:10px">
          ${list.map((h: any) => {
            const scoreTxt = `<b>${h.hg} : ${h.ag}</b>${h.pen ? ` <span class="small muted">(пен. ${h.pen[0]}:${h.pen[1]})</span>` : ''}`;
            const vmr = h.varEvalSource === 'ai' && h.varMatchRating != null ? Number(h.varMatchRating) : null;
            const gColor = vmr === null ? '#64748b' : (vmr >= 7.8 ? '#15803d' : vmr < 6.0 ? '#b91c1c' : '#1d4ed8');
            const gBg = vmr === null ? '#f8fafc' : (vmr >= 7.8 ? '#ecfdf5' : vmr < 6.0 ? '#fef2f2' : '#eff6ff');
            const gBorder = vmr === null ? '#cbd5e1' : (vmr >= 7.8 ? '#86efac' : vmr < 6.0 ? '#fca5a5' : '#bfdbfe');
            return `<div style="border:1px solid var(--line);border-radius:10px;padding:12px;background:#fff">
              <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <div>
                  <div>
                    <a href="#/match/${h.fid}" data-close-modal="1" style="font-weight:700;color:var(--deep);font-size:15px">${__cliCtx.e(h.homeName)} — ${__cliCtx.e(h.awayName)}</a> · ${scoreTxt}
                  </div>
                  <div class="small muted" style="margin-top:3px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    <span>${__cliCtx.e(__cliCtx.fmtD(h.date || ''))}${h.time ? ` ${__cliCtx.e(h.time)}` : ''} · ${__cliCtx.e(h.label || h.comp)}</span>
                    <span class="tag">${__cliCtx.e(h.roleLabel)}</span>
                    ${tierBadge(h.tier, h.tierReason)}
                    ${sourceBadge(h.varEvalSource)}
                  </div>
                </div>
                <div class="row" style="gap:8px;align-items:center">
                  <div style="display:flex;align-items:center;gap:6px;background:${gBg};border:1px solid ${gBorder};border-radius:8px;padding:6px 10px">
                    <span class="small muted">Оценка ВАР:</span>
                    <b style="color:${gColor};font-size:15px">${vmr !== null ? vmr.toFixed(2) : '—'}</b>
                  </div>
                  <button type="button" class="btn alt sm" data-eval-fid="${h.fid}">🤖 ${h.varEvalSource === 'ai' ? 'Переоценить ИИ' : 'Оценить ИИ'}</button>
                </div>
              </div>

              <div class="small muted" style="margin-bottom:8px">
                Эпизодов ВАР: <b>${h.varEpisodes ?? 0}</b> · Пересмотров: <b>${h.varOverturns ?? 0}</b> · Подтверждений: <b>${h.varConfirmations ?? 0}</b> · Ошибок в протоколе: <b style="color:${(h.refErr || 0) > 0 ? '#b91c1c' : '#15803d'}">${h.refErr ?? 0}</b>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-bottom:8px">
                ${(h.varFactors || []).map(renderFactorCard).join('')}
              </div>

              <div class="small" style="padding:7px 10px;background:${h.varEvalSource === 'ai' ? '#eff6ff' : '#fffbeb'};border:1px solid ${h.varEvalSource === 'ai' ? '#bfdbfe' : '#fde68a'};border-radius:6px;color:${h.varEvalSource === 'ai' ? '#1e3a8a' : '#78350f'}">
                <b>Вердикт ВАР:</b> ${__cliCtx.e(h.varRatingExplanation || '')}
              </div>
            </div>`;
          }).join('')}
        </div>`;
      };

      const renderHistoryRows = () => {
        const history = det.history || [];
        if (!history.length) {
          return '<div class="empty">Отработанных матчей пока нет.</div>';
        }
        const filtered = history.filter((h: any) => {
          if (histFilter === 'top') return h.tier === 'top';
          if (histFilter === 'mid') return h.tier === 'mid';
          if (histFilter === 'weak') return h.tier === 'weak';
          if (histFilter === 'head') return h.roleInMatch === 'head';
          if (histFilter === 'var') return h.roleInMatch === 'var' || h.roleInMatch === 'avar';
          return true;
        });
        if (!filtered.length) {
          return '<div class="empty">По выбранному фильтру отработанных матчей нет.</div>';
        }
        return `<div class="wrap"><table>
          <thead><tr>
            <th class="l">Дата / Турнир</th>
            <th class="l">Отработанный матч</th>
            <th class="l">Роль</th>
            <th>ЖК</th>
            <th>КК</th>
            <th>Пен.</th>
            <th>Ошибки</th>
            <th>Оценка (2–10)</th>
          </tr></thead>
          <tbody>
            ${filtered.map((h: any) => {
              const scoreTxt = `<b>${h.hg} : ${h.ag}</b>${h.pen ? ` <span class="small muted">(пен. ${h.pen[0]}:${h.pen[1]})</span>` : ''}`;
              const mr = h.roleInMatch === 'head' && h.evalSource === 'ai' && h.matchRating != null ? Number(h.matchRating) : null;
              const vmr = (h.roleInMatch === 'var' || h.roleInMatch === 'avar') && h.varEvalSource === 'ai' && h.varMatchRating != null ? Number(h.varMatchRating) : null;
              const gradeTxt = mr !== null
                ? `<b style="color:${mr >= 7.8 ? '#15803d' : mr < 6.0 ? '#b91c1c' : '#334155'}" title="Оценка ИИ-инспектора">🤖 ${mr.toFixed(2)}</b>`
                : vmr !== null
                  ? `<b style="color:${vmr >= 7.8 ? '#15803d' : vmr < 6.0 ? '#b91c1c' : '#1d4ed8'}" title="Оценка ИИ-инспектора (ВАР)">📺 🤖 ${vmr.toFixed(2)}</b>`
                  : (h.roleInMatch === 'head' || h.roleInMatch === 'var' || h.roleInMatch === 'avar' ? '<span class="muted" title="Ожидает оценки ИИ">⏳ ИИ</span>' : '<span class="muted">—</span>');
              return `<tr>
                <td class="l" style="white-space:nowrap">
                  <div><b>${__cliCtx.e(__cliCtx.fmtD(h.date || ''))}</b>${h.time ? ` <span class="small muted">${__cliCtx.e(h.time)}</span>` : ''}</div>
                  <div class="small muted">${__cliCtx.e(h.label || h.comp)}</div>
                </td>
                <td class="l" style="white-space:normal;min-width:210px">
                  <div><a href="#/match/${h.fid}" data-close-modal="1" style="font-weight:700;color:var(--deep)">${__cliCtx.e(h.homeName)} — ${__cliCtx.e(h.awayName)}</a> · ${scoreTxt}</div>
                  <div style="margin-top:4px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    ${tierBadge(h.tier, h.tierReason)}
                    <span class="small muted">${__cliCtx.e(h.tierReason || '')}</span>
                  </div>
                </td>
                <td class="l"><span class="tag">${__cliCtx.e(h.roleLabel)}</span></td>
                <td>${h.yc ?? 0}</td>
                <td>${h.rc ?? 0}</td>
                <td>${h.penCount ?? 0}</td>
                <td>${h.refErr ? `<b style="color:#b91c1c">${h.refErr}</b>` : '0'}</td>
                <td>${gradeTxt}</td>
              </tr>`;
            }).join('')}
          </tbody>
        </table></div>`;
      };

      const renderModalBody = () => {
        const box = m.firstElementChild;
        if (!box) return;
        const r = det.referee || {};
        const history = det.history || [];
        const rb = det.ratingBreakdown || {};
        const vrb = det.varRatingBreakdown || {};
        const tc = det.tierComparison || {};
        const topSt = tc.top || {};
        const weakSt = tc.weak || {};
        const midSt = tc.mid || {};
        const hasMainRating = Number(r.matches || 0) > 0 || Number(r.rating || 0) > 0;
        const hasVarRating = Number(r.varMatches || 0) > 0 || Number(r.varRating || 0) > 0;
        const extraRoleCount = (r.varMatches || 0) + (r.reserveMatches || 0);
        const varHistCount = history.filter((x: any) => x.roleInMatch === 'var' || x.roleInMatch === 'avar').length;
        box.innerHTML = `
          <div class="row sp" style="align-items:flex-start;gap:10px;margin-bottom:10px">
            <div>
              <div class="row" style="gap:8px;align-items:center">
                <h3 style="margin:0;font-size:19px">${__cliCtx.e(r.name)}</h3>
                <span class="tag" style="background:#fef3c7;color:#92400e;font-weight:700">🔒 Только для админа</span>
                ${r.varRole ? `<span class="tag">${__cliCtx.e(r.varRole)}</span>` : ''}
                ${r.role && r.role !== 'Главный арбитр' ? `<span class="tag" style="background:#f1f5f9;color:#475569">${__cliCtx.e(r.role)}</span>` : ''}
              </div>
              <div class="small muted" style="margin-top:4px">
                Город: <b>${__cliCtx.e(r.city || '—')}</b> · Возраст: <b>${r.age || 40} лет</b> · Лиги: <b>${(r.leagues || []).join(', ').toUpperCase() || '—'}</b>
              </div>
            </div>
            <button type="button" class="btn alt sm" id="rf_m_close">✕ Закрыть</button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin-bottom:14px">
            <div style="background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:8px 10px">
              <div class="small muted">Средний рейтинг</div>
              <div style="font-size:18px;font-weight:800;color:var(--deep)">${hasMainRating ? Number(r.rating || 0).toFixed(2) : '—'}</div>
              ${!(r.matches > 0) && rb.seedRating ? `<div class="small muted">класс до старта: ${Number(rb.seedRating).toFixed(2)}</div>` : ''}
            </div>
            <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:8px 10px">
              <div class="small muted">Рейтинг ВАР</div>
              <div style="font-size:18px;font-weight:800;color:#1d4ed8">${hasVarRating ? Number(r.varRating || 0).toFixed(2) : '—'}</div>
              <div class="small muted">ВАР: ${r.varOnlyMatches || 0} · АВАР: ${r.avarMatches || 0}</div>
            </div>
            <div style="background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:8px 10px">
              <div class="small muted">Главным судьёй</div>
              <div style="font-size:18px;font-weight:800">${r.matches || 0}</div>
              <div class="small muted">ВАР/рез.: ${extraRoleCount} · всего: ${history.length}</div>
            </div>
            <div style="background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:8px 10px">
              <div class="small muted">ЖК / КК</div>
              <div style="font-size:18px;font-weight:800">${r.yellows || 0} / <span style="color:${(r.reds || 0) > 0 ? '#b91c1c' : 'inherit'}">${r.reds || 0}</span></div>
            </div>
            <div style="background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:8px 10px">
              <div class="small muted">Пенальти</div>
              <div style="font-size:18px;font-weight:800">${r.penalties || 0}</div>
            </div>
          </div>

          <div class="tabs" id="rf_m_tabs">
            <button type="button" class="${activeModalTab === 'profile' ? 'on' : ''}" data-mtab="profile">✍️ Портрет и профиль</button>
            <button type="button" class="${activeModalTab === 'rating' ? 'on' : ''}" data-mtab="rating">⭐ Рейтинг</button>
            <button type="button" class="${activeModalTab === 'var_rating' ? 'on' : ''}" data-mtab="var_rating">📺 Рейтинг ВАР${varHistCount ? ` (${varHistCount})` : ''}</button>
            <button type="button" class="${activeModalTab === 'analytics' ? 'on' : ''}" data-mtab="analytics">⚖️ Топ vs Слабые</button>
            <button type="button" class="${activeModalTab === 'history' ? 'on' : ''}" data-mtab="history">📜 История игр (${history.length})</button>
          </div>

          <div id="rf_tab_profile" style="display:${activeModalTab === 'profile' ? 'block' : 'none'}">
            <p class="small muted" style="margin:0 0 8px">Напишите портрет арбитра вручную — этот текст напрямую используется при судействе матчей в симуляторе и виден только вам.</p>
            <label style="margin-top:4px">Подробный портрет арбитра</label>
            <textarea id="rf_bio_inp" rows="6" placeholder="Опишите биографию, характер, как держит игру, реакцию на давление трибун, работу с карточками и ВАР...">${__cliCtx.e(r.bio || '')}</textarea>
            <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
              <div style="flex:1;min-width:130px">
                <label style="margin-top:2px">Город</label>
                <input id="rf_city_inp" value="${__cliCtx.e(r.city || '')}">
              </div>
              <div style="width:90px">
                <label style="margin-top:2px">Возраст</label>
                <input id="rf_age_inp" type="number" min="22" max="65" value="${r.age || 40}">
              </div>
              <div style="width:155px">
                <label style="margin-top:2px">Рейтинг (2–10) ${r.matches > 0 ? '(авто ИИ)' : '(до 1-го матча)'}</label>
                <input id="rf_rating_inp" type="number" step="0.05" min="0" max="10" placeholder="2.00–10.00" value="${Number(r.rating || 0).toFixed(2)}" ${r.matches > 0 ? 'disabled title="После начала сезона рейтинг считается автоматически как среднее оценок ИИ за матчи (2.00–10.00)"' : 'title="От 2.00 до 10.00 (или 0 — не задан)"'}>
              </div>
              <div style="width:165px">
                <label style="margin-top:2px">Рейтинг ВАР (2–10) ${r.varMatches > 0 ? '(авто ИИ)' : '(до 1-го ВАР)'}</label>
                <input id="rf_var_rating_inp" type="number" step="0.05" min="0" max="10" placeholder="2.00–10.00" value="${Number(r.varRating || 0).toFixed(2)}" ${r.varMatches > 0 ? 'disabled title="После первого матча на ВАР/АВАР рейтинг считается автоматически как среднее оценок ИИ видеокомнаты (2.00–10.00)"' : 'title="От 2.00 до 10.00 (или 0 — не задан)"'}>
              </div>
              <div style="flex:1;min-width:120px">
                <label style="margin-top:2px">Роль VAR</label>
                <input id="rf_varRole_inp" value="${__cliCtx.e(r.varRole || '')}" placeholder="ВАР/АВАР или пусто">
              </div>
            </div>
            <div style="margin-top:10px">
              <label style="margin-top:2px;display:block;margin-bottom:6px">Допуск к турнирам (лиги судейства)</label>
              <div class="row" style="gap:14px;flex-wrap:wrap;background:#f8fafc;border:1px solid var(--line);border-radius:8px;padding:8px 12px">
                ${[['rpl', 'РПЛ (и Путь РПЛ Кубка)'], ['fnl', 'Первая лига (ФНЛ)'], ['cup', 'Кубок России (Путь регионов)'], ['friendly', 'Товарищеские']].map(([lg, lbl]: any) => {
                  const chk = (r.leagues || []).map((x: any) => String(x || '').toLowerCase()).includes(lg) ? 'checked' : '';
                  return `<label style="display:flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;margin:0"><input type="checkbox" class="rf_league_chk" value="${lg}" ${chk}> <span>${lbl}</span></label>`;
                }).join('')}
              </div>
            </div>
            <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap">
              <button type="button" class="btn" id="rf_save_btn">💾 Сохранить портрет и профиль</button>
              <button type="button" class="btn alt" id="rf_gen_bio">✨ Сгенерировать портрет (ИИ)</button>
            </div>
          </div>

          <div id="rf_tab_rating" style="display:${activeModalTab === 'rating' ? 'block' : 'none'}">
            <div class="panel" style="background:#f8fafc;margin-bottom:12px">
              <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <h4 style="margin:0">🤖 Как ИИ оценивает главного арбитра (2.00–10.00)</h4>
                ${(rb.headMatches > 0) ? `<button type="button" class="btn sm" id="rf_modal_eval_all">🤖 Оценить / переоценить все игры ИИ</button>` : ''}
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px">
                <div style="background:#ecfdf5;border:1px solid #86efac;border-radius:8px;padding:8px">
                  <div class="small muted">Средний рейтинг (сезон)</div>
                  <b style="color:#166534">${(rb.headMatches > 0 || rb.currentRating > 0) ? Number(rb.currentRating ?? r.rating ?? 0).toFixed(2) : '—'}</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">Главных / ИИ-оценок</div>
                  <b>${rb.headMatches ?? r.matches ?? 0} / <span style="color:#15803d">${rb.aiEvaluatedMatches ?? 0}</span></b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">Лучшая оценка</div>
                  <b style="color:#15803d">${Number(rb.bestRating || 0) > 0 ? Number(rb.bestRating).toFixed(2) : '—'}</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">Худшая оценка</div>
                  <b style="color:${Number(rb.worstRating || 0) > 0 && Number(rb.worstRating) < 6.0 ? '#b91c1c' : '#334155'}">${Number(rb.worstRating || 0) > 0 ? Number(rb.worstRating).toFixed(2) : '—'}</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">ВАР / Резервный</div>
                  <b>${rb.varMatches ?? r.varMatches ?? 0} / ${rb.reserveMatches ?? r.reserveMatches ?? 0}</b>
                </div>
              </div>
              <div class="small muted" style="margin-bottom:8px">
                Средние показатели (по ${rb.recordedMatches || 0} отработанным матчам в поле): <b>${rb.averages?.ycPerMatch ?? 0}</b> ЖК/матч · <b>${rb.averages?.rcPerMatch ?? 0}</b> КК/матч · <b>${rb.averages?.penPerMatch ?? 0}</b> пен./матч · <b>${rb.averages?.foulsPerMatch ?? 0}</b> фолов/матч · <b>${rb.averages?.errPerMatch ?? 0}</b> ошибок/матч.
              </div>
              <ul class="small" style="margin:0;padding-left:18px;line-height:1.55;color:#334155">
                ${(rb.formulaRules || []).map((rule: any) => `<li>${__cliCtx.e(rule)}</li>`).join('')}
              </ul>
            </div>

            <div class="panel" style="background:#fff;margin-bottom:0">
              <div class="row sp" style="gap:8px;margin-bottom:10px;flex-wrap:wrap">
                <h4 style="margin:0">📋 Разбор оценок ИИ по каждой отработанной игре</h4>
                <div class="row" style="gap:6px" id="rf_rating_filters">
                  <button type="button" class="btn sm ${ratingFilter === 'head' ? '' : 'alt'}" data-rfm="head">Главным (${history.filter((x: any) => x.roleInMatch === 'head').length})</button>
                  <button type="button" class="btn sm ${ratingFilter === 'all' ? '' : 'alt'}" data-rfm="all">Все отработанные (${history.length})</button>
                </div>
              </div>
              <div id="rf_rating_body">${renderRatingMatches()}</div>
            </div>
          </div>

          <div id="rf_tab_var_rating" style="display:${activeModalTab === 'var_rating' ? 'block' : 'none'}">
            <div class="panel" style="background:#f8fafc;margin-bottom:12px">
              <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <h4 style="margin:0">📺 Как ИИ оценивает видеокомнату ВАР (2.00–10.00)</h4>
                ${(vrb.varMatches > 0) ? `<button type="button" class="btn sm" id="rf_modal_var_eval_all">🤖 Оценить / переоценить матчи ВАР ИИ</button>` : ''}
              </div>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:10px">
                <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:8px">
                  <div class="small muted">Рейтинг ВАР (сезон)</div>
                  <b style="color:#1d4ed8">${(vrb.varMatches > 0 || vrb.currentVarRating > 0) ? Number(vrb.currentVarRating ?? r.varRating ?? 0).toFixed(2) : '—'}</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">ВАР / АВАР (ИИ)</div>
                  <b>${vrb.varOnlyMatches ?? r.varOnlyMatches ?? 0} / ${vrb.avarMatches ?? r.avarMatches ?? 0} (<span style="color:#15803d">${vrb.aiEvaluatedVarMatches ?? 0}</span>)</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">Лучшая оценка ВАР</div>
                  <b style="color:#15803d">${Number(vrb.bestVarRating || 0) > 0 ? Number(vrb.bestVarRating).toFixed(2) : '—'}</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">Худшая оценка ВАР</div>
                  <b style="color:${Number(vrb.worstVarRating || 0) > 0 && Number(vrb.worstVarRating) < 6.0 ? '#b91c1c' : '#334155'}">${Number(vrb.worstVarRating || 0) > 0 ? Number(vrb.worstVarRating).toFixed(2) : '—'}</b>
                </div>
                <div style="background:#fff;border:1px solid var(--line);border-radius:8px;padding:8px">
                  <div class="small muted">Пров. / Пересм.</div>
                  <b>${vrb.totalVarEpisodes ?? r.varChecksTotal ?? 0} / ${vrb.totalVarOverturns ?? r.varOverturnsTotal ?? 0}</b>
                </div>
              </div>
              <div class="small muted" style="margin-bottom:8px">
                Средние показатели видеокомнаты (по ${vrb.varMatches || 0} отработанным матчам): <b>${vrb.averages?.episodesPerMatch ?? 0}</b> пров./матч · <b>${vrb.averages?.overturnsPerMatch ?? 0}</b> пересм./матч · <b>${vrb.averages?.errPerMatch ?? 0}</b> ошибок/матч.
              </div>
              <ul class="small" style="margin:0;padding-left:18px;line-height:1.55;color:#334155">
                ${(vrb.formulaRules || []).map((rule: any) => `<li>${__cliCtx.e(rule)}</li>`).join('')}
              </ul>
            </div>

            <div class="panel" style="background:#fff;margin-bottom:0">
              <div class="row sp" style="gap:8px;margin-bottom:10px;flex-wrap:wrap">
                <h4 style="margin:0">📋 Разбор оценок ИИ ВАР по каждому матчу</h4>
                <div class="row" style="gap:6px" id="rf_var_rating_filters">
                  <button type="button" class="btn sm ${varRatingFilter === 'all' ? '' : 'alt'}" data-rfvm="all">Все ВАР/АВАР (${varHistCount})</button>
                  <button type="button" class="btn sm ${varRatingFilter === 'var' ? '' : 'alt'}" data-rfvm="var">Главный VAR (${history.filter((x: any) => x.roleInMatch === 'var').length})</button>
                  <button type="button" class="btn sm ${varRatingFilter === 'avar' ? '' : 'alt'}" data-rfvm="avar">AVAR (${history.filter((x: any) => x.roleInMatch === 'avar').length})</button>
                </div>
              </div>
              <div id="rf_var_rating_body">${renderVarRatingMatches()}</div>
            </div>
          </div>

          <div id="rf_tab_analytics" style="display:${activeModalTab === 'analytics' ? 'block' : 'none'}">
            <div class="panel" style="background:#fff;margin-bottom:0">
              <h4 style="margin:0 0 6px">⚖️ Как судит топовые матчи vs слабые матчи</h4>
              <p class="small" style="margin:0 0 10px;padding:8px 10px;background:#fefce8;border:1px solid #fde047;border-radius:6px;color:#713f12">
                <b>Вывод:</b> ${__cliCtx.e(tc.summary || '')}
              </p>
              <div class="grid g2" style="gap:10px">
                <div style="border:1.5px solid #fecaca;background:#fff5f5;border-radius:8px;padding:12px">
                  <div class="row sp" style="margin-bottom:6px">
                    <b style="color:#991b1b">🔥 Топовые матчи</b>
                    <span class="tag" style="background:#fee2e2;color:#991b1b">${topSt.matches || 0} гл. · ${topSt.otherRoleMatches || 0} ВАР/рез.</span>
                  </div>
                  <div class="small" style="line-height:1.55">
                    <div>ЖК / матч: <b>${topSt.avgYellows ?? 0}</b> (всего ${topSt.yellows || 0})</div>
                    <div>КК / матч: <b>${topSt.avgReds ?? 0}</b> (всего ${topSt.reds || 0}) · Пен.: <b>${topSt.penalties || 0}</b></div>
                    <div>Фолы / матч: <b>${topSt.avgFouls ?? 0}</b> · Ошибки: <b style="color:${(topSt.errors || 0) > 0 ? '#b91c1c' : '#15803d'}">${topSt.errors || 0}</b></div>
                    <div>Средняя оценка: <b style="color:${topSt.avgRating != null && Number(topSt.avgRating) >= 7.8 ? '#15803d' : (topSt.avgRating != null && Number(topSt.avgRating) > 0 && Number(topSt.avgRating) < 6.0) ? '#b91c1c' : '#334155'}">${topSt.avgRating != null ? Number(topSt.avgRating).toFixed(2) : '—'}</b></div>
                  </div>
                  <div class="small muted" style="margin-top:8px;padding-top:8px;border-top:1px solid #fecaca">${__cliCtx.e(topSt.assessment || '')}</div>
                </div>
                <div style="border:1.5px solid #cbd5e1;background:#f8fafc;border-radius:8px;padding:12px">
                  <div class="row sp" style="margin-bottom:6px">
                    <b style="color:#1e293b">📉 Слабые / рядовые матчи</b>
                    <span class="tag" style="background:#e2e8f0;color:#334155">${weakSt.matches || 0} гл. · ${weakSt.otherRoleMatches || 0} ВАР/рез.</span>
                  </div>
                  <div class="small" style="line-height:1.55">
                    <div>ЖК / матч: <b>${weakSt.avgYellows ?? 0}</b> (всего ${weakSt.yellows || 0})</div>
                    <div>КК / матч: <b>${weakSt.avgReds ?? 0}</b> (всего ${weakSt.reds || 0}) · Пен.: <b>${weakSt.penalties || 0}</b></div>
                    <div>Фолы / матч: <b>${weakSt.avgFouls ?? 0}</b> · Ошибки: <b style="color:${(weakSt.errors || 0) > 0 ? '#b91c1c' : '#15803d'}">${weakSt.errors || 0}</b></div>
                    <div>Средняя оценка: <b style="color:${weakSt.avgRating != null && Number(weakSt.avgRating) >= 7.8 ? '#15803d' : (weakSt.avgRating != null && Number(weakSt.avgRating) > 0 && Number(weakSt.avgRating) < 6.0) ? '#b91c1c' : '#334155'}">${weakSt.avgRating != null ? Number(weakSt.avgRating).toFixed(2) : '—'}</b></div>
                  </div>
                  <div class="small muted" style="margin-top:8px;padding-top:8px;border-top:1px solid #cbd5e1">${__cliCtx.e(weakSt.assessment || '')}</div>
                </div>
              </div>
              <div class="small muted" style="margin-top:8px">Обычных (средних) отработанных матчей в истории: <b>${midSt.matches || 0}</b> (среднее ЖК/матч: ${midSt.avgYellows ?? 0}, КК: ${midSt.reds || 0}, ср. оценка: ${midSt.avgRating != null ? Number(midSt.avgRating).toFixed(2) : '—'}).</div>
            </div>
          </div>

          <div id="rf_tab_history" style="display:${activeModalTab === 'history' ? 'block' : 'none'}">
            <div class="row" style="gap:6px;margin-bottom:10px;flex-wrap:wrap" id="rf_hist_filters">
              <button type="button" class="btn sm ${histFilter === 'all' ? '' : 'alt'}" data-hf="all">Все отработанные (${history.length})</button>
              <button type="button" class="btn sm ${histFilter === 'top' ? '' : 'alt'}" data-hf="top">🔥 Топовые (${history.filter((x: any) => x.tier === 'top').length})</button>
              <button type="button" class="btn sm ${histFilter === 'mid' ? '' : 'alt'}" data-hf="mid">⚖️ Обычные (${history.filter((x: any) => x.tier === 'mid').length})</button>
              <button type="button" class="btn sm ${histFilter === 'weak' ? '' : 'alt'}" data-hf="weak">📉 Слабые (${history.filter((x: any) => x.tier === 'weak').length})</button>
              <button type="button" class="btn sm ${histFilter === 'head' ? '' : 'alt'}" data-hf="head">Только главным (${history.filter((x: any) => x.roleInMatch === 'head').length})</button>
              <button type="button" class="btn sm ${histFilter === 'var' ? '' : 'alt'}" data-hf="var">📺 ВАР / АВАР (${varHistCount})</button>
            </div>
            <div id="rf_hist_body">${renderHistoryRows()}</div>
          </div>
        `;

        const bindEvalButtons = (rootEl: any) => {
          rootEl.querySelectorAll('[data-close-modal]').forEach((lnk: any) => lnk.onclick = () => m.remove());
          rootEl.querySelectorAll('[data-eval-fid]').forEach((btn: any) => {
            btn.onclick = async () => {
              const fid = btn.dataset.evalFid;
              const res = await __cliCtx.act(() => __cliCtx.api('/admin/referee/evaluate-match-ai', { fid }), 'Оценки судей за матч выставлены ИИ (2.00–10.00)');
              if (res) await reloadRefDetails();
            };
          });
        };

        box.querySelector('#rf_m_close').onclick = () => m.remove();
        box.querySelectorAll('[data-mtab]').forEach((btn: any) => {
          btn.onclick = () => {
            activeModalTab = btn.dataset.mtab;
            renderModalBody();
          };
        });
        box.querySelectorAll('[data-rfm]').forEach((btn: any) => {
          btn.onclick = () => {
            ratingFilter = btn.dataset.rfm;
            box.querySelectorAll('[data-rfm]').forEach((x: any) => x.classList.toggle('alt', x.dataset.rfm !== ratingFilter));
            const rbEl = box.querySelector('#rf_rating_body');
            if (rbEl) {
              rbEl.innerHTML = renderRatingMatches();
              bindEvalButtons(rbEl);
            }
          };
        });
        box.querySelectorAll('[data-rfvm]').forEach((btn: any) => {
          btn.onclick = () => {
            varRatingFilter = btn.dataset.rfvm;
            box.querySelectorAll('[data-rfvm]').forEach((x: any) => x.classList.toggle('alt', x.dataset.rfvm !== varRatingFilter));
            const vrbEl = box.querySelector('#rf_var_rating_body');
            if (vrbEl) {
              vrbEl.innerHTML = renderVarRatingMatches();
              bindEvalButtons(vrbEl);
            }
          };
        });
        box.querySelectorAll('[data-hf]').forEach((btn: any) => {
          btn.onclick = () => {
            histFilter = btn.dataset.hf;
            box.querySelectorAll('[data-hf]').forEach((x: any) => x.classList.toggle('alt', x.dataset.hf !== histFilter));
            const hb = box.querySelector('#rf_hist_body');
            if (hb) {
              hb.innerHTML = renderHistoryRows();
              bindEvalButtons(hb);
            }
          };
        });
        bindEvalButtons(box);

        const evalAllForRef = async () => {
          const res = await __cliCtx.act(() => __cliCtx.api('/admin/referees/evaluate-ai', { force: true, refereeId: r.id }), 'Матчи арбитра оценены ИИ (2.00–10.00)');
          if (res) await reloadRefDetails();
        };
        const modalEvalAllBtn = box.querySelector('#rf_modal_eval_all');
        if (modalEvalAllBtn) modalEvalAllBtn.onclick = evalAllForRef;
        const modalVarEvalAllBtn = box.querySelector('#rf_modal_var_eval_all');
        if (modalVarEvalAllBtn) modalVarEvalAllBtn.onclick = evalAllForRef;

        const saveBtn = box.querySelector('#rf_save_btn');
        if (saveBtn) {
          saveBtn.onclick = async () => {
            const managedSet = new Set(['rpl', 'fnl', 'cup', 'friendly']);
            const preservedLeagues = (r.leagues || []).map((x: any) => String(x || '').toLowerCase()).filter((x: any) => x && !managedSet.has(x));
            const checkedLeagues = Array.from(box.querySelectorAll('.rf_league_chk:checked')).map((cb: any) => cb.value);
            const payload = {
              id: r.id,
              name: r.name,
              bio: box.querySelector('#rf_bio_inp').value,
              city: box.querySelector('#rf_city_inp').value,
              age: box.querySelector('#rf_age_inp').value,
              rating: box.querySelector('#rf_rating_inp').value,
              varRating: box.querySelector('#rf_var_rating_inp').value,
              varRole: box.querySelector('#rf_varRole_inp').value,
              leagues: Array.from(new Set([...checkedLeagues, ...preservedLeagues]))
            };
            const res = await __cliCtx.act(() => __cliCtx.api('/admin/referee', payload), 'Портрет и профиль арбитра сохранены');
            if (res && res.referee) {
              Object.assign(r, res.referee);
              if (rb) rb.currentRating = Number(r.rating || 0);
              if (vrb) vrb.currentVarRating = Number(r.varRating || 0);
              renderModalBody();
              re();
            }
          };
        }
        const genBtn = box.querySelector('#rf_gen_bio');
        if (genBtn) {
          genBtn.onclick = async () => {
            const res = await __cliCtx.act(() => __cliCtx.api('/admin/referee/portfolio', { refereeId: r.id }), 'Портфолио сгенерировано и сохранено');
            if (res) {
              r.bio = res.bio;
              const ta = box.querySelector('#rf_bio_inp');
              if (ta) ta.value = res.bio;
            }
          };
        }
      };

      renderModalBody();
    };

    ab.querySelectorAll('[data-rfp]').forEach((b: any) => b.onclick = () => openRefereeModal(b.dataset.rfp, b.dataset.rftab || 'profile'));
  }
  else if (__cliCtx.AT === 'commentators') {
    const [cData, fxAll] = await Promise.all([
      __cliCtx.api('/commentators'),
      __cliCtx.api('/fixtures').catch(() => [])
    ]);
    if (__cliCtx.AT !== 'commentators' || !isAlive()) return;
    const list = Array.isArray(cData?.commentators) ? cData.commentators : [];
    const curSeason = __cliCtx.S.st?.season || __cliCtx.S.st?.settings?.season;
    const seasonFixtures = (Array.isArray(fxAll) ? fxAll : []).filter((x: any) => !curSeason || !x.season || x.season === curSeason);

    const leadMatchesById: any = {};
    const coMatchesById: any = {};
    for (const c of list) {
      leadMatchesById[c.id] = [];
      coMatchesById[c.id] = [];
    }
    for (const f of seasonFixtures) {
      const b = f.commentator;
      if (!b) continue;
      if (b.id && leadMatchesById[b.id]) leadMatchesById[b.id].push(f);
      if (b.coId && coMatchesById[b.coId]) coMatchesById[b.coId].push(f);
    }

    window._commTierFilter = window._commTierFilter || 'all';
    window._commSearch = window._commSearch || '';

    const tierFilters = [
      { id: 'all', label: `Все (${list.length})` },
      { id: 'top', label: `Верхний ярус (${list.filter((c: any) => c.tier === 'top').length})` },
      { id: 'grid', label: `Вся сетка тура (${list.filter((c: any) => c.tier === 'grid').length})` },
      { id: 'lower', label: `Середина и низ (${list.filter((c: any) => c.tier === 'lower').length})` },
      { id: 'second', label: `Вторые голоса (${list.filter((c: any) => c.canCo && (c.tier === 'second' || c.tier === 'grid')).length})` },
      { id: 'caucasus', label: `Северный Кавказ (${list.filter((c: any) => c.tier === 'caucasus').length})` }
    ];

    const roleCapabilityText = (c: any) => {
      if (c.canLead && c.canCo) return 'Основной + второй голос в кабине';
      if (c.canCo && !c.canLead) return 'Второй голос (полноценный напарник в кабине)';
      return 'Основной комментатор';
    };

    const byId = Object.fromEntries(list.map((c: any) => [c.id, c]));

    ab.innerHTML = `
      <div class="panel">
        <div class="row sp" style="margin-bottom:8px;flex-wrap:wrap;gap:8px">
          <h3 style="margin:0">🎙️ Комментаторский пул и эфирные кабины (${list.length})</h3>
          <span class="tag" style="background:#ede9fe;color:#5b21b6;border-color:#c4b5fd;font-weight:700">Живая трансляция · ИИ-стиль</span>
        </div>
        <p class="small muted" style="margin:0 0 10px;line-height:1.5">
          Каждый комментатор обладает собственной манерой речи, акцентами, темпом и набором фактов. Матчи автоматически распределяются по статусу вывески и положению команд в таблице, а на любой матч можно вручную задать ведущего и второго голоса.
        </p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;margin-bottom:12px">
          <div style="padding:8px 10px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;font-size:12.5px">
            <b style="color:#991b1b">🔥 Главные вывески (верхний ярус)</b>
            <div class="muted" style="margin-top:2px">Нагучев, Трушечкин, Генич, Шнякин (ключевая четвёрка) и Черданцев — дерби, лидеры таблицы, финалы и центральные матчи тура.</div>
          </div>
          <div style="padding:8px 10px;border-radius:8px;background:#eff6ff;border:1px solid #bfdbfe;font-size:12.5px">
            <b style="color:#1e40af">📺 Вся сетка тура</b>
            <div class="muted" style="margin-top:2px">Моссаковский, Аксёнов, Неценко, Жичкин, а также Минин, Журавель, Меламед, Дурасов, Логинов и Кларк — базовая обойма матчей чемпионата и Кубка.</div>
          </div>
          <div style="padding:8px 10px;border-radius:8px;background:#f8fafc;border:1px solid #cbd5e1;font-size:12.5px">
            <b style="color:#334155">⚖️ Середина и низ таблицы</b>
            <div class="muted" style="margin-top:2px">Пирожков и Шмельков чаще получают упорные игры середины и нижней части таблицы, а также матчи низших лиг.</div>
          </div>
          <div style="padding:8px 10px;border-radius:8px;background:#f0fdf4;border:1px solid #bbf7d0;font-size:12.5px">
            <b style="color:#166534">🤝 Вторые голоса и Северный Кавказ</b>
            <div class="muted" style="margin-top:2px">Крестинин, Коптев, Денисов, Родников, Дурасов, Меламед и Журавель — напарники в кабине. Ибрагимов и Ахмадов подключаются на «Ахмат» и махачкалинское «Динамо».</div>
          </div>
        </div>
        <div class="row" style="gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px" id="comm_tier_bar">
          ${tierFilters.map((f: any) => `<button type="button" class="btn sm ${window._commTierFilter === f.id ? '' : 'alt'}" data-ctier="${f.id}">${__cliCtx.e(f.label)}</button>`).join('')}
          <input id="comm_search_inp" value="${__cliCtx.e(window._commSearch)}" placeholder="Поиск по имени, стилю или тегу…" style="flex:1;min-width:210px">
        </div>
      </div>

      <div id="comm_cards_wrap"></div>

      <div class="panel" style="margin-top:14px">
        <h3 style="margin:0 0 6px">🎙️ Ручное назначение комментаторов на отдельный матч</h3>
        <p class="muted small" style="margin:0 0 10px">Выберите любой матч сезона, чтобы посмотреть текущую эфирную кабину или изменить основного комментатора и второго голоса.</p>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <select id="cm_match_comp" style="width:auto">
            <option value="rpl">РПЛ</option>
            <option value="cup">FONBET Кубок России</option>
            <option value="fnl">Первая лига (ФНЛ)</option>
            <option value="supercup">Суперкубок России</option>
            <option value="all">Все турниры</option>
          </select>
          <select id="cm_match_sel" style="flex:1;min-width:280px"></select>
          <button class="btn" id="cm_match_edit_btn" type="button">🎙️ Изменить комментаторов</button>
        </div>
        <div id="cm_match_preview" class="small muted"></div>
      </div>`;

    const cardsWrap = __cliCtx.$('#comm_cards_wrap');
    const openCommMatchesModal = (c: any) => {
      const asLead = leadMatchesById[c.id] || [];
      const asCo = coMatchesById[c.id] || [];
      const allAssigned = [
        ...asLead.map((fx: any) => ({ fx, role: 'Основной комментатор' })),
        ...asCo.map((fx: any) => ({ fx, role: 'Второй голос (напарник)' }))
      ].sort((a: any, b: any) => String(a.fx.date || '').localeCompare(String(b.fx.date || '')) || (Number(a.fx.round || 0) - Number(b.fx.round || 0)));

      __cliCtx.modal(`
        <div style="max-width:760px;width:100%">
          <div class="row sp" style="border-bottom:1px solid var(--line);padding-bottom:10px;margin-bottom:10px;gap:8px">
            <div>
              <div class="small muted" style="font-weight:700;text-transform:uppercase">${__cliCtx.e(c.tierLabel || c.badge)}</div>
              <h3 style="margin:2px 0 0">🎙️ ${__cliCtx.e(c.name)} — назначения в сезоне (${allAssigned.length})</h3>
            </div>
            <button type="button" class="btn alt sm" id="cm_m_close">✕ Закрыть</button>
          </div>
          <div class="small" style="margin-bottom:10px;padding:8px 10px;background:var(--soft);border-radius:8px;border:1px solid var(--line)">
            <b>Роль:</b> ${__cliCtx.e(roleCapabilityText(c))} · <b>Главных эфиров:</b> ${asLead.length} · <b>Вторым голосом:</b> ${asCo.length}
          </div>
          <div style="max-height:420px;overflow:auto;display:grid;gap:6px">
            ${allAssigned.length ? allAssigned.map(({ fx, role }: any) => {
              const sc = fx.status === 'done' ? `<b>${fx.hg}:${fx.ag}</b>` : (fx.status === 'live' ? '<span class="tag" style="background:#fee2e2;color:#b91c1c">LIVE</span>' : '<span class="muted">Запланирован</span>');
              return `<div class="row sp" style="padding:7px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;flex-wrap:wrap">
                <div style="min-width:220px;flex:1">
                  <div class="small muted">${__cliCtx.e(__cliCtx.fmtD(fx.date || ''))} · ${__cliCtx.e(fx.label || __cliCtx.compName(fx.comp))}</div>
                  <div><a href="#/match/${__cliCtx.e(fx.id)}" style="font-weight:700;color:var(--deep)" data-close-modal>${__cliCtx.e(fx.homeName || __cliCtx.teamName(fx.home))} — ${__cliCtx.e(fx.awayName || __cliCtx.teamName(fx.away))}</a> ${sc}</div>
                  <div class="small muted">${__cliCtx.e(role)} · Кабина: <b>${__cliCtx.e(fx.commentator?.label || '')}</b></div>
                </div>
                <button type="button" class="btn alt sm" data-cm-fx="${__cliCtx.e(fx.id)}">✏️ Изменить</button>
              </div>`;
            }).join('') : '<div class="empty">Назначенных матчей в этом сезоне пока нет.</div>'}
          </div>
        </div>`, (mEl: any) => {
        mEl.querySelector('#cm_m_close').onclick = () => mEl.remove();
        mEl.querySelectorAll('[data-close-modal]').forEach((a: any) => a.onclick = () => mEl.remove());
        mEl.querySelectorAll('[data-cm-fx]').forEach((btn: any) => btn.onclick = () => {
          const targetFx = seasonFixtures.find((x: any) => x.id === btn.dataset.cmFx);
          if (!targetFx) return;
          mEl.remove();
          window.openMatchCommentatorModal?.(targetFx, () => re());
        });
      });
    };

    const renderCommentatorCards = () => {
      const fTier = window._commTierFilter || 'all';
      const q = (window._commSearch || '').trim().toLowerCase();
      const filtered = list.filter((c: any) => {
        if (fTier === 'second') {
          if (!(c.canCo && (c.tier === 'second' || c.tier === 'grid'))) return false;
        } else if (fTier !== 'all') {
          if (c.tier !== fTier) return false;
        }
        if (q) {
          const hay = [c.name, c.roleTitle, c.badge, c.tierLabel, c.styleSummary, c.speechRules, c.soloSample, ...(c.signatureTags || [])].join(' ').toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!filtered.length) {
        cardsWrap.innerHTML = '<div class="panel"><div class="empty">По выбранному фильтру комментаторы не найдены.</div></div>';
        return;
      }

      cardsWrap.innerHTML = `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:12px">
        ${filtered.map((c: any) => {
          const leadList = leadMatchesById[c.id] || [];
          const coList = coMatchesById[c.id] || [];
          const doneCount = leadList.filter((x: any) => x.status === 'done').length + coList.filter((x: any) => x.status === 'done').length;
          const prefCo = c.preferredCoId ? byId[c.preferredCoId] : null;
          return `
            <div class="panel" style="margin:0;border-left:5px solid ${__cliCtx.e(c.accent || '#0d7b51')};display:flex;flex-direction:column;justify-content:space-between;gap:10px">
              <div>
                <div class="row sp" style="align-items:flex-start;gap:8px;margin-bottom:6px">
                  <div>
                    <div style="font-size:17px;font-weight:800;color:var(--ink)">${__cliCtx.e(c.name)}</div>
                    <div class="small" style="font-weight:600;color:${__cliCtx.e(c.accent || 'var(--deep)')}">${__cliCtx.e(c.roleTitle)}</div>
                  </div>
                  <div style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end">
                    <span class="tag" style="font-weight:700">${__cliCtx.e(c.badge || c.tierLabel)}</span>
                    ${c.isBigFour ? '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fcd34d;font-weight:700">⭐ Топ-4 афиш</span>' : ''}
                  </div>
                </div>

                <div class="small muted" style="margin-bottom:8px">
                  <b>Роль в эфире:</b> ${__cliCtx.e(roleCapabilityText(c))}${prefCo ? ` · <b>Частая пара:</b> ${__cliCtx.e(prefCo.name)}` : ''}
                </div>

                <div style="font-size:13.5px;line-height:1.48;margin-bottom:8px;color:var(--ink)">
                  ${__cliCtx.e(c.styleSummary)}
                </div>

                ${c.speechRules ? `<div style="font-size:12.5px;line-height:1.45;padding:7px 9px;background:var(--soft);border:1px solid var(--line);border-radius:7px;margin-bottom:8px;color:#334155">
                  <b>Как работает в трансляции:</b> ${__cliCtx.e(c.speechRules)}
                </div>` : ''}

                ${c.soloSample ? `<div style="font-size:12.5px;line-height:1.45;padding:7px 9px;background:#f8fafc;border-left:3px solid ${__cliCtx.e(c.accent || '#0d7b51')};border-radius:4px;margin-bottom:8px;font-style:italic;color:#1e293b">
                  «${__cliCtx.e(c.soloSample)}»
                </div>` : ''}

                ${(c.signatureTags || []).length ? `<div class="row" style="gap:5px;flex-wrap:wrap">
                  ${c.signatureTags.map((tg: any) => `<span class="tag" style="background:#fff;font-size:11.5px">#${__cliCtx.e(tg)}</span>`).join('')}
                </div>` : ''}
              </div>

              <div class="row sp" style="padding-top:8px;border-top:1px solid var(--line);gap:8px;flex-wrap:wrap">
                <div class="small muted">
                  ${c.canLead ? `<b>${leadList.length}</b> осн.` : ''}${c.canLead && c.canCo ? ' · ' : ''}${c.canCo ? `<b>${coList.length}</b> 2-й голос` : ''}${doneCount > 0 ? ` · сыграно ${doneCount}` : ''}
                </div>
                <button type="button" class="btn alt sm" data-comm-matches="${__cliCtx.e(c.id)}">📋 Матчи в сезоне (${leadList.length + coList.length})</button>
              </div>
            </div>`;
        }).join('')}
      </div>`;

      cardsWrap.querySelectorAll('[data-comm-matches]').forEach((btn: any) => {
        btn.onclick = () => {
          const comm = byId[btn.dataset.commMatches];
          if (comm) openCommMatchesModal(comm);
        };
      });
    };

    ab.querySelectorAll('[data-ctier]').forEach((btn: any) => {
      btn.onclick = () => {
        window._commTierFilter = btn.dataset.ctier;
        ab.querySelectorAll('[data-ctier]').forEach((b: any) => b.classList.toggle('alt', b.dataset.ctier !== window._commTierFilter));
        renderCommentatorCards();
      };
    });
    const commSearchInp = __cliCtx.$('#comm_search_inp');
    if (commSearchInp) {
      commSearchInp.oninput = () => {
        window._commSearch = commSearchInp.value;
        renderCommentatorCards();
      };
    }
    renderCommentatorCards();

    const cmCompSel = __cliCtx.$('#cm_match_comp');
    const cmMatchSel = __cliCtx.$('#cm_match_sel');
    const cmPreview = __cliCtx.$('#cm_match_preview');
    const renderCmPreview = () => {
      const fxObj = seasonFixtures.find((x: any) => x.id === cmMatchSel.value);
      if (!fxObj) { cmPreview.innerHTML = ''; return; }
      const b = fxObj.commentator;
      if (!b) {
        cmPreview.innerHTML = 'Кабина: <i>Автовыбор</i>';
        return;
      }
      cmPreview.innerHTML = `Текущая кабина: <b>${__cliCtx.e(b.label)}</b>` +
        (b.roleTitle ? ` · ${__cliCtx.e(b.roleTitle)}` : '') +
        (b.assignmentReason ? ` <span class="muted">(${__cliCtx.e(b.assignmentReason)})</span>` : '');
    };
    const fillCmMatches = () => {
      const compVal = cmCompSel.value;
      const fxList = seasonFixtures.filter((x: any) => compVal === 'all' || x.comp === compVal).sort((a: any, b: any) => {
        const aDone = a.status === 'done' ? 1 : 0;
        const bDone = b.status === 'done' ? 1 : 0;
        if (aDone !== bDone) return aDone - bDone;
        return String(a.date || '').localeCompare(String(b.date || '')) || (Number(a.round || 0) - Number(b.round || 0));
      });
      if (!fxList.length) {
        cmMatchSel.innerHTML = '<option value="">Нет матчей в выбранном турнире</option>';
        cmPreview.innerHTML = '';
        return;
      }
      const prev = cmMatchSel.value;
      cmMatchSel.innerHTML = fxList.map((x: any) => {
        const sc = x.status === 'done' ? ` (${x.hg}:${x.ag})` : (x.status === 'live' ? ' [LIVE]' : '');
        const lbl = x.label || __cliCtx.compName(x.comp);
        return `<option value="${__cliCtx.e(x.id)}">${__cliCtx.e(lbl)} · ${__cliCtx.e(x.homeName || __cliCtx.teamName(x.home))} — ${__cliCtx.e(x.awayName || __cliCtx.teamName(x.away))}${sc}</option>`;
      }).join('');
      if (prev && fxList.some((x: any) => x.id === prev)) cmMatchSel.value = prev;
      renderCmPreview();
    };
    cmCompSel.onchange = fillCmMatches;
    cmMatchSel.onchange = renderCmPreview;
    fillCmMatches();
    const cmMatchEditBtn = __cliCtx.$('#cm_match_edit_btn');
    if (cmMatchEditBtn) cmMatchEditBtn.onclick = () => {
      const fxObj = seasonFixtures.find((x: any) => x.id === cmMatchSel.value);
      if (!fxObj) return __cliCtx.toast('Выберите матч');
      window.openMatchCommentatorModal?.(fxObj, () => re());
    };
  }
  else if (__cliCtx.AT === 'coaches') {
    const [cData, crData] = await Promise.all([
      __cliCtx.api('/admin/coaches'),
      __cliCtx.api('/admin/coach-requests').catch(() => ({ pending: [], history: [] }))
    ]);
    if (__cliCtx.AT !== 'coaches' || !isAlive()) return;
    const allStaff = cData.staff || cData.coaches || [];
    const pendingCoachReqs = crData.pending || [];
    const historyCoachReqs = crData.history || [];
    window._stfRole = window._stfRole || 'all';
    window._stfClub = window._stfClub || 'all';
    window._stfQuery = window._stfQuery || '';

    const roleIcons: Record<string, any> = { head: '👔', assistant: '📋', gk: '🧤', fitness: '⚡', set_pieces: '🚩', attack: '🎯', doctor: '🩺' };
    const roleTitles: Record<string, any> = {
      head: 'Главный тренер',
      assistant: 'Ассистент тренера',
      gk: 'Тренер вратарей',
      fitness: 'Тренер по физподготовке',
      set_pieces: 'Тренер по стандартам',
      attack: 'Тренер нападающих / аналитик',
      doctor: 'Главный врач клуба'
    };

    const cntRole = (r: any) => allStaff.filter((s: any) => s.role === r).length;
    const q = (window._stfQuery || '').toLowerCase().trim();
    const filteredStaff = allStaff.filter((s: any) => {
      if (window._stfRole !== 'all' && s.role !== window._stfRole) return false;
      if (window._stfClub === 'free' && s.teamId) return false;
      if (window._stfClub !== 'all' && window._stfClub !== 'free' && s.teamId !== window._stfClub) return false;
      if (q) {
        const text = `${s.name} ${s.specialty || ''} ${s.bio || ''} ${s.teamName || ''} ${s.nationality || ''}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });

    const coachReqCard = (r: any) => `
      <div style="padding:10px 12px;border:1px solid #fcd34d;background:#fffbeb;border-radius:8px;margin-top:8px" data-creq="${__cliCtx.e(r.id)}">
        <div class="row sp" style="gap:8px;flex-wrap:wrap;align-items:center">
          <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
            ${r.clubLogo ? `<img class="t-logo sm" src="${r.clubLogo}" alt="">` : ''}
            <b>${__cliCtx.e(r.clubName)}</b>
            <span class="muted small">→ на должность «${__cliCtx.e(r.roleTitle || 'Главный тренер')}»:</span>
            <b style="font-size:15px;color:#0f172a">${__cliCtx.e(r.name)}</b>
            ${r.age ? `<span class="tag">${r.age} л.</span>` : ''}
            ${r.nationality ? `<span class="tag">${__cliCtx.e(r.nationality)}</span>` : ''}
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            <input class="creq-reason" placeholder="Причина отказа (если отклонить)" style="width:190px;font-size:12px">
            <button class="btn sm creq-ok">✅ Одобрить замену</button>
            <button class="btn sm warn creq-no">❌ Отклонить</button>
          </div>
        </div>
        <div class="small muted" style="margin-top:4px">
          Текущий специалист: <b>${__cliCtx.e(r.currentCoachName || 'Не назначен')}</b> (остаётся до одобрения)${r.createdAt ? ' · подано: ' + __cliCtx.e(new Date(r.createdAt).toLocaleString('ru-RU')) : ''}
        </div>
        ${r.brief ? `<div class="small" style="margin-top:4px;color:#475569">📝 Комментарий клуба: ${__cliCtx.e(r.brief)}</div>` : ''}
      </div>`;

    ab.innerHTML = `
      <div class="panel" style="${pendingCoachReqs.length ? 'border:1px solid #f59e0b' : ''}">
        <div class="row sp" style="gap:8px;flex-wrap:wrap;align-items:center">
          <div>
            <h3 style="margin:0">👔 Заявки на замену тренеров и штаба${pendingCoachReqs.length ? ` (${pendingCoachReqs.length})` : ''}</h3>
            <p class="muted small" style="margin:4px 0 0">Клубы не могут заменить действующего тренера или специалиста штаба без одобрения администратора — пока заявка не одобрена, в команде остаётся текущий специалист. Нового специалиста клуб может добавить сам только на вакантную должность.</p>
          </div>
        </div>
        ${pendingCoachReqs.length
          ? pendingCoachReqs.map(coachReqCard).join('')
          : '<p class="muted small" style="margin:8px 0 0">Новых заявок на замену нет.</p>'}
        ${historyCoachReqs.length ? `
        <details style="margin-top:10px">
          <summary class="small muted" style="cursor:pointer">История решений по заменам (${historyCoachReqs.length})</summary>
          <div style="margin-top:6px">
            ${historyCoachReqs.map((r: any) => `<div class="small" style="padding:5px 0;border-top:1px dashed var(--line)">
              ${r.status === 'approved' ? '✅' : r.status === 'cancelled' ? '↩' : '❌'}
              <b>${__cliCtx.e(r.clubName)}</b> (${__cliCtx.e(r.roleTitle || 'Главный тренер')}): ${__cliCtx.e(r.prevName || '—')} → <b>${__cliCtx.e(r.name)}</b>
              <span class="muted">(${r.status === 'approved' ? 'одобрено' : r.status === 'cancelled' ? 'отозвано' : 'отклонено'}${r.rejectReason ? ': ' + __cliCtx.e(r.rejectReason) : ''})</span>
            </div>`).join('')}
          </div>
        </details>` : ''}
      </div>
      <div class="panel">
        <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:12px">
          <div>
            <h3 style="margin:0">Тренеры и тренерский штаб клубов</h3>
            <p class="muted small" style="margin:4px 0 0">Управление главными тренерами, ассистентами, тренерами вратарей, специалистами по физподготовке и врачами.</p>
          </div>
          <div class="row" style="gap:8px">
            <span class="tag">Всего в базе: <b>${allStaff.length}</b></span>
            <span class="tag" style="background:#e0f2fe;color:#0369a1">Главных: <b>${cntRole('head')}</b></span>
            <span class="tag" style="background:#ecfdf5;color:#047857">Штаб: <b>${allStaff.length - cntRole('head') - cntRole('doctor')}</b></span>
            <span class="tag" style="background:#fee2e2;color:#b91c1c">Врачи: <b>${cntRole('doctor')}</b></span>
            ${allStaff.some((x: any) => x.pending) ? `<button class="btn sm" id="stf_all_portraits" title="Нейросеть составит портреты всем, кого клубы назначили и кто ещё без портрета">🎨 Портреты ожидающим (${allStaff.filter((x: any) => x.pending).length})</button>` : ''}
          </div>
        </div>

        <div class="filter-pills">
          <button class="pill-btn ${window._stfRole === 'all' ? 'active' : ''}" data-stf-role="all">Все должности (${allStaff.length})</button>
          <button class="pill-btn ${window._stfRole === 'head' ? 'active' : ''}" data-stf-role="head">👔 Главные тренеры (${cntRole('head')})</button>
          <button class="pill-btn ${window._stfRole === 'assistant' ? 'active' : ''}" data-stf-role="assistant">📋 Ассистенты (${cntRole('assistant')})</button>
          <button class="pill-btn ${window._stfRole === 'gk' ? 'active' : ''}" data-stf-role="gk">🧤 Тренеры вратарей (${cntRole('gk')})</button>
          <button class="pill-btn ${window._stfRole === 'fitness' ? 'active' : ''}" data-stf-role="fitness">⚡ Физподготовка (${cntRole('fitness')})</button>
          <button class="pill-btn ${window._stfRole === 'set_pieces' ? 'active' : ''}" data-stf-role="set_pieces">🚩 Стандарты (${cntRole('set_pieces')})</button>
          <button class="pill-btn ${window._stfRole === 'attack' ? 'active' : ''}" data-stf-role="attack">🎯 Атака / Аналитики (${cntRole('attack')})</button>
          <button class="pill-btn ${window._stfRole === 'doctor' ? 'active' : ''}" data-stf-role="doctor">🩺 Врачи (${cntRole('doctor')})</button>
        </div>

        <div class="row" style="gap:10px;flex-wrap:wrap">
          <div style="flex:2;min-width:240px">
            <input id="stf_q" placeholder="🔍 Поиск по ФИО, клубу, специализации..." value="${__cliCtx.e(window._stfQuery)}" style="width:100%">
          </div>
          <div style="flex:1;min-width:200px">
            <select id="stf_club_filter" style="width:100%">
              <option value="all">Все клубы (${T.length})</option>
              <option value="free" ${window._stfClub === 'free' ? 'selected' : ''}>— Без клуба —</option>
              ${T.map((t: any) => `<option value="${t.id}" ${window._stfClub === t.id ? 'selected' : ''}>${__cliCtx.e(t.name)} (${__cliCtx.e(__cliCtx.compName(t.comp))})</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="panel">
        <h4 style="margin:0 0 10px">➕ Добавить специалиста в штаб</h4>
        <div class="row" style="gap:8px;flex-wrap:wrap;align-items:flex-end">
          <div style="flex:1.2;min-width:180px">
            <label class="small muted">Должность в штабе</label>
            <select id="stf_new_role" style="width:100%">
              <option value="head">👔 Главный тренер</option>
              <option value="assistant">📋 Ассистент / Старший тренер</option>
              <option value="gk">🧤 Тренер вратарей</option>
              <option value="fitness">⚡ Тренер по физподготовке</option>
              <option value="set_pieces">🚩 Тренер по стандартам</option>
              <option value="attack">🎯 Тренер нападающих / аналитик</option>
              <option value="doctor">🩺 Главный врач клуба</option>
            </select>
          </div>
          <div style="flex:2;min-width:200px">
            <label class="small muted">ФИО специалиста</label>
            <input id="stf_new_name" placeholder="Напр. Валерий Карпин или Иван Карминати" style="width:100%">
          </div>
          <div style="flex:1.5;min-width:160px">
            <label class="small muted">Клуб</label>
            <select id="stf_new_team" style="width:100%">
              <option value="">— Без клуба —</option>
              ${T.map((t: any) => `<option value="${t.id}">${__cliCtx.e(t.name)}</option>`).join('')}
            </select>
          </div>
          <div style="flex:0.8;min-width:80px">
            <label class="small muted">Возраст</label>
            <input id="stf_new_age" type="number" value="" placeholder="Опц." min="25" max="85" style="width:100%">
          </div>
          <div style="flex:1;min-width:110px">
            <label class="small muted">Гражданство</label>
            <input id="stf_new_nat" value="" placeholder="Напр. Россия" style="width:100%">
          </div>
          <div class="row" style="gap:6px;margin-top:4px">
            <button class="btn" id="stf_btn_ai" title="Нейросеть найдёт реальные данные и составит честный профиль без прикрас">Создать профиль (ИИ)</button>
            <button class="btn alt" id="stf_btn_man">Добавить вручную</button>
          </div>
        </div>
      </div>

      <div class="panel wrap">
        <div class="row sp" style="margin-bottom:12px">
          <h3 style="margin:0">Список специалистов (${filteredStaff.length})</h3>
          ${(window._stfRole !== 'all' || window._stfClub !== 'all' || window._stfQuery) ? `<button class="btn sm alt" id="stf_reset">Сбросить фильтры</button>` : ''}
        </div>
        <table>
          <thead>
            <tr>
              <th class="l" style="width:140px">Должность</th>
              <th class="l">Специалист и профиль</th>
              <th>Возраст</th>
              <th class="l">Гражданство</th>
              <th class="l" style="width:230px">Клуб</th>
              <th style="width:110px">Действия</th>
            </tr>
          </thead>
          <tbody>
            ${filteredStaff.length ? filteredStaff.map((c: any) => `<tr>
              <td class="l">
                <span class="staff-role-badge ${c.role || 'head'}">
                  ${roleIcons[c.role] || '👔'} ${__cliCtx.e(c.roleTitle || roleTitles[c.role] || 'Тренер')}
                </span>
                ${c.role === 'head' && c.favoriteFormation ? `<div class="small muted" style="margin-top:4px">Схема: <b>${__cliCtx.e(c.favoriteFormation)}</b></div>` : ''}
              </td>
              <td class="l">
                <div style="font-weight:700;font-size:14.5px;color:var(--ink)">${__cliCtx.e(c.name)}</div>
                ${c.specialty ? `<div class="small" style="color:var(--deep);font-weight:600;margin-top:2px">${__cliCtx.e(c.specialty)}</div>` : ''}
                ${c.pending ? `<div class="small" style="margin-top:3px"><span class="tag" style="background:#fef9c3;color:#854d0e;border-color:#fde047">ждёт портрета ИИ</span></div>` : (c.portraitStatus === 'not_found' ? `<div class="small" style="margin-top:3px"><span class="tag" style="background:#fef2f2;color:#991b1b;border-color:#fca5a5">не найден в ИИ — заполните вручную</span></div>` : '')}
                ${c.brief ? `<div class="small" style="white-space:normal;max-width:340px;line-height:1.35;margin-top:3px;color:#475569">📝 От клуба: ${__cliCtx.e(c.brief)}</div>` : ''}
                ${c.bio ? `<div class="muted small" style="white-space:normal;max-width:340px;line-height:1.35;margin-top:3px">${__cliCtx.e(c.bio)}</div>` : ''}
              </td>
              <td><b>${c.age || '—'}</b></td>
              <td class="l">${__cliCtx.e(c.nationality || c.nat || '—')}</td>
              <td class="l">
                <div class="row" style="gap:6px">
                  <select class="ch_tm" data-cid="${c.id}" style="max-width:160px;font-size:12px">
                    <option value="">— Без клуба —</option>
                    ${T.map((t: any) => `<option value="${t.id}" ${c.teamId === t.id ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}
                  </select>
                  <button class="btn sm" data-ch-save="${c.id}" title="Сохранить назначение клуба">✓</button>
                </div>
              </td>
              <td>
                <div class="row" style="gap:6px;justify-content:center">
                  <button class="btn sm ${c.pending ? '' : 'alt'}" data-stf-portrait="${c.id}" title="Составить портрет через нейросеть">🎨</button>
                  <button class="btn sm alt" data-stf-edit="${c.id}" title="Редактировать специалиста">✏️</button>
                  <button class="btn sm warn" data-stf-del="${c.id}" title="Удалить из штаба">✕</button>
                </div>
              </td>
            </tr>`).join('') : '<tr><td colspan="6" class="empty">По заданным фильтрам специалисты не найдены.</td></tr>'}
          </tbody>
        </table>
      </div>`;

    // Обработчики фильтров
    ab.querySelectorAll('[data-stf-role]').forEach((b: any) => b.onclick = () => {
      window._stfRole = b.dataset.stfRole;
      re();
    });
    const stfClubFilter = ab.querySelector('#stf_club_filter') || __cliCtx.$('#stf_club_filter');
    if (stfClubFilter) {
      stfClubFilter.onchange = (ev: any) => {
        window._stfClub = ev.target.value;
        re();
      };
    }
    const stfQ = ab.querySelector('#stf_q') || __cliCtx.$('#stf_q');
    if (stfQ) {
      stfQ.oninput = (ev: any) => {
        window._stfQuery = ev.target.value;
      };
      stfQ.onkeydown = (ev: any) => {
        if (ev.key === 'Enter') re();
      };
    }
    const stfReset = ab.querySelector('#stf_reset') || __cliCtx.$('#stf_reset');
    if (stfReset) {
      stfReset.onclick = () => {
        window._stfRole = 'all';
        window._stfClub = 'all';
        window._stfQuery = '';
        re();
      };
    }

    // Добавление специалиста (ИИ)
    const stfBtnAi = ab.querySelector('#stf_btn_ai') || __cliCtx.$('#stf_btn_ai');
    if (stfBtnAi) {
      stfBtnAi.onclick = async () => {
        const name = (ab.querySelector('#stf_new_name')?.value || __cliCtx.$('#stf_new_name')?.value || '').trim();
        if (!name) return __cliCtx.toast('Укажите ФИО специалиста', true);
        const role = ab.querySelector('#stf_new_role')?.value || __cliCtx.$('#stf_new_role')?.value || 'assistant';
        const teamId = ab.querySelector('#stf_new_team')?.value || __cliCtx.$('#stf_new_team')?.value || '';
        const ageRaw = Number(ab.querySelector('#stf_new_age')?.value || __cliCtx.$('#stf_new_age')?.value);
        const age = ageRaw >= 25 && ageRaw <= 85 ? Math.round(ageRaw) : undefined;
        const nationality = (ab.querySelector('#stf_new_nat')?.value || __cliCtx.$('#stf_new_nat')?.value || '').trim();
        stfBtnAi.disabled = true;
        const oldTxt = stfBtnAi.textContent;
        stfBtnAi.textContent = 'Ищу реальные данные…';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/coach', { name, role, teamId, age, nationality, mode: 'ai' }), 'Реальный профиль сформирован нейросетью');
        stfBtnAi.disabled = false;
        stfBtnAi.textContent = oldTxt;
        if (r) re();
      };
    }

    // Добавление специалиста (Вручную)
    const stfBtnMan = ab.querySelector('#stf_btn_man') || __cliCtx.$('#stf_btn_man');
    if (stfBtnMan) {
      stfBtnMan.onclick = async () => {
        const name = (ab.querySelector('#stf_new_name')?.value || __cliCtx.$('#stf_new_name')?.value || '').trim();
        if (!name) return __cliCtx.toast('Укажите ФИО специалиста', true);
        const role = ab.querySelector('#stf_new_role')?.value || __cliCtx.$('#stf_new_role')?.value || 'assistant';
        const teamId = ab.querySelector('#stf_new_team')?.value || __cliCtx.$('#stf_new_team')?.value || '';
        const ageRaw = Number(ab.querySelector('#stf_new_age')?.value || __cliCtx.$('#stf_new_age')?.value);
        const age = ageRaw >= 25 && ageRaw <= 85 ? Math.round(ageRaw) : undefined;
        const nationality = (ab.querySelector('#stf_new_nat')?.value || __cliCtx.$('#stf_new_nat')?.value || '').trim();
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/coach', { name, role, teamId, age, nationality, bio: '', mode: 'manual' }), 'Специалист добавлен');
        if (r) re();
      };
    }

    // Портрет ИИ: одному и всем ожидающим
    ab.querySelectorAll('[data-stf-portrait]').forEach((b: any) => b.onclick = async () => {
      const oldTxt = b.textContent;
      b.disabled = true;
      b.textContent = '…';
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/staff/portrait', { id: b.dataset.stfPortrait }), 'Портрет готов');
      if (r) re();
      else { b.disabled = false; b.textContent = oldTxt; re(); }
    });
    __cliCtx.$('#stf_all_portraits') && (__cliCtx.$('#stf_all_portraits').onclick = async (ev: any) => {
      ev.target.disabled = true;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/staff/portraits-all', {}));
      if (r) { __cliCtx.toast(`Портретов готово: ${r.updated}${r.notFound ? `, не найдено в ИИ: ${r.notFound}` : ''}${r.failed ? `, не вышло: ${r.failed}` : ''}${r.left ? `, осталось: ${r.left} (нажмите ещё раз)` : ''}`); re(); } else ev.target.disabled = false;
    });

    // Одобрение / отклонение заявок на смену главного тренера
    ab.querySelectorAll('[data-creq]').forEach((box: any) => {
      const requestId = box.dataset.creq;
      const send = (action: any) => async () => {
        const reason = box.querySelector('.creq-reason')?.value.trim() || '';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/coach-request/respond', { requestId, action, reason }), (res: any) => res.message || (action === 'approve' ? 'Замена одобрена' : 'Заявка отклонена'));
        if (r) re();
      };
      box.querySelector('.creq-ok').onclick = send('approve');
      box.querySelector('.creq-no').onclick = send('reject');
    });

    // Быстрое назначение клуба
    ab.querySelectorAll('[data-ch-save]').forEach((b: any) => b.onclick = async () => {
      const cid = b.dataset.chSave;
      const sel = ab.querySelector(`.ch_tm[data-cid="${cid}"]`);
      await __cliCtx.act(() => __cliCtx.api('/admin/coach/assign', { coachId: cid, teamId: sel?.value || '' }), 'Клуб обновлён');
      re();
    });

    // Редактирование специалиста
    ab.querySelectorAll('[data-stf-edit]').forEach((b: any) => b.onclick = () => {
      const s = allStaff.find((x: any) => x.id === b.dataset.stfEdit);
      if (!s) return;
      const m = __cliCtx.modal(`
        <h3>Редактировать специалиста</h3>
        <label>Должность в штабе</label>
        <select id="ed_stf_role" style="width:100%;margin-bottom:8px">
          <option value="head" ${s.role === 'head' ? 'selected' : ''}>👔 Главный тренер</option>
          <option value="assistant" ${s.role === 'assistant' ? 'selected' : ''}>📋 Ассистент / Старший тренер</option>
          <option value="gk" ${s.role === 'gk' ? 'selected' : ''}>🧤 Тренер вратарей</option>
          <option value="fitness" ${s.role === 'fitness' ? 'selected' : ''}>⚡ Тренер по физподготовке</option>
          <option value="set_pieces" ${s.role === 'set_pieces' ? 'selected' : ''}>🚩 Тренер по стандартам</option>
          <option value="attack" ${s.role === 'attack' ? 'selected' : ''}>🎯 Тренер нападающих / аналитик</option>
          <option value="doctor" ${s.role === 'doctor' ? 'selected' : ''}>🩺 Главный врач клуба</option>
        </select>
        <label>ФИО</label>
        <input id="ed_stf_name" value="${__cliCtx.e(s.name)}" style="width:100%;margin-bottom:8px">
        <div class="row" style="gap:8px;margin-bottom:8px">
          <div style="flex:1">
            <label>Клуб</label>
            <select id="ed_stf_team" style="width:100%">
              <option value="">— Без клуба —</option>
              ${T.map((t: any) => `<option value="${t.id}" ${s.teamId === t.id ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}
            </select>
          </div>
          <div style="flex:0.6">
            <label>Возраст</label>
            <input id="ed_stf_age" type="number" value="${s.age || ''}" placeholder="Опц." style="width:100%">
          </div>
          <div style="flex:1">
            <label>Гражданство</label>
            <input id="ed_stf_nat" value="${__cliCtx.e(s.nationality || s.nat || '')}" placeholder="Напр. Россия" style="width:100%">
          </div>
        </div>
        ${s.role === 'head' ? `
        <label>Любимая тактическая схема</label>
        <input id="ed_stf_fm" value="${__cliCtx.e(s.favoriteFormation || '')}" placeholder="Напр. 4-3-3" style="width:100%;margin-bottom:8px">` : ''}
        <label>Специализация в штабе</label>
        <input id="ed_stf_spec" value="${__cliCtx.e(s.specialty || '')}" placeholder="Напр. Подготовка вратарей к пенальти" style="width:100%;margin-bottom:8px">
        <label>Биография и опыт работы</label>
        <textarea id="ed_stf_bio" style="width:100%;min-height:90px">${__cliCtx.e(s.bio || '')}</textarea>
        <div class="row" style="margin-top:14px;gap:8px">
          <button class="btn" id="ed_stf_save">Сохранить изменения</button>
          <button class="btn alt" id="ed_stf_cancel">Отмена</button>
        </div>
      `, (m: any) => {
        m.querySelector('#ed_stf_cancel').onclick = () => m.remove();
        m.querySelector('#ed_stf_save').onclick = async () => {
          const name = m.querySelector('#ed_stf_name').value.trim();
          if (!name) return __cliCtx.toast('Укажите ФИО', true);
          const role = m.querySelector('#ed_stf_role').value;
          const teamId = m.querySelector('#ed_stf_team').value;
          const age = Number(m.querySelector('#ed_stf_age').value) || s.age;
          const nationality = m.querySelector('#ed_stf_nat').value.trim();
          const favoriteFormation = m.querySelector('#ed_stf_fm')?.value.trim();
          const specialty = m.querySelector('#ed_stf_spec').value.trim();
          const bio = m.querySelector('#ed_stf_bio').value.trim();
          const res = await __cliCtx.act(() => __cliCtx.api('/admin/coach/update', { id: s.id, name, role, teamId, age, nationality, favoriteFormation, specialty, bio }), 'Профиль сохранён');
          if (res) {
            m.remove();
            re();
          }
        };
      });
    });

    // Удаление специалиста
    ab.querySelectorAll('[data-stf-del]').forEach((b: any) => b.onclick = async () => {
      const s = allStaff.find((x: any) => x.id === b.dataset.stfDel);
      if (!s) return;
      const res = await __cliCtx.act(() => __cliCtx.api('/admin/coach/delete', { id: s.id }), 'Специалист удалён');
      if (res) re();
    });
  }
  else if (__cliCtx.AT === 'tournaments') {
    const campsExt = await __cliCtx.ensureCamps();
    if (!isAlive()) return;
    await campsExt.renderAdminTournamentsTab(ab, {
      api: __cliCtx.api,
      act: __cliCtx.act,
      e: __cliCtx.e,
      fmtD: __cliCtx.fmtD,
      teamLogo: __cliCtx.teamLogo,
      teamName: __cliCtx.teamName,
      toast: __cliCtx.toast,
      campsTabEnabled: !!ov?.settings?.campsTabEnabled,
      seasonBreak: ov?.seasonBreak,
      onStartSeasonBreak: (tp: any) => __cliCtx.openStartSeasonBreakModal(tp, ov?.seasonBreak, async () => {
        try { __cliCtx.S.st = await __cliCtx.api('/state'); __cliCtx.drawChrome(); } catch {}
        return re();
      }),
      onEndSeasonBreak: () => __cliCtx.openEndSeasonBreakModal(ov?.seasonBreak, async () => {
        try { __cliCtx.S.st = await __cliCtx.api('/state'); __cliCtx.drawChrome(); } catch {}
        return re();
      }),
      getTeams: () => T,
      refreshAdmin: async () => {
        try { __cliCtx.S.st = await __cliCtx.api('/state'); __cliCtx.drawChrome(); } catch {}
        return re();
      }
    });
  }
  else if (__cliCtx.AT === 'transfers') {
    const [compData, trqData, plData] = await Promise.all([
      __cliCtx.api('/admin/transfers/competitions').catch(() => ({ competitions: [] })),
      __cliCtx.api('/admin/transfer-requests'),
      __cliCtx.api('/admin/players?q=')
    ]);
    if (__cliCtx.AT !== 'transfers' || !isAlive()) return;
    const competitions = compData.competitions || [];
    const groups = trqData.groups || [];
    const allPlayers = (Array.isArray(plData) ? plData : (plData?.players || [])).slice().sort((a: any, b: any) => __cliCtx.RU_COLLATOR.compare(a.name || '', b.name || ''));

    const competitionsHtml = competitions.length ? `
      <div class="panel" style="background:linear-gradient(135deg, #1e1b4b, #312e81);color:#fff;border-radius:12px;padding:16px;margin-bottom:16px;box-shadow:0 8px 24px rgba(49,46,129,0.25)">
        <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px">
          <div>
            <h3 style="margin:0;color:#f8fafc;display:flex;align-items:center;gap:8px;font-size:18px">
              <span>🔥 Конкуренция за игроков</span>
              <span style="background:#ef4444;color:#fff;border-radius:999px;padding:2px 8px;font-size:12px;font-weight:700">${competitions.length}</span>
            </h3>
            <p style="margin:4px 0 0;font-size:13px;color:#c7d2fe;line-height:1.4">
              Сразу несколько клубов сделали предложения по одному футболисту. Клуб с максимальным финансовым предложением отмечен короной 👑. ИИ анализирует все предложения от лица игрока и определяет его выбор!
            </p>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px">
          ${competitions.map((c: any) => `
            <div class="panel" style="background:#ffffff;color:#0f172a;border-radius:10px;padding:14px;border:1px solid #c7d2fe">
              <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px">
                <div class="row" style="gap:8px;align-items:center">
                  <span class="tag" style="background:#4338ca;color:#fff;font-weight:700">${__cliCtx.e(c.pos)}</span>
                  <b style="font-size:17px;color:#1e1b4b">${__cliCtx.e(c.playerName)}</b>
                  <span class="muted small">${c.age ? c.age + ' лет' : ''}</span>
                  <span class="tag" style="background:#f1f5f9;color:#334155">${c.type === 'league' ? 'Чемпионат РПЛ' : 'Трансфер из Европы'} (${__cliCtx.e(c.currentClub)})</span>
                </div>
                <div style="background:#fef9c3;border:1.5px solid #facc15;padding:4px 10px;border-radius:6px;font-size:13px;color:#854d0e;font-weight:800">
                  👑 Лидер по сумме: «${__cliCtx.e(c.financialLeaderName)}» (${__cliCtx.e(c.financialLeaderFee)})
                </div>
              </div>

              <div style="margin:8px 0">
                <div class="small muted" style="font-weight:700;margin-bottom:6px">Конкурирующие предложения клубов:</div>
                <div style="display:flex;flex-direction:column;gap:6px">
                  ${c.offers.map((o: any, idx: any) => `
                    <div class="row sp" style="padding:6px 10px;background:${o.isLeader ? '#fefce8' : '#f8fafc'};border:1px solid ${o.isLeader ? '#fde047' : '#e2e8f0'};border-radius:6px;flex-wrap:wrap;gap:8px;align-items:center">
                      <div class="row" style="gap:8px;align-items:center">
                        <span class="muted small" style="font-weight:700;width:18px">${idx + 1}.</span>
                        ${o.clubLogo ? `<img class="t-logo sm" src="${o.clubLogo}" alt="" style="width:20px;height:20px">` : ''}
                        <b style="font-size:14px">${__cliCtx.e(o.clubName)}</b>
                        <span class="tag" style="background:#f1f5f9;font-weight:700">${__cliCtx.e(o.fee)}</span>
                        <span class="muted small">(${o.type === 'loan' ? 'Аренда' : o.type === 'exchange' ? '🔄 Обмен' : 'Выкуп'})</span>
                        ${o.exchangePlayerName ? `<span class="tag sm" style="background:#f5f3ff;color:#6b21a8">+ Обмен на ${__cliCtx.e(o.exchangePlayerName)}</span>` : ''}
                        ${o.isLeader ? '<span class="tag sm" style="background:#facc15;color:#713f12;font-weight:800">👑 Максимальная сумма</span>' : ''}
                      </div>
                      <div class="row" style="gap:6px;align-items:center">
                        <span class="muted small">Бюджет: €${(o.clubBudget / 1_000_000).toFixed(1)}M</span>
                        ${c.type === 'league' ? `
                          <button class="btn sm" data-adm-approve="${o.transferId}" style="background:#166534;color:#fff;font-size:11.5px;padding:3px 8px">Одобрить эту сделку ✅</button>
                        ` : `
                          <button class="btn sm" data-trq-ok="${o.requestId}" style="background:#166534;color:#fff;font-size:11.5px;padding:3px 8px">Одобрить эту сделку ✅</button>
                        `}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="row sp" style="margin-top:10px;padding-top:8px;border-top:1px dashed #cbd5e1;align-items:center;flex-wrap:wrap;gap:8px">
                <button class="btn sm" data-comp-ai="${c.id}" data-type="${c.type}" data-pid="${c.pid || ''}" data-key="${c.nameKey || ''}" style="background:#4f46e5;color:#fff;display:flex;align-items:center;gap:6px">
                  🤖 Спросить у ИИ: Анализ всех предложений и выбор игрока
                </button>
                <span class="muted small">При одобрении одной сделки остальные заявки на игрока отклоняются автоматически</span>
              </div>

              <div id="ai_comp_${c.id}">${__cliCtx.renderCompetitionAiBlock(c.aiVerdict)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    ` : '';

    const admTw = ov.transferWindow || { isOpen: true, canEdit: true, inGracePeriod: false, currentRound: 0, label: 'Трансферное окно открыто', reason: '' };
    const twBg = admTw.isOpen ? '#f0fdf4' : (admTw.inGracePeriod ? '#fffbeb' : '#fef2f2');
    const twBorder = admTw.isOpen ? '#86efac' : (admTw.inGracePeriod ? '#fcd34d' : '#fca5a5');
    ab.innerHTML = `
      <div class="panel" style="background:${twBg};border:1.5px solid ${twBorder};margin-bottom:14px">
        <div class="row sp" style="flex-wrap:wrap;gap:10px;align-items:center">
          <div>
            <div style="font-weight:800;font-size:15px">🪟 Трансферное окно и окно заявки на сезон</div>
            <div class="small muted" style="margin-top:3px">Статус: <b>${__cliCtx.e(admTw.label)}</b> · Текущий тур РПЛ: <b>${admTw.currentRound || 0}</b>. После закрытия окна клубы могут менять заявку ещё в течение 2 туров.</div>
          </div>
          <div class="row" style="gap:8px">
            <button class="btn sm" id="tw_open" style="background:#15803d;color:#fff" ${admTw.isOpen ? 'disabled' : ''}>🟢 Открыть трансферное окно</button>
            <button class="btn sm alt" id="tw_close" ${!admTw.isOpen ? 'disabled' : ''}>🔒 Закрыть трансферное окно</button>
          </div>
        </div>
      </div>
      <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:14px;background:#fef2f2;border:1.5px solid #fca5a5;padding:12px 14px;border-radius:8px">
        <div>
          <div style="font-weight:800;color:#991b1b;font-size:15px">Очистка трансферных предложений</div>
          <div class="small" style="color:#7f1d1d;margin-top:2px">Удаляет все заявки на трансферы из Европы, предложения за рубеж и неподтверждённые предложения между клубами. История проведённых трансферов остаётся.</div>
        </div>
        <button class="btn sm" id="btn_clear_offers" style="background:#dc2626;color:#fff;font-weight:800">🗑️ Удалить все трансферные предложения</button>
      </div>
      ${competitionsHtml}

      <div class="panel" id="adm_trq_panel">
        <h3>Заявки на трансфер из Европы от клубов (сгруппированы по клубам)</h3>
        <p class="muted small">Каждая заявка содержит параметры, найденные нейросетью. Нажмите «Спросить у ИИ» для отдельной заявки или проверьте все заявки клуба разом.</p>
        <div id="adm_trq_wrap"></div>
      </div>

      <div class="panel" id="adm_fo_panel" style="border:1.5px solid #bfdbfe;background:#f8fbff">
        <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center">
          <div>
            <h3 style="margin:0">🌍 Зарубежные предложения клубам (из Европы и за рубеж)</h3>
            <p class="muted small" style="margin:4px 0 0">Предложения от европейских и зарубежных клубов по игрокам лиги (скаутинг, аренды, продажи) и решения скаутов.</p>
          </div>
          <span class="tag" style="background:#dbeafe;color:#1e40af;font-weight:700">Всего: ${(ov.foreignOffers || []).length}</span>
        </div>
        <div id="adm_fo_wrap" style="margin-top:10px"></div>
      </div>

      <div class="panel">
        <h3>Прямой трансфер игрока (с указанием суммы и сохранением статистики)</h3>
        <p class="muted small">Назначьте трансфер или аренду игрока. Обязательно указывается сумма сделки. Если это трансфер или аренда между клубами РПЛ, запрос поступит и администратору, и владельцу клуба-продавца (сделка состоится только при согласии обоих). Вы также можете провести трансфер принудительно.</p>
        <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end">
          <div style="flex:1 1 420px;min-width:340px;max-width:100%">
            <label class="small muted">Игрок</label>
            <div class="sug" style="margin-bottom:6px">
              <input id="dt_psearch" placeholder="Начните вводить имя или фамилию игрока..." autocomplete="off" style="width:100%;color:#0f172a;background:#fff;font-size:14px">
              <div class="list" id="dt_plist" hidden></div>
            </div>
            <select id="dt_pid" style="width:100%;min-width:340px;font-size:14px;color:#0f172a;background:#fff">
              ${allPlayers.map((p: any) => `<option value="${p.id}">${__cliCtx.e(p.name)} — ${p.pos}, ${__cliCtx.e(p.team || __cliCtx.teamName(p.teamId))}</option>`).join('')}
            </select>
          </div>
          <div style="align-self:center;font-weight:bold;padding-top:14px">→</div>
          <div style="flex:1.5;min-width:180px">
            <label class="small muted">Куда переходит</label>
            <select id="dt_to" style="width:100%">
              ${T.map((t: any) => `<option value="${t.id}">${__cliCtx.e(t.name)} (${t.comp.toUpperCase()})</option>`).join('')}
            </select>
          </div>
          <div style="flex:1.2;min-width:160px">
            <label class="small muted">Тип сделки</label>
            <select id="dt_type" style="width:100%">
              <option value="direct">Прямой трансфер</option>
              <option value="loan_0.5">Аренда (0.5 года)</option>
              <option value="loan_1">Аренда (1 год)</option>
              <option value="loan_1.5">Аренда (1.5 года)</option>
              <option value="loan_2">Аренда (2 года)</option>
              <option value="loan_mandatory_rpl">🛡️ Аренда с обязательным выкупом</option>
            </select>
          </div>
          <div id="dt_loan_until_wrap" style="display:none;flex:1;min-width:165px">
            <label class="small muted" title="Расчёт по игровому времени">Аренда до (игр. время)</label>
            <input type="date" id="dt_loan_until" value="${__cliCtx.defaultLoanUntil('loan_1')}" style="width:100%">
          </div>
          <div style="flex:1.2;min-width:180px">
            <label class="small muted">Sell-on clause (0–90%)</label>
            <div style="display:flex;align-items:center;gap:6px">
              <input type="number" id="dt_sell_on" min="0" max="90" step="1" value="0" placeholder="0-90%" style="width:75px">
              <span class="small muted" style="font-weight:700">%</span>
              <div class="row" style="gap:3px">
                <button type="button" class="btn alt sm" style="padding:2px 6px;font-size:11px" onclick="$('#dt_sell_on').value=15">15%</button>
                <button type="button" class="btn alt sm" style="padding:2px 6px;font-size:11px" onclick="$('#dt_sell_on').value=20">20%</button>
                <button type="button" class="btn alt sm" style="padding:2px 6px;font-size:11px" onclick="$('#dt_sell_on').value=30">30%</button>
              </div>
            </div>
          </div>
          <div style="flex:1.4;min-width:190px">
            <label class="small muted">Сумма сделки (млн €)</label>
            <input id="dt_fee" inputmode="decimal" value="1" placeholder="Напр. 1 (= 1 млн €)" style="width:100%">
            <div id="dt_fee_hint" class="fee-hint"></div>
            ${__cliCtx.feeQuickChipsHtml('dt_fee')}
          </div>
          <div style="flex:2;min-width:240px">
            <label class="small muted">Комментарий к трансферу (необязательно)</label>
            <input id="dt_comment" maxlength="280" placeholder="Пусто = автоматический комментарий (по уровню клубов и роли игрока)" style="width:100%">
          </div>
          <div style="flex:1.4;min-width:180px;align-self:center;padding-top:14px">
            <label style="cursor:pointer;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;margin:0">
              <input type="checkbox" id="dt_force" style="width:auto"> ⚡ Принудительно без ожидания клуба
            </label>
          </div>
          <div style="align-self:center;padding-top:14px">
            <button class="btn" id="dt_go">Оформить сделку</button>
          </div>
        </div>

        <div id="dt_complex_wrap" style="display:none;margin-top:10px;padding:12px 14px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px">
          <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:flex-start">
            <label style="cursor:pointer;display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:700;color:#92400e;margin:0;padding-top:4px">
              <input type="checkbox" id="dt_mandatory_rpl" style="width:auto"> 🛡️ Аренда с обязательным правом выкупа
            </label>
            <div id="dt_buyout_wrap" style="display:flex;flex-direction:column;gap:2px;min-width:170px">
              <div style="display:flex;align-items:center;gap:6px">
                <span class="small muted" style="font-weight:600">Выкуп (млн €):</span>
                <input id="dt_buyout_fee" inputmode="decimal" placeholder="Напр. 1" value="1" style="width:110px;padding:4px 8px;font-size:13px">
              </div>
              <div id="dt_buyout_hint" class="fee-hint"></div>
            </div>
          </div>
          <div style="margin-top:8px">
            <label class="small muted" style="display:block;margin-bottom:4px;font-weight:600;color:#78350f">
              Условие обязательного выкупа (любое условие):
            </label>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <input id="dt_condition" list="dt_cond_presets" placeholder="Введите условие (напр. Сохранение прописки в РПЛ, выход в еврокубки, от 15 матчей...)" value="Сохранение прописки в РПЛ" style="flex:1;min-width:260px;padding:5px 8px;font-size:13px">
              <datalist id="dt_cond_presets">
                <option value="Сохранение прописки в РПЛ">
                <option value="Выход в еврокубки / топ-4">
                <option value="Сыграно от 15 матчей в сезоне">
                <option value="Забито не менее 10 мячей">
                <option value="Безусловный обязательный выкуп по окончании сезона">
              </datalist>
            </div>
            <div class="row" style="gap:4px;margin-top:5px;flex-wrap:wrap">
              <span class="small muted" style="font-size:11px">Пресеты:</span>
              <button type="button" class="btn alt sm" style="padding:1px 6px;font-size:11px" onclick="$('#dt_condition').value='Сохранение прописки в РПЛ'">В РПЛ</button>
              <button type="button" class="btn alt sm" style="padding:1px 6px;font-size:11px" onclick="$('#dt_condition').value='Выход в топ-4'">Топ-4</button>
              <button type="button" class="btn alt sm" style="padding:1px 6px;font-size:11px" onclick="$('#dt_condition').value='Сыграно от 15 матчей'">От 15 матчей</button>
              <button type="button" class="btn alt sm" style="padding:1px 6px;font-size:11px" onclick="$('#dt_condition').value='Безусловный выкуп'">Безусловный</button>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <h3>Проверить состав на реализм (ИИ)</h3>
        <p class="muted small">Нейросеть проверит состав выбранного клуба на реализм (например, наличие нереалистичных суперзвёзд) и укажет, что исправить.</p>
        <div class="row" style="gap:8px">
          <select id="cs_tid" style="flex:1;max-width:280px">
            ${T.map((t: any) => `<option value="${t.id}">${__cliCtx.e(t.name)} (${t.comp.toUpperCase()})</option>`).join('')}
          </select>
          <button class="btn" id="cs_go">Проверить состав</button>
        </div>
        <div id="cs_out" style="margin-top:10px"></div>
      </div>

      <div class="panel" id="adm_rpl_tr_panel">
        <div class="row sp" style="flex-wrap:wrap;gap:8px">
          <div>
            <h3 style="margin:0">Трансферы и переходы РПЛ</h3>
            <p class="muted small" style="margin:4px 0 0">
              Сделки между клубами РПЛ требуют обоюдного согласия: администратора лиги и владельца клуба-продавца. Ниже показано решение клуба, а также доступен совет спортивного ИИ-аналитика. Поддерживаются денежные трансферы, аренды и обмены игроками.
            </p>
          </div>
          <span class="tag" style="background:#e0f2fe;color:#0369a1;font-weight:bold">Всего сделок: ${(ov.allTransfers || ov.transfers || []).length}</span>
        </div>
        <div id="adm_rpl_tr_wrap" style="margin-top:12px"></div>
      </div>`;

    const allEuroReqs = groups.flatMap((g: any) => g.requests || []);
    const euroStatusOf = (st: any) => (st === 'approved' || st === 'rejected' || st === 'scheduled') ? st : 'pending';
    const euroCounts = {
      pending: allEuroReqs.filter((r: any) => euroStatusOf(r.status) === 'pending').length,
      scheduled: allEuroReqs.filter((r: any) => euroStatusOf(r.status) === 'scheduled').length,
      approved: allEuroReqs.filter((r: any) => euroStatusOf(r.status) === 'approved').length,
      rejected: allEuroReqs.filter((r: any) => euroStatusOf(r.status) === 'rejected').length
    };
    const renderAdminEuroRequests = () => {
      const wrap = document.getElementById('adm_trq_wrap');
      if (!wrap) return;
      const filteredGroups = groups
        .map((g: any) => ({ ...g, requests: (g.requests || []).filter((r: any) => euroStatusOf(r.status) === __cliCtx.ADM_TRQ_TAB) }))
        .filter((g: any) => g.requests.length > 0);
      const emptyMsg = __cliCtx.ADM_TRQ_TAB === 'approved'
        ? 'Подтверждённых заявок на трансферы из Европы пока нет.'
        : __cliCtx.ADM_TRQ_TAB === 'scheduled'
        ? 'Одобренных заявок из Европы в ожидании открытия ТО пока нет.'
        : __cliCtx.ADM_TRQ_TAB === 'rejected'
        ? 'Отклонённых заявок на трансферы из Европы пока нет.'
        : 'Ожидающих заявок на трансферы из Европы пока нет.';

      wrap.innerHTML = `
        <div class="tabs" style="margin:10px 0 12px">
          <button type="button" data-trq-tab="pending" class="${__cliCtx.ADM_TRQ_TAB === 'pending' ? 'on' : ''}">⏳ Ожидающие (${euroCounts.pending})</button>
          <button type="button" data-trq-tab="scheduled" class="${__cliCtx.ADM_TRQ_TAB === 'scheduled' ? 'on' : ''}">🗓️ Ждут ТО (${euroCounts.scheduled})</button>
          <button type="button" data-trq-tab="approved" class="${__cliCtx.ADM_TRQ_TAB === 'approved' ? 'on' : ''}">✅ Подтверждённые (${euroCounts.approved})</button>
          <button type="button" data-trq-tab="rejected" class="${__cliCtx.ADM_TRQ_TAB === 'rejected' ? 'on' : ''}">❌ Отклонённые (${euroCounts.rejected})</button>
        </div>
        ${filteredGroups.length ? filteredGroups.map((g: any) => `
          <div class="panel" style="margin-top:10px;border:1px solid var(--line)">
            <div class="row sp" style="margin-bottom:8px;flex-wrap:wrap;gap:8px;align-items:center">
              <div class="row" style="gap:8px;align-items:center">
                ${g.clubLogo ? `<img class="t-logo sm" src="${g.clubLogo}" alt="">` : ''}
                <b style="font-size:16px">${__cliCtx.e(g.clubName)}</b>
                <span class="tag">${g.comp.toUpperCase()}</span>
                <span class="muted small">Заявок: ${g.requests.length}</span>
              </div>
              ${__cliCtx.ADM_TRQ_TAB === 'pending' && g.requests.length ? `<button class="btn sm" data-ai-club="${g.clubId}">🤖 Проверить все заявки клуба с помощью ИИ (${g.requests.length})</button>` : ''}
            </div>
            <div id="ai_res_${g.clubId}"></div>
            ${g.requests.map((r: any) => `
              <div style="padding:10px 0;border-top:1px solid var(--line)">
                <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center">
                  <div style="flex:1">
                    <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap">
                      <b style="font-size:15px">${__cliCtx.e(r.playerName)}</b>
                      <span class="tag">${r.pos}</span>
                      <span class="muted small">${r.age} л. · ${__cliCtx.e(r.nationality)}</span>
                      <span class="muted small">из европейского клуба <b>${__cliCtx.e(r.fromClub)}</b></span>
                      <span class="tag" style="background:#fef3c7;color:#92400e;font-weight:800">${__cliCtx.e(r.fee)}</span>
                      <span class="tag sm">${(r.transferType === 'loan' || r.transferType === 'loan_mandatory_rpl') ? `Аренда${r.loanUntil ? ' до ' + __cliCtx.fmtRuDate(r.loanUntil) : ''}` : 'Покупка'}</span>
                    </div>
                    ${r.marketValue ? `<div class="muted small" style="margin-top:2px">Ориентир рыночной стоимости: <b>${__cliCtx.e(r.marketValue)}</b></div>` : ''}
                    ${r.status === 'rejected' && r.rejectReason ? `<div class="small" style="color:#991b1b;margin-top:3px">Причина: ${__cliCtx.e(r.rejectReason)}</div>` : ''}
                  </div>
                  <div class="row" style="gap:6px">
                    <button class="btn sm alt" data-trq-ai="${r.id}" style="display:flex;align-items:center;gap:4px">🤖 Спросить у ИИ</button>
                    ${r.status === 'pending'
                      ? `<button class="btn sm" data-trq-ok="${r.id}">Одобрить ✅</button><button class="btn alt sm" data-trq-no="${r.id}">Отклонить ❌</button>`
                      : r.status === 'scheduled'
                      ? `<span class="tag" style="background:#e0f2fe;color:#0369a1;font-weight:700">🗓️ Ждёт открытия ТО</span><button class="btn alt sm" data-trq-no="${r.id}">Отклонить ❌</button>`
                      : `<span class="tag" style="background:${r.status === 'approved' ? '#dcfce7;color:#166534' : '#fee2e2;color:#991b1b'};font-weight:700">${r.status === 'approved' ? '✅ Подтверждено' : '❌ Отклонено'}</span>`}
                  </div>
                </div>
                <div id="ai_trq_${r.id}">${__cliCtx.renderEuropeanAiVerdict(r.aiVerdict)}</div>
              </div>
            `).join('')}
          </div>
        `).join('') : `<div class="empty">${emptyMsg}</div>`}
      `;

      wrap.querySelectorAll('[data-trq-tab]').forEach((btn: any) => btn.onclick = () => {
        __cliCtx.ADM_TRQ_TAB = btn.dataset.trqTab;
        renderAdminEuroRequests();
      });
      wrap.querySelectorAll('[data-trq-ai]').forEach((b: any) => b.onclick = async () => {
        const reqId = b.dataset.trqAi;
        const targetDiv = document.getElementById('ai_trq_' + reqId);
        const prevHtml = targetDiv ? targetDiv.innerHTML : '';
        if (targetDiv) targetDiv.innerHTML = '<div class="muted small" style="margin-top:6px">⏳ ИИ анализирует реалистичность трансфера из Европы, бюджет и риски...</div>';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/check-ai', { requestId: reqId }), 'Проверка ИИ завершена');
        if (!r) {
          if (targetDiv) targetDiv.innerHTML = prevHtml;
          return;
        }
        const checked = (r.results || r.requests)?.[0];
        if (checked?.aiVerdict && targetDiv) {
          targetDiv.innerHTML = __cliCtx.renderEuropeanAiVerdict(checked.aiVerdict);
        } else {
          re();
        }
      });
      wrap.querySelectorAll('[data-ai-club]').forEach((b: any) => b.onclick = async () => {
        const clubId = b.dataset.aiClub;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/check-ai', { clubId }), 'Проверка всех заявок клуба завершена');
        if (r) re();
      });
      wrap.querySelectorAll('[data-trq-ok]').forEach((b: any) => b.onclick = async () => {
        await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/resolve', { requestId: b.dataset.trqOk, action: 'approve' }), (res: any) => res?.message || 'Трансфер одобрен');
        re();
      });
      wrap.querySelectorAll('[data-trq-no]').forEach((b: any) => b.onclick = async () => {
        await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/resolve', { requestId: b.dataset.trqNo, action: 'reject' }), (res: any) => res?.message || 'Заявка отклонена');
        re();
      });
    };
    renderAdminEuroRequests();

    const allForeignOffers = Array.isArray(ov.foreignOffers) ? ov.foreignOffers : [];
    const foStatusOf = (st: any) => st === 'accepted' ? 'accepted' : st === 'scheduled' ? 'scheduled' : (st === 'rejected' || st === 'withdrawn') ? 'rejected' : 'pending';
    const foCounts = {
      pending: allForeignOffers.filter((o: any) => foStatusOf(o.status) === 'pending').length,
      scheduled: allForeignOffers.filter((o: any) => foStatusOf(o.status) === 'scheduled').length,
      accepted: allForeignOffers.filter((o: any) => foStatusOf(o.status) === 'accepted').length,
      rejected: allForeignOffers.filter((o: any) => foStatusOf(o.status) === 'rejected').length,
    };
    const renderAdminForeignOffers = () => {
      const wrap = document.getElementById('adm_fo_wrap');
      if (!wrap) return;
      const list = allForeignOffers.filter((o: any) => foStatusOf(o.status) === __cliCtx.ADM_FO_TAB);
      const scoutDecs = Array.isArray(ov.foreignScoutDecisions) ? ov.foreignScoutDecisions : [];
      const emptyMsg = __cliCtx.ADM_FO_TAB === 'accepted'
        ? 'Принятых зарубежных предложений пока нет.'
        : __cliCtx.ADM_FO_TAB === 'scheduled'
        ? 'Согласованных зарубежных предложений в ожидании открытия ТО пока нет.'
        : __cliCtx.ADM_FO_TAB === 'rejected'
        ? 'Отклонённых или отозванных зарубежных предложений пока нет.'
        : 'Ожидающих предложений из Европы и зарубежных клубов сейчас нет.';
      wrap.innerHTML = `
        <div class="tabs" style="margin:4px 0 12px">
          <button type="button" data-fo-tab="pending" class="${__cliCtx.ADM_FO_TAB === 'pending' ? 'on' : ''}">⏳ Ожидающие (${foCounts.pending})</button>
          <button type="button" data-fo-tab="scheduled" class="${__cliCtx.ADM_FO_TAB === 'scheduled' ? 'on' : ''}">🗓️ Ждут ТО (${foCounts.scheduled})</button>
          <button type="button" data-fo-tab="accepted" class="${__cliCtx.ADM_FO_TAB === 'accepted' ? 'on' : ''}">✅ Принятые (${foCounts.accepted})</button>
          <button type="button" data-fo-tab="rejected" class="${__cliCtx.ADM_FO_TAB === 'rejected' ? 'on' : ''}">❌ Отклонённые / отозванные (${foCounts.rejected})</button>
        </div>
        ${list.length ? `<div style="display:flex;flex-direction:column;gap:8px">${list.map((o: any) => `
          <div style="padding:10px 12px;background:#fff;border:1px solid #cbd5e1;border-radius:8px">
            <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center">
              <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">
                ${o.clubLogo ? `<img class="t-logo sm" src="${o.clubLogo}" alt="">` : ''}
                <b>${__cliCtx.e(o.clubName || __cliCtx.teamName(o.clubId))}</b>
                <span style="color:var(--muted)">→</span>
                <b>${__cliCtx.e(o.playerName)}</b>
                <span class="tag sm">${__cliCtx.e(o.pos || '')}</span>
                <span>в</span>
                <b>${o.buyerFlag ? `${__cliCtx.e(o.buyerFlag)} ` : '🌍 '}${__cliCtx.e(o.buyerClub)}</b>
                <span class="muted small">(${__cliCtx.e(o.buyerCountry || 'Европа')}${o.buyerLeague ? ` · ${__cliCtx.e(o.buyerLeague)}` : ''})</span>
                <span class="tag" style="background:#fef3c7;color:#92400e;font-weight:800">${__cliCtx.e(o.fee || '')}</span>
                <span class="tag sm" style="background:#e0f2fe;color:#0369a1">${o.type === 'loan' ? `Аренда${o.loanDurationLabel ? ` (${__cliCtx.e(o.loanDurationLabel)})` : ''}` : 'Покупка'}</span>
              </div>
              <div class="row" style="gap:6px;align-items:center">
                ${o.status === 'pending' ? `
                  <button type="button" class="btn sm" data-adm-fo-ok="${o.id}">✅ Провести</button>
                  <button type="button" class="btn sm alt" data-adm-fo-no="${o.id}">❌ Отклонить</button>
                ` : o.status === 'scheduled' ? `
                  <span class="tag" style="background:#e0f2fe;color:#0369a1;font-weight:700">🗓️ Ждёт открытия ТО</span>
                  <button type="button" class="btn sm alt" data-adm-fo-no="${o.id}">❌ Отклонить</button>
                ` : `
                  <span class="tag" style="background:${o.status === 'accepted' ? '#dcfce7;color:#166534' : o.status === 'withdrawn' ? '#ffedd5;color:#9a3412' : '#fee2e2;color:#991b1b'};font-weight:700">
                    ${o.status === 'accepted' ? '✅ Принято' : o.status === 'withdrawn' ? '🚫 Отозвано' : '❌ Отклонено'}
                  </span>
                `}
              </div>
            </div>
            ${(o.triggerReason || o.scoutReport) ? `<div class="small muted" style="margin-top:5px;line-height:1.4">${__cliCtx.e(o.triggerReason || o.scoutReport)}</div>` : ''}
            ${o.wageOffer ? `<div class="small muted" style="margin-top:3px">Зарплата в новом клубе: <b>${__cliCtx.e(o.wageOffer)}</b>${o.date ? ` · ${new Date(o.date).toLocaleDateString('ru-RU')}` : ''}</div>` : ''}
          </div>
        `).join('')}</div>` : `<div class="empty">${emptyMsg}</div>`}
        ${scoutDecs.length ? `
          <details style="margin-top:10px">
            <summary class="small muted" style="cursor:pointer;font-weight:700">🚫 Отказы зарубежных скаутов (${scoutDecs.length})</summary>
            <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">
              ${scoutDecs.slice(0, 10).map((d: any) => `
                <div class="small" style="padding:6px 10px;background:#fff7ed;border:1px solid #fed7aa;border-radius:6px">
                  <b>${__cliCtx.e(d.foreignClubName)}</b> ${__cliCtx.e(d.foreignFlag || '')} (${__cliCtx.e(d.foreignCountry || '')}) → <b>${__cliCtx.e(d.playerName)}</b>: ${__cliCtx.e(d.reason || '')}
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}
      `;
      wrap.querySelectorAll('[data-fo-tab]').forEach((btn: any) => btn.onclick = () => {
        __cliCtx.ADM_FO_TAB = btn.dataset.foTab;
        renderAdminForeignOffers();
      });
      wrap.querySelectorAll('[data-adm-fo-ok]').forEach((b: any) => b.onclick = async () => {
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/foreign-offer/respond', { offerId: b.dataset.admFoOk, action: 'accept' }), (res: any) => res?.message || 'Зарубежный трансфер проведён');
        if (r) re();
      });
      wrap.querySelectorAll('[data-adm-fo-no]').forEach((b: any) => b.onclick = async () => {
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/foreign-offer/respond', { offerId: b.dataset.admFoNo, action: 'reject' }), (res: any) => res?.message || 'Предложение отклонено');
        if (r) re();
      });
    };
    renderAdminForeignOffers();

    const allRplTr = ov.allTransfers || ov.transfers || [];
    const rplStatusOf = (st: any) => (st === 'approved' || st === 'rejected' || st === 'scheduled') ? st : 'pending';
    const isForeignTr = (t: any) => !!(t && (t.isForeign || String(t.id || '').startsWith('tr_trq_') || String(t.id || '').startsWith('tr_fo_') || String(t.id || '').startsWith('tr_in_') || !t.to));
    const rplCounts = {
      pending: allRplTr.filter((t: any) => rplStatusOf(t.status) === 'pending').length,
      scheduled: allRplTr.filter((t: any) => rplStatusOf(t.status) === 'scheduled').length,
      approved: allRplTr.filter((t: any) => rplStatusOf(t.status) === 'approved').length,
      rejected: allRplTr.filter((t: any) => rplStatusOf(t.status) === 'rejected').length,
      foreign: allRplTr.filter((t: any) => isForeignTr(t)).length
    };
    const renderAdminRplTransfers = () => {
      const wrap = document.getElementById('adm_rpl_tr_wrap');
      if (!wrap) return;
      const filtered = __cliCtx.ADM_RPL_TR_TAB === 'foreign'
        ? allRplTr.filter((t: any) => isForeignTr(t))
        : allRplTr.filter((t: any) => rplStatusOf(t.status) === __cliCtx.ADM_RPL_TR_TAB);
      const emptyMsg = __cliCtx.ADM_RPL_TR_TAB === 'foreign'
        ? 'Зарубежных трансферов пока нет'
        : __cliCtx.ADM_RPL_TR_TAB === 'scheduled'
        ? 'Одобренных трансферов в ожидании открытия ТО пока нет'
        : __cliCtx.ADM_RPL_TR_TAB === 'approved'
        ? 'Подтверждённых трансферов пока нет'
        : __cliCtx.ADM_RPL_TR_TAB === 'rejected'
        ? 'Отклонённых трансферов пока нет'
        : 'Ожидающих трансферных заявок нет';

      wrap.innerHTML = `
        <div class="tabs" style="margin:0 0 12px;flex-wrap:wrap">
          <button type="button" data-rpl-tr-tab="pending" class="${__cliCtx.ADM_RPL_TR_TAB === 'pending' ? 'on' : ''}">⏳ Ожидающие (${rplCounts.pending})</button>
          <button type="button" data-rpl-tr-tab="scheduled" class="${__cliCtx.ADM_RPL_TR_TAB === 'scheduled' ? 'on' : ''}">🗓️ Ждут ТО (${rplCounts.scheduled})</button>
          <button type="button" data-rpl-tr-tab="approved" class="${__cliCtx.ADM_RPL_TR_TAB === 'approved' ? 'on' : ''}">✅ Подтверждённые (${rplCounts.approved})</button>
          <button type="button" data-rpl-tr-tab="rejected" class="${__cliCtx.ADM_RPL_TR_TAB === 'rejected' ? 'on' : ''}">❌ Отклонённые (${rplCounts.rejected})</button>
          <button type="button" data-rpl-tr-tab="foreign" class="${__cliCtx.ADM_RPL_TR_TAB === 'foreign' ? 'on' : ''}">🌍 Зарубежные / из Европы (${rplCounts.foreign})</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
          ${filtered.length ? filtered.map((t: any) => {
            const isRpl = t.isRplToRpl;
            const isForeign = isForeignTr(t);
            const isForeignInbound = isForeign && (!t.from || t.foreignDirection === 'inbound' || String(t.id || '').startsWith('tr_trq_') || String(t.id || '').startsWith('tr_in_'));
            const isExchange = t.type === 'exchange';
            const isFreeAgent = t.type === 'free_agent';
            const adminStatusBadge = t.adminApproval === 'approved'
              ? '<span class="tag" style="background:#dcfce7;color:#166534;font-weight:600">✅ Администратор: Одобрено</span>'
              : t.adminApproval === 'rejected'
              ? '<span class="tag" style="background:#fee2e2;color:#991b1b;font-weight:600">❌ Администратор: Отклонено</span>'
              : '<span class="tag" style="background:#fef3c7;color:#92400e;font-weight:600">⏳ Администратор: Ожидает решения</span>';

            const clubStatusBadge = isRpl
              ? (t.clubApproval === 'approved'
                ? `<span class="tag" style="background:#dcfce7;color:#166534;font-weight:600">✅ Клуб «${__cliCtx.e(t.fromName || __cliCtx.teamName(t.from))}»: Согласился</span>`
                : t.clubApproval === 'rejected'
                ? `<span class="tag" style="background:#fee2e2;color:#991b1b;font-weight:600">❌ Клуб «${__cliCtx.e(t.fromName || __cliCtx.teamName(t.from))}»: Отклонил</span>`
                : `<span class="tag" style="background:#fef3c7;color:#92400e;font-weight:600">⏳ Клуб «${__cliCtx.e(t.fromName || __cliCtx.teamName(t.from))}»: Ожидает ответа владельца</span>`)
              : isFreeAgent
              ? '<span class="tag" style="background:#f0fdf4;color:#166534">🆓 Свободный агент (без клуба)</span>'
              : isForeign
              ? `<span class="tag" style="background:#dbeafe;color:#1e40af;font-weight:700">${t.buyerFlag ? __cliCtx.e(t.buyerFlag) + ' ' : '🌍 '}${isForeignInbound ? 'Из Европы / зарубежного клуба' : `За рубеж${t.buyerCountry ? ' (' + __cliCtx.e(t.buyerCountry) + ')' : ''}`}</span>`
              : '<span class="tag muted">Клуб: Внешний переход</span>';

            const finalStatusBadge = t.status === 'approved'
              ? '<span class="tag" style="background:#22c55e;color:#fff;font-weight:700">Завершён ✅</span>'
              : t.status === 'scheduled'
              ? '<span class="tag" style="background:#0284c7;color:#fff;font-weight:700">🗓️ Одобрен · ждёт ТО</span>'
              : t.status === 'rejected'
              ? '<span class="tag" style="background:#ef4444;color:#fff;font-weight:700">Отклонён ❌</span>'
              : '<span class="tag" style="background:#f59e0b;color:#fff;font-weight:700">Ожидает согласования</span>';

            return `
              <div class="panel" style="border:1.5px solid ${isExchange ? '#c4b5fd' : isForeign ? '#93c5fd' : isFreeAgent ? '#86efac' : 'var(--line)'};padding:12px 14px;border-radius:10px;background:#ffffff">
                <div class="row sp" style="flex-wrap:wrap;gap:10px;align-items:center">
                  <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                    <span style="font-size:16px;font-weight:700">${__cliCtx.e(t.pName || t.playerName)}</span>
                    <span class="tag">${__cliCtx.e(t.pos || 'Игрок')}</span>
                    <span class="tag" style="background:${isExchange ? '#7c3aed;color:#fff' : isForeign ? '#dbeafe;color:#1e40af' : isFreeAgent ? '#dcfce7;color:#166534' : '#f1f5f9'};font-weight:600">
                      ${isExchange ? '🔄 Обмен игроками' : isFreeAgent ? '🆓 Свободный агент' : (t.type === 'loan' || t.type === 'loan_mandatory_rpl') ? `🔄 Аренда${t.loanUntil ? ' до ' + __cliCtx.fmtRuDate(t.loanUntil) : ''}` : isForeign ? '🌍 Зарубежный трансфер' : '📦 Трансфер'}
                    </span>
                    <span class="tag" style="background:#fef3c7;color:#92400e;font-weight:800;font-size:13px">💰 ${__cliCtx.e(t.fee || 'По договоренности')}</span>
                    ${isRpl ? '<span class="tag" style="background:#e0f2fe;color:#0369a1;font-weight:700">РПЛ / ФНЛ (Двойное одобрение)</span>' : ''}
                    ${(t.mandatoryBuyoutOnRplRetention || t.mandatoryBuyout) ? `<span class="tag sm" style="background:#fffbeb;color:#92400e;font-weight:700;border:1px solid #fde68a">🛡️ Выкуп (${__cliCtx.e(t.loanCondition || 'при сохранении в РПЛ')})</span>` : ''}
                    ${t.sellOnPercent ? `<span class="tag sm" style="background:#f5f3ff;color:#6b21a8;font-weight:700;border:1px solid #ddd6fe">🏷️ Sell-on ${t.sellOnPercent}%</span>` : ''}
                  </div>
                  <div>${finalStatusBadge}</div>
                </div>

                ${isExchange ? `
                  <div style="background:#f5f3ff;border:1px solid #ddd6fe;padding:8px 12px;border-radius:6px;margin:8px 0;font-size:13.5px;color:#5b21b6">
                    🔄 <b>Условия обмена:</b> ${__cliCtx.e(t.fromName || __cliCtx.teamName(t.from))} отдает <b>${__cliCtx.e(t.pName)}</b> (${t.pos}) в обмен на <b>${__cliCtx.e(t.exchangePName || 'Игрок')}</b> (${__cliCtx.e(t.exchangePos || 'Игрок')}) из ${__cliCtx.e(t.toName || __cliCtx.teamName(t.to))}${t.fee && t.fee !== '€0' ? ` с доплатой <b>${__cliCtx.e(t.fee)}</b>` : ' без доплаты'}.
                  </div>
                ` : ''}

                ${(t.mandatoryBuyoutOnRplRetention || t.mandatoryBuyout) ? `
                  <div style="background:#fffbeb;border:1px solid #fde68a;padding:8px 12px;border-radius:6px;margin:8px 0;font-size:13px;color:#92400e;font-weight:600">
                    🛡️ <b>Сложный механизм:</b> Аренда с обязательным правом выкупа за <b>${__cliCtx.e(t.buyoutFee || '€8.0M')}</b> при условии: «<b>${__cliCtx.e(t.loanCondition || 'Сохранение прописки в РПЛ')}</b>».
                  </div>
                ` : ''}

                ${t.sellOnPercent ? `
                  <div style="background:#f5f3ff;border:1px solid #ddd6fe;padding:8px 12px;border-radius:6px;margin:8px 0;font-size:13px;color:#6b21a8;font-weight:600">
                    🏷️ <b>Пункт о перепродаже:</b> Бывший клуб ${__cliCtx.e(t.sellOnClubName || 'продавца')} получает <b>${t.sellOnPercent}%</b> с суммы будущей перепродажи футболиста (sell-on clause).
                  </div>
                ` : ''}

                <div class="row sp" style="margin-top:8px;padding-top:8px;border-top:1px solid var(--line);flex-wrap:wrap;gap:8px">
                  <div style="display:flex;align-items:center;gap:8px">
                    ${t.fromLogo ? `<img class="t-logo sm" src="${t.fromLogo}" alt="">` : (isForeignInbound ? '<span>🌍</span>' : '')}
                    <b>${__cliCtx.e(t.fromName || __cliCtx.teamName(t.from))}</b>
                    <span style="color:var(--muted);font-weight:bold">→</span>
                    ${t.toLogo ? `<img class="t-logo sm" src="${t.toLogo}" alt="">` : (isForeign && !isForeignInbound ? `<span>${__cliCtx.e(t.buyerFlag || '🌍')}</span>` : '')}
                    <b>${__cliCtx.e(t.toName || __cliCtx.teamName(t.to))}</b>
                    ${t.buyerCountry ? `<span class="muted small">(${__cliCtx.e(t.buyerCountry)})</span>` : ''}
                    ${t.note ? `<span class="muted small">(${__cliCtx.e(t.note)})</span>` : ''}
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                    ${adminStatusBadge}
                    ${clubStatusBadge}
                  </div>
                </div>

                ${t.comment ? `
                  <div class="small" style="margin-top:8px;background:#eff6ff;padding:7px 12px;border-radius:6px;color:#1e3a8a;border:1px solid #bfdbfe;line-height:1.4">
                    <b>💬 Комментарий:</b> ${__cliCtx.e(t.comment)}
                  </div>
                ` : ''}

                ${t.statsForNewClub ? `
                  <div class="small" style="margin-top:8px;background:#f8fafc;padding:6px 12px;border-radius:6px;color:#334155;border:1px solid #e2e8f0">
                    <b style="color:#059669">⚡ Польза новому клубу:</b> ${__cliCtx.e(t.statsForNewClub.summary || '')} (Игр: ${t.statsForNewClub.matches || 0}, голов: ${t.statsForNewClub.goals || 0}, ассистов: ${t.statsForNewClub.assists || 0}, ср. оценка: ${Number(t.statsForNewClub.rating || 0).toFixed(2)})
                  </div>
                ` : ''}

                ${t.status === 'rejected' && t.rejectReason ? `<div class="small" style="color:#991b1b;margin-top:6px">Причина отказа: ${__cliCtx.e(t.rejectReason)}</div>` : ''}

                <div class="row sp" style="margin-top:10px;gap:8px;flex-wrap:wrap;align-items:center">
                  <div class="row" style="gap:6px;flex-wrap:wrap">
                    <button class="btn sm alt" data-ai-advice="${t.id}" style="display:flex;align-items:center;gap:4px">
                      🤖 Спросить совет у ИИ
                    </button>
                    ${t.status === 'pending' && (t.adminApproval !== 'approved' || (isForeign && t.foreignOfferId)) ? `
                      <button class="btn sm" data-adm-approve="${t.id}">${isForeign && t.foreignOfferId ? '✅ Провести зарубежный трансфер' : '✅ Одобрить от админа'}</button>
                    ` : ''}
                    ${(t.status === 'pending' || t.status === 'scheduled') ? `
                      <button class="btn sm alt" data-adm-reject="${t.id}">❌ Отклонить</button>
                    ` : ''}
                    ${t.status === 'pending' && isRpl && t.clubApproval !== 'approved' ? `
                      <button class="btn sm" style="background:#ea580c;color:#fff" data-adm-force="${t.id}" title="Принудительно провести трансфер без ожидания согласия клуба">⚡ Принудительно</button>
                    ` : ''}
                  </div>
                  <div class="small muted">${t.date ? new Date(t.date).toLocaleDateString('ru-RU') : ''}</div>
                </div>

                <div id="ai_adv_${t.id}">${__cliCtx.renderAiAdviceBlock(t.aiAdvice)}</div>
              </div>
            `;
          }).join('') : `<div class="empty">${emptyMsg}</div>`}
        </div>
      `;

      wrap.querySelectorAll('[data-rpl-tr-tab]').forEach((btn: any) => btn.onclick = () => {
        __cliCtx.ADM_RPL_TR_TAB = btn.dataset.rplTrTab;
        renderAdminRplTransfers();
      });
      wrap.querySelectorAll('[data-ai-advice]').forEach((b: any) => b.onclick = async () => {
        const transferId = b.dataset.aiAdvice;
        const targetDiv = document.getElementById('ai_adv_' + transferId);
        const prevHtml = targetDiv ? targetDiv.innerHTML : '';
        if (targetDiv) targetDiv.innerHTML = '<div class="muted small" style="margin-top:8px">⏳ ИИ анализирует трансфер, справедливую цену и риски...</div>';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/ai-advice', { transferId }), 'ИИ сформировал рекомендацию');
        if (!r) {
          if (targetDiv) targetDiv.innerHTML = prevHtml;
          return;
        }
        if (r.advice && targetDiv) {
          targetDiv.innerHTML = __cliCtx.renderAiAdviceBlock(r.advice);
        } else {
          re();
        }
      });
      wrap.querySelectorAll('[data-adm-approve]').forEach((b: any) => b.onclick = async () => {
        const transferId = b.dataset.admApprove;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/respond', { transferId, action: 'approve' }), (res: any) => res?.message || 'Одобрено');
        if (r) re();
      });
      wrap.querySelectorAll('[data-adm-reject]').forEach((b: any) => b.onclick = async () => {
        const transferId = b.dataset.admReject;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/respond', { transferId, action: 'reject' }), (res: any) => res?.message || 'Сделка отклонена');
        if (r) re();
      });
      wrap.querySelectorAll('[data-adm-force]').forEach((b: any) => b.onclick = async () => {
        const transferId = b.dataset.admForce;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/respond', { transferId, action: 'approve', force: true }), (res: any) => res?.message || 'Сделка завершена принудительно');
        if (r) re();
      });
    };
    renderAdminRplTransfers();

    ab.querySelectorAll('[data-comp-ai]').forEach((b: any) => b.onclick = async () => {
      const compId = b.dataset.compAi;
      const type = b.dataset.type;
      const pid = b.dataset.pid;
      const nameKey = b.dataset.key;
      const targetDiv = document.getElementById('ai_comp_' + compId);
      const prevHtml = targetDiv ? targetDiv.innerHTML : '';
      if (targetDiv) targetDiv.innerHTML = '<div class="muted small" style="margin-top:8px">⏳ ИИ оценивает все предложения, спортивную мотивацию и выбор футболиста...</div>';
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfers/competition-ai', { competitionId: compId, type, pid, nameKey }), 'ИИ оценил конкуренцию');
      if (!r) {
        if (targetDiv) targetDiv.innerHTML = prevHtml;
        return;
      }
      if (r.aiVerdict && targetDiv) {
        targetDiv.innerHTML = __cliCtx.renderCompetitionAiBlock(r.aiVerdict);
      } else {
        re();
      }
    });

    const btnClearOffers = __cliCtx.$('#btn_clear_offers');
    if (btnClearOffers) btnClearOffers.onclick = async () => {
      if (!confirm('Удалить ВСЕ трансферные предложения (заявки из Европы, предложения за рубеж и неподтверждённые предложения между клубами)? Это действие нельзя отменить.')) return;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfers/clear-offers', {}), (r: any) => r.message);
      if (r) re();
    };

    ab.querySelectorAll('[data-trq-ai]').forEach((b: any) => b.onclick = async () => {
      const reqId = b.dataset.trqAi;
      const targetDiv = document.getElementById('ai_trq_' + reqId);
      const prevHtml = targetDiv ? targetDiv.innerHTML : '';
      if (targetDiv) targetDiv.innerHTML = '<div class="muted small" style="margin-top:6px">⏳ ИИ анализирует реалистичность трансфера из Европы, бюджет и риски...</div>';
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/check-ai', { requestId: reqId }), 'Проверка ИИ завершена');
      if (!r) {
        if (targetDiv) targetDiv.innerHTML = prevHtml;
        return;
      }
      const checked = (r.results || r.requests)?.[0];
      if (checked?.aiVerdict && targetDiv) {
        targetDiv.innerHTML = __cliCtx.renderEuropeanAiVerdict(checked.aiVerdict);
      } else {
        re();
      }
    });

    // ── заявки клубов на смену главного тренера и покупку штаба ──
    {
      const [so, cr] = await Promise.all([
        __cliCtx.api('/admin/staff-offers').catch(() => ({ pending: [], history: [] })),
        __cliCtx.api('/admin/coach-requests').catch(() => ({ pending: [], history: [] }))
      ]);
      const ap = (v: any) => v === 'approved' ? '✅' : v === 'rejected' ? '❌' : v === 'not_required' ? '—' : '⏳';
      const card = (o: any) => `
        <div class="panel" style="margin-top:8px" data-so="${__cliCtx.e(o.id)}">
          <div><b>${__cliCtx.e(o.toName)}</b> → <b>${__cliCtx.e(o.staffName)}</b> <span class="muted small">(${__cliCtx.e(o.roleTitle)}, из «${__cliCtx.e(o.fromName)}»)</span></div>
          <div class="small" style="margin-top:3px">Компенсация: <b>${__cliCtx.e(o.fee)}</b>${o.note ? ' · ' + __cliCtx.e(o.note) : ''}${o.replaces?.length ? ` · <span style="color:#991b1b">освободит должность: ${__cliCtx.e(o.replaces.join(', '))}</span>` : ''}</div>
          ${o.leavesVacancy ? '<div class="small" style="color:#991b1b;margin-top:3px">⚠ У клуба-продавца опустеет обязательная должность</div>' : ''}
          <div class="small muted" style="margin-top:4px">Клуб-продавец: ${ap(o.clubApproval)} · Админ: ${ap(o.adminApproval)}</div>
          <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
            <button class="btn sm so-ok">Одобрить</button>
            ${o.needClub && o.clubApproval !== 'approved' ? '<button class="btn sm so-force" title="Одобрить за клуб-продавца">Одобрить принудительно</button>' : ''}
            <button class="btn sm warn so-no">Отклонить</button>
          </div>
        </div>`;
      const crCard = (r: any) => `
        <div class="panel" style="margin-top:8px;background:#fffbeb;border:1px solid #fcd34d" data-creq="${__cliCtx.e(r.id)}">
          <div><b>${__cliCtx.e(r.clubName)}</b> → замена (${__cliCtx.e(r.roleTitle || 'Главный тренер')}): <b>${__cliCtx.e(r.name)}</b> <span class="muted small">(${r.age ? r.age + ' л., ' : ''}${__cliCtx.e(r.nationality || 'гражданство не указано')})</span></div>
          <div class="small muted" style="margin-top:3px">Текущий специалист: <b>${__cliCtx.e(r.currentCoachName || 'Не назначен')}</b> (остаётся до одобрения)</div>
          ${r.brief ? `<div class="small" style="margin-top:3px">📝 ${__cliCtx.e(r.brief)}</div>` : ''}
          <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
            <input class="creq-reason" placeholder="Причина отказа (если отклонить)" style="width:200px;font-size:12px">
            <button class="btn sm creq-ok">✅ Одобрить замену</button>
            <button class="btn sm warn creq-no">❌ Отклонить</button>
          </div>
        </div>`;
      ab.insertAdjacentHTML('afterbegin', `
        ${(cr.pending || []).length ? `
        <div class="panel" style="margin-bottom:14px;border:1px solid #f59e0b">
          <h3 style="margin:0">👔 Заявки на замену тренеров и штаба (${cr.pending.length})</h3>
          ${cr.pending.map(crCard).join('')}
        </div>` : ''}
        <div class="panel" style="margin-bottom:14px">
          <h3 style="margin:0">🧑‍🏫 Заявки на тренеров и штаб${so.pending.length ? ` (${so.pending.length})` : ''}</h3>
          ${so.pending.length ? so.pending.map(card).join('') : '<p class="muted small" style="margin:6px 0 0">Новых заявок нет.</p>'}
        </div>`);
      ab.querySelectorAll('[data-creq]').forEach((box: any) => {
        const requestId = box.dataset.creq;
        const send = (action: any) => async () => {
          const reason = box.querySelector('.creq-reason')?.value.trim() || '';
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/coach-request/respond', { requestId, action, reason }), (res: any) => res.message || (action === 'approve' ? 'Замена одобрена' : 'Заявка отклонена'));
          if (r) re();
        };
        box.querySelector('.creq-ok').onclick = send('approve');
        box.querySelector('.creq-no').onclick = send('reject');
      });
      ab.querySelectorAll('[data-so]').forEach((box: any) => {
        const offerId = box.dataset.so;
        const go = (action: any, force?: any, okMsg?: any) => async () => {
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/staff-offer/respond', { offerId, action, force }), (x: any) => x.message || okMsg);
          if (r) re();
        };
        box.querySelector('.so-ok').onclick = go('approve', false);
        const f = box.querySelector('.so-force'); if (f) f.onclick = go('approve', true);
        box.querySelector('.so-no').onclick = go('reject', false);
      });
    }

    __cliCtx.$('#tw_open') && (__cliCtx.$('#tw_open').onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer-window', { action: 'open' }), (res: any) => res?.message || 'Трансферное окно открыто');
      if (r) re();
    });
    __cliCtx.$('#tw_close') && (__cliCtx.$('#tw_close').onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer-window', { action: 'close' }), (res: any) => res?.message || 'Трансферное окно закрыто (действует льгота 2 тура)');
      if (r) re();
    });
    ab.querySelectorAll('[data-ai-club]').forEach((b: any) => b.onclick = async () => {
      const clubId = b.dataset.aiClub;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/check-ai', { clubId }), 'Проверка всех заявок клуба завершена');
      if (r) re();
    });
    ab.querySelectorAll('[data-trq-ok]').forEach((b: any) => b.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/resolve', { requestId: b.dataset.trqOk, action: 'approve' }), (res: any) => res?.message || 'Трансфер одобрен');
      re();
    });
    ab.querySelectorAll('[data-trq-no]').forEach((b: any) => b.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/transfer-requests/resolve', { requestId: b.dataset.trqNo, action: 'reject' }), (res: any) => res?.message || 'Заявка отклонена');
      re();
    });
    __cliCtx.bindFeeWidget(ab, '#dt_fee', '#dt_fee_hint');
    __cliCtx.bindFeeWidget(ab, '#dt_buyout_fee', '#dt_buyout_hint');

    const dtType = __cliCtx.$('#dt_type');
    const dtComplexWrap = __cliCtx.$('#dt_complex_wrap');
    const dtChkMandatory = __cliCtx.$('#dt_mandatory_rpl');
    const dtLoanWrap = __cliCtx.$('#dt_loan_until_wrap');
    const dtLoanInp = __cliCtx.$('#dt_loan_until');
    const syncDtLoanVisibility = () => {
      const v = dtType?.value || 'direct';
      const isLn = v.includes('loan') || !!dtChkMandatory?.checked;
      if (dtLoanWrap) dtLoanWrap.style.display = isLn ? 'block' : 'none';
      if (isLn && dtLoanInp) dtLoanInp.value = __cliCtx.defaultLoanUntil(v);
    };
    if (dtType) {
      dtType.onchange = () => {
        if (dtType.value === 'loan_mandatory_rpl') {
          if (dtComplexWrap) dtComplexWrap.style.display = 'block';
          if (dtChkMandatory) dtChkMandatory.checked = true;
        } else {
          if (dtComplexWrap) dtComplexWrap.style.display = dtChkMandatory?.checked ? 'block' : 'none';
        }
        syncDtLoanVisibility();
      };
    }
    if (dtChkMandatory && dtComplexWrap) {
      dtChkMandatory.onchange = () => {
        if (dtChkMandatory.checked && dtType && dtType.value !== 'loan_mandatory_rpl') {
          dtType.value = 'loan_mandatory_rpl';
        }
        syncDtLoanVisibility();
      };
    }
    syncDtLoanVisibility();

    const dtPsearch = __cliCtx.$('#dt_psearch');
    const dtPlist = __cliCtx.$('#dt_plist');
    const dtPid = __cliCtx.$('#dt_pid');
    if (dtPsearch && dtPlist && dtPid) {
      let dtSearchTimer: any;
      const formatOpt = (p: any) => `${p.name} — ${p.pos}, ${p.team || __cliCtx.teamName(p.teamId)}`;
      const syncSelectOptions = (list: any, preserveId?: any) => {
        const currentVal = preserveId || dtPid.value;
        dtPid.innerHTML = list.length
          ? list.map((p: any) => `<option value="${p.id}">${__cliCtx.e(formatOpt(p))}</option>`).join('')
          : '<option value="">Игроки не найдены</option>';
        if (currentVal && list.some((p: any) => p.id === currentVal)) {
          dtPid.value = currentVal;
        } else if (list.length) {
          dtPid.value = list[0].id;
        }
      };
      const renderDtList = (list: any) => {
        if (!list.length) {
          dtPlist.innerHTML = '<div style="color:#64748b;cursor:default">Игроки по запросу не найдены</div>';
          dtPlist.hidden = false;
          return;
        }
        dtPlist.innerHTML = list.slice(0, 40).map((p: any) => `
          <div data-id="${p.id}" data-name="${__cliCtx.e(p.name)}" data-pos="${__cliCtx.e(p.pos)}" data-team="${__cliCtx.e(p.team || __cliCtx.teamName(p.teamId))}" style="display:flex;align-items:center;justify-content:space-between;gap:14px">
            <span style="font-weight:700;color:#0f172a">${__cliCtx.e(p.name)}</span>
            <span class="muted small" style="white-space:nowrap">${__cliCtx.e(p.pos)} · ${__cliCtx.e(p.team || __cliCtx.teamName(p.teamId))}${p.age ? ` · ${p.age} л.` : ''}</span>
          </div>
        `).join('');
        dtPlist.hidden = false;
      };
      dtPsearch.oninput = () => {
        const q = dtPsearch.value.trim();
        clearTimeout(dtSearchTimer);
        if (!q) {
          dtPlist.hidden = true;
          syncSelectOptions(allPlayers);
          return;
        }
        const ql = q.toLowerCase();
        const localMatches = allPlayers.filter((p: any) => (p.name || '').toLowerCase().includes(ql) || (p.team || __cliCtx.teamName(p.teamId) || '').toLowerCase().includes(ql));
        renderDtList(localMatches);
        syncSelectOptions(localMatches);
        dtSearchTimer = setTimeout(async () => {
          try {
            const res = await __cliCtx.api('/admin/players?q=' + encodeURIComponent(q));
            const remote = (Array.isArray(res) ? res : (res?.players || [])).slice().sort((a: any, b: any) => (a.name || '').localeCompare(b.name || '', 'ru'));
            if (dtPsearch.value.trim() === q) {
              const mergedMap = new Map();
              remote.forEach((p: any) => mergedMap.set(p.id, p));
              localMatches.forEach((p: any) => { if (!mergedMap.has(p.id)) mergedMap.set(p.id, p); });
              const merged = Array.from(mergedMap.values());
              renderDtList(merged);
              syncSelectOptions(merged);
            }
          } catch (_: any) {}
        }, 160);
      };
      dtPsearch.onfocus = () => {
        if (dtPsearch.value.trim()) dtPsearch.oninput();
      };
      dtPsearch.onkeydown = (ev: any) => {
        if (ev.key === 'Escape') dtPlist.hidden = true;
      };
      dtPlist.onclick = (ev: any) => {
        const row = ev.target.closest('[data-id]');
        if (!row) return;
        const pid = row.dataset.id;
        const pname = row.dataset.name || '';
        const ppos = row.dataset.pos || '';
        const pteam = row.dataset.team || '';
        if (!Array.from(dtPid.options).some((o: any) => o.value === pid)) {
          const opt = document.createElement('option');
          opt.value = pid;
          opt.textContent = `${pname} — ${ppos}, ${pteam}`;
          dtPid.prepend(opt);
        }
        dtPid.value = pid;
        dtPsearch.value = pname;
        dtPlist.hidden = true;
      };
      const onDocClick = (ev: any) => {
        if (!document.contains(dtPlist)) {
          document.removeEventListener('click', onDocClick);
          return;
        }
        if (!ev.target.closest('#dt_psearch') && !ev.target.closest('#dt_plist')) {
          dtPlist.hidden = true;
        }
      };
      document.addEventListener('click', onDocClick);
    }

    const dtGoBtn = __cliCtx.$('#dt_go');
    if (dtGoBtn) dtGoBtn.onclick = async () => {
      const transferType = __cliCtx.$('#dt_type')?.value || 'transfer';
      const feeRaw = __cliCtx.$('#dt_fee')?.value?.trim() || '';
      const feeMln = __cliCtx.parseFeeToMillions(feeRaw);
      if (!feeRaw || !Number.isFinite(feeMln)) return __cliCtx.toast('Укажите сумму сделки (например: 1 = €1 000 000, или 0)');
      const fee = __cliCtx.formatFeeMillions(feeMln);
      const force = !!__cliCtx.$('#dt_force')?.checked;
      const mandatoryBuyout = !!(__cliCtx.$('#dt_mandatory_rpl')?.checked || transferType === 'loan_mandatory_rpl');
      let buyoutFee = fee;
      if (mandatoryBuyout) {
        const bRaw = __cliCtx.$('#dt_buyout_fee')?.value?.trim() || '';
        const bMln = bRaw ? __cliCtx.parseFeeToMillions(bRaw) : feeMln;
        if (bRaw && !Number.isFinite(bMln)) return __cliCtx.toast('Укажите корректную сумму выкупа (например: 1 = €1 000 000)');
        buyoutFee = __cliCtx.formatFeeMillions(bMln);
      }
      const loanCondition = __cliCtx.$('#dt_condition')?.value || 'Сохранение прописки в РПЛ';
      let sellOnPercent = Number(__cliCtx.$('#dt_sell_on')?.value || 0);
      if (sellOnPercent > 90) {
        __cliCtx.toast('Максимальный процент перепродажи — 90%');
        sellOnPercent = 90;
        if (__cliCtx.$('#dt_sell_on')) __cliCtx.$('#dt_sell_on').value = 90;
      }
      if (sellOnPercent < 0) sellOnPercent = 0;

      const isDtLoan = transferType.includes('loan') || mandatoryBuyout;
      const dtLoanUntil = isDtLoan ? (__cliCtx.$('#dt_loan_until')?.value?.trim() || __cliCtx.defaultLoanUntil(transferType)) : undefined;
      const dtComment = __cliCtx.$('#dt_comment')?.value?.trim() || undefined;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/direct', {
        pid: __cliCtx.$('#dt_pid')?.value,
        toTeamId: __cliCtx.$('#dt_to')?.value,
        transferType,
        loanUntil: dtLoanUntil,
        fee,
        force,
        mandatoryBuyout,
        buyoutFee,
        loanCondition,
        sellOnPercent,
        ...(dtComment ? { comment: dtComment } : {})
      }), (res: any) => res?.message || 'Трансфер зарегистрирован');
      if (r) re();
    };
    const csGoBtn = __cliCtx.$('#cs_go');
    if (csGoBtn) csGoBtn.onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/check-squad', { teamId: __cliCtx.$('#cs_tid')?.value }));
      if (!r || !__cliCtx.$('#cs_out')) return;
      __cliCtx.$('#cs_out').innerHTML = `<div class="panel" style="background:${r.realistic ? '#f0fdf4' : '#fef2f2'}">
        <b>${r.realistic ? '✅ Состав реалистичен' : '⚠️ Найдены замечания'}</b>
        <p style="margin:6px 0">${__cliCtx.e(r.summary)}</p>
        ${r.flaggedPlayers?.length ? `<ul>${r.flaggedPlayers.map((p: any) => `<li><b>${__cliCtx.e(p.name)}</b>: ${__cliCtx.e(p.reason)} <i>(${__cliCtx.e(p.suggestion)})</i></li>`).join('')}</ul>` : ''}
      </div>`;
    };
    ab.querySelectorAll('[data-ai-advice]').forEach((b: any) => b.onclick = async () => {
      const transferId = b.dataset.aiAdvice;
      const targetDiv = document.getElementById('ai_adv_' + transferId);
      const prevHtml = targetDiv ? targetDiv.innerHTML : '';
      if (targetDiv) targetDiv.innerHTML = '<div class="muted small" style="margin-top:8px">⏳ ИИ анализирует трансфер, справедливую цену и риски...</div>';
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/ai-advice', { transferId }), 'ИИ сформировал рекомендацию');
      if (!r) {
        if (targetDiv) targetDiv.innerHTML = prevHtml;
        return;
      }
      if (r.advice && targetDiv) {
        targetDiv.innerHTML = __cliCtx.renderAiAdviceBlock(r.advice);
      } else {
        re();
      }
    });
    ab.querySelectorAll('[data-adm-approve]').forEach((b: any) => b.onclick = async () => {
      const transferId = b.dataset.admApprove;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/respond', { transferId, action: 'approve' }), (res: any) => res?.message || 'Одобрено');
      if (r) re();
    });
    ab.querySelectorAll('[data-adm-reject]').forEach((b: any) => b.onclick = async () => {
      const transferId = b.dataset.admReject;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/respond', { transferId, action: 'reject' }), (res: any) => res?.message || 'Сделка отклонена');
      if (r) re();
    });
    ab.querySelectorAll('[data-adm-force]').forEach((b: any) => b.onclick = async () => {
      const transferId = b.dataset.admForce;
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/transfer/respond', { transferId, action: 'approve', force: true }), (res: any) => res?.message || 'Сделка завершена принудительно');
      if (r) re();
    });
    ab.querySelectorAll('[data-ap]').forEach((b: any) => b.onclick = async () => { await __cliCtx.act(() => __cliCtx.api('/admin/transfer', { id: b.dataset.ap, approve: 1 }), (res: any) => res?.message || 'Одобрено'); re(); });
    ab.querySelectorAll('[data-rj]').forEach((b: any) => b.onclick = async () => { await __cliCtx.act(() => __cliCtx.api('/admin/transfer', { id: b.dataset.rj }), (res: any) => res?.message || 'Отклонено'); re(); });
  }
  else if (__cliCtx.AT === 'friendly') {
    const fd = await __cliCtx.api('/admin/friendly-requests');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const stT: Record<string, any> = { approved: '✅ Матч назначен', rejected: '❌ Отклонена', cancelled: '↩ Отозвана', expired: '⌛ Истекла' };
    const appr = (v: any) => v === 'approved' ? '✅' : v === 'rejected' ? '❌' : v === 'not_required' ? '—' : '⏳';
    const line = (r: any) => `<div class="row sp" style="gap:8px;flex-wrap:wrap"><span><b>${__cliCtx.e(r.clubName)} — ${__cliCtx.e(r.opponentName)}</b> <span class="muted small">(${__cliCtx.e(r.opponentCompName)})</span></span>${(r.isClosedFriendly || r.friendlyPrivacy === 'closed') ? '<span class="tag sm" style="background:#1e293b;color:#f8fafc;border-color:#334155;font-weight:700">🔒 Закрытый (только в боте)</span>' : '<span class="tag sm" style="background:#ecfdf5;color:#065f46;border-color:#a7f3d0">🔓 Открытый (в канал)</span>'}</div>
<div class="small" style="margin:4px 0">
  🎮 <b>Игровое:</b> ${__cliCtx.e(r.gameDate || r.date)} ${__cliCtx.e(r.gameTime || r.time)} · 
  ⏰ <b>Настоящее:</b> ${__cliCtx.e(r.realDate || r.date)} ${__cliCtx.e(r.realTime || r.time || '19:00')} МСК · 
  ${__cliCtx.e(r.venueText)}${r.venue === 'neutral' ? ` (${__cliCtx.e(r.stadium)}${r.city ? ', ' + __cliCtx.e(r.city) : ''})` : ''} · ${r.nationalType ? `📺 <b>${r.adsSpent || 100} просм. рекламы</b>` : '💶 <b>' + __cliCtx.e(r.formattedBudget) + '</b>'}
</div>
<div class="small">Условия: ${__cliCtx.e(r.conditions)}</div>
${(r.matchFormatInfo || r.subRules || r.varInfo || r.tieBreakerInfo) ? `<div class="small">⏱ Формат: <b>${__cliCtx.e((r.matchFormatInfo || __cliCtx.resolveClientMatchFormat(r)).label)}</b> · 🔄 Замены: <b>${__cliCtx.e((r.subRules || __cliCtx.resolveClientMatchSubRules(r)).label)}</b> · ⚖️ При ничьей: <b>${__cliCtx.e((r.tieBreakerInfo || __cliCtx.resolveClientTieBreakerRule(r)).shortLabel)}</b> · 📺 VAR: <b>${__cliCtx.e((r.varInfo || __cliCtx.resolveClientVarRule(r)).shortLabel)}</b></div>` : ''}
<div class="muted small">Админ: ${appr(r.adminApproval)} · Клуб-соперник: ${r.needOpponentApproval ? appr(r.opponentApproval) : (r.intraSquad ? 'не требуется (внутрикомандный)' : 'не требуется (не РПЛ)')}</div>`;
    ab.innerHTML = `
      <div class="panel">
        <div class="row sp" style="flex-wrap:wrap;gap:8px;margin-bottom:6px">
          <h3 style="margin:0">Заявки на товарищеские матчи (${fd.pending.length})</h3>
          <button class="btn sm" id="btn_clear_all_friendlies" style="background:#dc2626;color:#fff;font-weight:700">🗑️ Удалить все товарищеские матчи</button>
        </div>
        <p class="muted small">Паузы на сборные: ${fd.breaks.map((b: any) => __cliCtx.e(b.start) + ' — ' + __cliCtx.e(b.end)).join('; ') || 'нет'}</p>
        ${fd.pending.length ? fd.pending.map((r: any) => `<div class="panel" style="margin-top:10px">${line(r)}
          <div class="row" style="gap:8px;margin-top:8px">
            ${r.adminApproval === 'pending' ? `<button class="btn" data-fa-ok="${r.id}">Одобрить</button>` : '<span class="small">Вы одобрили, ждём клуб-соперника</span>'}
            <button class="btn sm" data-fa-no="${r.id}">Отклонить</button></div></div>`).join('') : '<div class="muted small">Новых заявок нет.</div>'}
      </div>
      <div class="panel" style="margin-top:12px"><h3 style="margin:0">Закрытые</h3>
        ${fd.closed.length ? fd.closed.map((r: any) => `<div class="panel" style="margin-top:8px">${line(r)}<div class="small" style="margin-top:4px">${stT[r.status] || r.status}${r.rejectReason && r.status !== 'approved' ? ' — ' + __cliCtx.e(r.rejectReason) : ''}</div></div>`).join('') : '<div class="muted small">Пока пусто.</div>'}
      </div>`;
    if (__cliCtx.$('#btn_clear_all_friendlies')) __cliCtx.$('#btn_clear_all_friendlies').onclick = () => {
      __cliCtx.confirmModal({
        title: 'Удаление товарищеских матчей',
        msg: 'Удалить все клубные товарищеские матчи из календаря и расписания?',
        okText: '🗑️ Удалить все',
        okStyle: 'background:#dc2626;color:#fff;font-weight:700',
        onOk: async () => {
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/friendlies/clear', {}), (d: any) => `Удалено товарищеских матчей: ${d.deletedCount || 0}`);
          if (r) re();
        }
      });
    };
    ab.querySelectorAll('[data-fa-ok]').forEach((b: any) => b.onclick = async () => { await __cliCtx.act(() => __cliCtx.api('/admin/friendly/resolve', { id: b.dataset.faOk, action: 'approve' }), 'Одобрено'); re(); });
    ab.querySelectorAll('[data-fa-no]').forEach((b: any) => b.onclick = async () => { const comment = prompt('Причина отказа (необязательно):') || ''; await __cliCtx.act(() => __cliCtx.api('/admin/friendly/resolve', { id: b.dataset.faNo, action: 'reject', comment }), 'Отклонено'); re(); });
  }
  else if (__cliCtx.AT === 'budget') {
    const bData = await __cliCtx.api('/admin/budgets');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const bTeams = bData.teams || [];
    const bHistory = bData.history || [];
    const rplScale = bData.rplScale || [];
    const fnlScale = bData.fnlScale || [];
    const cupScale = bData.cupScale || {};
    const rplStandings = bData.rplStandings || [];
    const fnlStandings = bData.fnlStandings || [];
    const cupSuggestions = bData.cupSuggestions || [];

    const rplTeams = bTeams.filter((t: any) => t.comp === 'rpl');
    const fnlTeams = bTeams.filter((t: any) => t.comp === 'fnl');
    const otherTeams = bTeams.filter((t: any) => t.comp !== 'rpl' && t.comp !== 'fnl');

    let prizeTab = window.__adminBudgetPrizeTab || 'rpl';
    let teamFilterComp = window.__adminBudgetCompFilter || 'rpl';
    let cupCompFilter = window.__adminBudgetCupFilter || 'all';
    let histFilterComp = window.__adminBudgetHistFilter || 'all';
    let teamSearchQuery = '';

    function calcLeagueKpi(compScope: any) {
      const pool = compScope === 'fnl'
        ? fnlTeams
        : compScope === 'all'
          ? [...rplTeams, ...fnlTeams]
          : rplTeams;
      const total = pool.reduce((a: any, b: any) => a + (b.budget || 0), 0);
      const avg = pool.length ? Math.round(total / pool.length) : 0;
      const richest = pool.length ? [...pool].sort((a: any, b: any) => (b.budget || 0) - (a.budget || 0))[0] : null;
      const titleSuffix = compScope === 'fnl' ? 'ФНЛ' : (compScope === 'all' ? 'РПЛ и ФНЛ' : 'РПЛ');
      const divDesc = compScope === 'fnl'
        ? `Все ${pool.length} клубов Первой лиги`
        : compScope === 'all'
          ? `${rplTeams.length} клубов РПЛ + ${fnlTeams.length} клубов ФНЛ`
          : `Все ${pool.length} клубов Премьер-Лиги`;
      return { total, avg, richest, titleSuffix, divDesc };
    }

    function renderBudgetView(preserveSearchFocus: any = false) {
      window.__adminBudgetPrizeTab = prizeTab;
      window.__adminBudgetCompFilter = teamFilterComp;
      window.__adminBudgetCupFilter = cupCompFilter;
      window.__adminBudgetHistFilter = histFilterComp;

      const kpi = calcLeagueKpi(teamFilterComp);
      const filteredTeams = bTeams.filter((t: any) => {
        if (teamFilterComp !== 'all' && t.comp !== teamFilterComp) return false;
        if (teamSearchQuery && !t.name.toLowerCase().includes(teamSearchQuery.toLowerCase())) return false;
        return true;
      });
      const filteredHistory = bHistory.filter((h: any) => {
        if (histFilterComp === 'all') return true;
        const hComp = h.comp || bTeams.find((t: any) => t.id === h.teamId)?.comp || '';
        return hComp === histFilterComp;
      });

      ab.innerHTML = `
        <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:12px">
          <div class="tabs" style="margin:0">
            <button type="button" class="${teamFilterComp === 'rpl' ? 'on' : ''}" data-bleague="rpl" style="padding:6px 14px;font-weight:700">🏆 РПЛ (${rplTeams.length})</button>
            <button type="button" class="${teamFilterComp === 'fnl' ? 'on' : ''}" data-bleague="fnl" style="padding:6px 14px;font-weight:700">🥈 Первая лига ФНЛ (${fnlTeams.length})</button>
            <button type="button" class="${teamFilterComp === 'all' ? 'on' : ''}" data-bleague="all" style="padding:6px 14px;font-weight:700">🌐 Все лиги (${bTeams.length})</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-bottom:16px">
          <div class="panel" style="background:#f0fdf4;border:1px solid #86efac;padding:14px;border-radius:10px">
            <div class="muted small" style="color:#166534;font-weight:600">Суммарный фонд ${__cliCtx.e(kpi.titleSuffix)}</div>
            <div style="font-size:24px;font-weight:800;color:#14532d;margin-top:4px">€${(kpi.total / 1_000_000).toFixed(1)}M</div>
            <div class="small muted">${__cliCtx.e(kpi.divDesc)}</div>
          </div>
          <div class="panel" style="background:#eff6ff;border:1px solid #93c5fd;padding:14px;border-radius:10px">
            <div class="muted small" style="color:#1e40af;font-weight:600">Средний бюджет клуба ${__cliCtx.e(kpi.titleSuffix)}</div>
            <div style="font-size:24px;font-weight:800;color:#1e3a8a;margin-top:4px">€${(kpi.avg / 1_000_000).toFixed(1)}M</div>
            <div class="small muted">Среднее по выбранной лиге</div>
          </div>
          <div class="panel" style="background:#fffbeb;border:1px solid #fde68a;padding:14px;border-radius:10px">
            <div class="muted small" style="color:#92400e;font-weight:600">Лидер по финансам (${__cliCtx.e(kpi.titleSuffix)})</div>
            <div style="font-size:22px;font-weight:800;color:#78350f;margin-top:4px;display:flex;align-items:center;gap:6px">
              ${kpi.richest?.logo ? `<img class="t-logo sm" src="${kpi.richest.logo}" alt="">` : ''}
              ${__cliCtx.e(kpi.richest?.name || '—')}
            </div>
            <div class="small muted">Баланс: €${((kpi.richest?.budget || 0) / 1_000_000).toFixed(1)}M</div>
          </div>
        </div>

        <div class="panel" style="border:2px solid #22c55e;box-shadow:0 4px 15px rgba(34,197,94,0.08);margin-bottom:18px">
          <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:12px;border-bottom:1px solid var(--line);padding-bottom:10px">
            <div>
              <h3 style="margin:0;color:#166534;display:flex;align-items:center;gap:8px">
                <span>🏆</span> Таблица распределения призовых (конец сезона)
              </h3>
              <p class="muted small" style="margin:4px 0 0">
                Заполните итоговые места клубов в РПЛ, ФНЛ и Кубке России. Можно расставить клубы вручную или автозаполнением по текущей таблице. <b>Начисление средств произойдёт после подтверждения по кнопке «Начислить призовые».</b>
              </p>
            </div>
            <div class="tabs" style="margin:0;flex-wrap:wrap">
              <button type="button" id="tab_prz_rpl" class="${prizeTab === 'rpl' ? 'on' : ''}" style="padding:6px 12px;font-weight:700">🏆 Чемпионат РПЛ (${rplScale.length})</button>
              <button type="button" id="tab_prz_fnl" class="${prizeTab === 'fnl' ? 'on' : ''}" style="padding:6px 12px;font-weight:700">🥈 Первая лига ФНЛ (${fnlScale.length})</button>
              <button type="button" id="tab_prz_cup" class="${prizeTab === 'cup' ? 'on' : ''}" style="padding:6px 12px;font-weight:700">🍷 Кубок России</button>
            </div>
          </div>

          <div id="prz_rpl_box" style="display:${prizeTab === 'rpl' ? 'block' : 'none'}">
            <div class="row sp" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
              <div class="small muted">
                Шкала призовых РПЛ: от <b>€13,0 млн</b> (1 место) до <b>€3,4 млн</b> (16 место).
              </div>
              <button type="button" class="btn sm alt" id="btn_autofill_rpl" style="font-weight:700;display:flex;align-items:center;gap:6px">
                ⚡ Заполнить по текущей таблице РПЛ
              </button>
            </div>

            <div class="wrap">
              <table style="font-size:13px">
                <thead>
                  <tr>
                    <th style="width:50px;text-align:center">Место</th>
                    <th class="l" style="width:220px">Статус / Награда</th>
                    <th class="l">Клуб (выберите или измените)</th>
                    <th style="width:160px">Призовые (€)</th>
                    <th class="l" style="width:140px">Сумма в млн €</th>
                  </tr>
                </thead>
                <tbody>
                  ${rplScale.map((item: any) => {
                    const defaultTeamId = rplStandings[item.place - 1]?.teamId || (rplTeams[item.place - 1]?.id || '');
                    return `
                      <tr>
                        <td style="font-weight:800;text-align:center;font-size:14px">${item.place}</td>
                        <td class="l">
                          <span class="tag" style="background:${item.place === 1 ? '#fef08a;color:#854d0e;font-weight:800' : item.place <= 3 ? '#e0f2fe;color:#0369a1;font-weight:700' : item.place >= 15 ? '#fee2e2;color:#991b1b;font-weight:700' : '#f1f5f9'}">
                            ${__cliCtx.e(item.label)}
                          </span>
                        </td>
                        <td class="l">
                          <select class="rpl-prize-sel" data-place="${item.place}" style="width:100%;max-width:280px;font-weight:600">
                            <option value="">-- Выберите клуб --</option>
                            ${rplTeams.map((t: any) => `<option value="${t.id}" ${t.id === defaultTeamId ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}
                          </select>
                        </td>
                        <td>
                          <input type="number" class="rpl-prize-amt" data-place="${item.place}" value="${item.prize}" step="100000" style="width:140px;font-weight:700;padding:4px 8px">
                        </td>
                        <td class="l small" id="fmt_rpl_${item.place}" style="font-weight:700;color:#166534">
                          €${(item.prize / 1_000_000).toFixed(1)}M
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div id="prz_fnl_box" style="display:${prizeTab === 'fnl' ? 'block' : 'none'}">
            <div class="row sp" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
              <div class="small muted">
                Шкала призовых Первой лиги (ФНЛ): от <b>€2,5 млн</b> (1 место) до <b>€0,5 млн</b> (18 место).
              </div>
              <button type="button" class="btn sm alt" id="btn_autofill_fnl" style="font-weight:700;display:flex;align-items:center;gap:6px">
                ⚡ Заполнить по текущей таблице ФНЛ
              </button>
            </div>

            <div class="wrap">
              <table style="font-size:13px">
                <thead>
                  <tr>
                    <th style="width:50px;text-align:center">Место</th>
                    <th class="l" style="width:230px">Статус / Награда</th>
                    <th class="l">Клуб (выберите или измените)</th>
                    <th style="width:160px">Призовые (€)</th>
                    <th class="l" style="width:140px">Сумма в млн €</th>
                  </tr>
                </thead>
                <tbody>
                  ${fnlScale.map((item: any) => {
                    const defaultTeamId = fnlStandings[item.place - 1]?.teamId || (fnlTeams[item.place - 1]?.id || '');
                    return `
                      <tr>
                        <td style="font-weight:800;text-align:center;font-size:14px">${item.place}</td>
                        <td class="l">
                          <span class="tag" style="background:${item.place <= 2 ? '#dcfce7;color:#166534;font-weight:800' : item.place <= 4 ? '#fef3c7;color:#92400e;font-weight:700' : item.place >= 16 ? '#fee2e2;color:#991b1b;font-weight:700' : '#f1f5f9'}">
                            ${__cliCtx.e(item.label)}
                          </span>
                        </td>
                        <td class="l">
                          <select class="fnl-prize-sel" data-place="${item.place}" style="width:100%;max-width:280px;font-weight:600">
                            <option value="">-- Выберите клуб --</option>
                            ${fnlTeams.map((t: any) => `<option value="${t.id}" ${t.id === defaultTeamId ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}
                          </select>
                        </td>
                        <td>
                          <input type="number" class="fnl-prize-amt" data-place="${item.place}" value="${item.prize}" step="50000" style="width:140px;font-weight:700;padding:4px 8px">
                        </td>
                        <td class="l small" id="fmt_fnl_${item.place}" style="font-weight:700;color:#166534">
                          €${(item.prize / 1_000_000).toFixed(2)}M
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div id="prz_cup_box" style="display:${prizeTab === 'cup' ? 'block' : 'none'}">
            <div class="row sp" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
              <div class="small muted">
                Путь РПЛ: группа (€300K + €100K/поб.) и плей-офф · Путь регионов (ФНЛ): отбор (€50K + €50K/поб.) и плей-офф.
              </div>
              <div class="row" style="gap:8px;flex-wrap:wrap">
                <div class="tabs" style="margin:0">
                  <button type="button" class="${cupCompFilter === 'all' ? 'on' : ''}" data-cupcomp="all" style="padding:4px 10px;font-size:12px">Все (${cupSuggestions.length})</button>
                  <button type="button" class="${cupCompFilter === 'rpl' ? 'on' : ''}" data-cupcomp="rpl" style="padding:4px 10px;font-size:12px">РПЛ (${cupSuggestions.filter((c: any) => (c.comp || 'rpl') === 'rpl').length})</button>
                  <button type="button" class="${cupCompFilter === 'fnl' ? 'on' : ''}" data-cupcomp="fnl" style="padding:4px 10px;font-size:12px">ФНЛ (${cupSuggestions.filter((c: any) => c.comp === 'fnl').length})</button>
                </div>
                <button type="button" class="btn sm alt" id="btn_autocalc_cup" style="font-weight:700;display:flex;align-items:center;gap:6px">
                  ⚡ Рассчитать по результатам матчей Кубка
                </button>
              </div>
            </div>

            <div class="wrap">
              <table style="font-size:13px">
                <thead>
                  <tr>
                    <th class="l" style="width:240px">Клуб</th>
                    <th class="l" style="width:210px">Стадия в Кубке</th>
                    <th style="width:110px">Побед в отб./гр.</th>
                    <th style="width:170px">Призовые (€)</th>
                    <th class="l">Формула и обоснование</th>
                  </tr>
                </thead>
                <tbody id="cup_rows_tbody">
                  ${cupSuggestions.map((cs: any) => {
                    const csComp = cs.comp || (rplTeams.some((t: any) => t.id === cs.teamId) ? 'rpl' : 'fnl');
                    const visible = cupCompFilter === 'all' || cupCompFilter === csComp;
                    return `
                    <tr data-cup-tid="${cs.teamId}" data-cup-comp="${csComp}" style="display:${visible ? '' : 'none'}">
                      <td class="l">
                        <div class="row" style="gap:8px">
                          ${cs.logo ? `<img class="t-logo xs" src="${cs.logo}" alt="">` : ''}
                          <select class="cup-prize-sel" style="max-width:200px;font-weight:600">
                            <optgroup label="РПЛ">
                              ${rplTeams.map((t: any) => `<option value="${t.id}" ${t.id === cs.teamId ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}
                            </optgroup>
                            <optgroup label="Первая лига (ФНЛ)">
                              ${fnlTeams.map((t: any) => `<option value="${t.id}" ${t.id === cs.teamId ? 'selected' : ''}>${__cliCtx.e(t.name)}</option>`).join('')}
                            </optgroup>
                          </select>
                        </div>
                      </td>
                      <td class="l">
                        <select class="cup-prize-stage" style="width:100%;font-size:12px">
                          <optgroup label="Путь РПЛ">
                            <option value="Групповой этап" ${cs.stage === 'Групповой этап' ? 'selected' : ''}>Групповой этап</option>
                            <option value="1/8 финала" ${cs.stage === '1/8 финала' ? 'selected' : ''}>1/8 финала (+€110K)</option>
                            <option value="1/4 финала" ${cs.stage === '1/4 финала' ? 'selected' : ''}>1/4 финала (+€220K)</option>
                            <option value="Полуфинал Пути РПЛ" ${cs.stage === 'Полуфинал Пути РПЛ' ? 'selected' : ''}>Полуфинал Пути РПЛ (+€330K)</option>
                          </optgroup>
                          <optgroup label="Путь регионов (ФНЛ)">
                            <option value="Путь регионов · Отбор" ${cs.stage === 'Путь регионов · Отбор' ? 'selected' : ''}>Путь регионов · Отбор</option>
                            <option value="Путь регионов · 1/8 финала" ${cs.stage === 'Путь регионов · 1/8 финала' ? 'selected' : ''}>Путь регионов · 1/8 (+€100K)</option>
                            <option value="Путь регионов · 1/4 финала" ${cs.stage === 'Путь регионов · 1/4 финала' ? 'selected' : ''}>Путь регионов · 1/4 (+€200K)</option>
                            <option value="Путь регионов · 1/2 финала" ${cs.stage === 'Путь регионов · 1/2 финала' ? 'selected' : ''}>Путь регионов · 1/2 (+€350K)</option>
                            <option value="Финал Пути регионов" ${cs.stage === 'Финал Пути регионов' ? 'selected' : ''}>Финал Пути регионов (+€550K)</option>
                          </optgroup>
                          <optgroup label="Суперфинал">
                            <option value="Финал (Финалист)" ${cs.stage.includes('Финалист') ? 'selected' : ''}>Финалист Кубка (+€710K)</option>
                            <option value="Финал (Обладатель Кубка)" ${cs.stage.includes('Обладатель') || cs.stage === 'Финал Кубка России' ? 'selected' : ''}>🏆 Обладатель Кубка (+€1 460K)</option>
                          </optgroup>
                        </select>
                      </td>
                      <td>
                        <input type="number" class="cup-prize-gwins" value="${cs.groupWins || 0}" min="0" max="6" style="width:70px;text-align:center;padding:4px">
                      </td>
                      <td>
                        <input type="number" class="cup-prize-amt" value="${cs.prize || 300000}" step="50000" style="width:140px;font-weight:700;padding:4px 8px">
                      </td>
                      <td class="l small muted cup-prize-breakdown">
                        ${__cliCtx.e(cs.breakdown || '')}
                      </td>
                    </tr>
                  `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
            <div>
              <span class="small muted">Сумма призовых:</span>
              <span id="prize_sum_preview" style="font-size:17px;font-weight:800;color:#166534;margin-left:8px">...</span>
            </div>
            <button type="button" class="btn" id="btn_award_prizes_submit" style="background:#16a34a;padding:12px 24px;font-size:15px;font-weight:800;box-shadow:0 4px 14px rgba(22,163,74,0.25)">
              🏆 Начислить призовые в бюджеты клубов
            </button>
          </div>
        </div>

        <div class="panel" style="margin-bottom:18px">
          <h3>💰 Ручное пополнение или корректировка бюджета</h3>
          <p class="muted small">Вы можете в любой момент начислить или списать произвольную сумму со счёта любого клуба РПЛ, ФНЛ и других лиг (спонсорские выплаты, инвестиции владельцев, штрафы КДК и т.д.).</p>
          <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end">
            <div style="flex:2;min-width:200px">
              <label class="small muted">Клуб</label>
              <select id="adj_tid" style="width:100%">
                <optgroup label="РПЛ (${rplTeams.length})">
                  ${rplTeams.map((t: any) => `<option value="${t.id}" ${teamFilterComp === 'rpl' && t.id === rplTeams[0]?.id ? 'selected' : ''}>${__cliCtx.e(t.name)} (РПЛ, баланс: €${((t.budget || 0) / 1_000_000).toFixed(2)}M)</option>`).join('')}
                </optgroup>
                <optgroup label="Первая лига ФНЛ (${fnlTeams.length})">
                  ${fnlTeams.map((t: any) => `<option value="${t.id}" ${teamFilterComp === 'fnl' && t.id === fnlTeams[0]?.id ? 'selected' : ''}>${__cliCtx.e(t.name)} (ФНЛ, баланс: €${((t.budget || 0) / 1_000_000).toFixed(2)}M)</option>`).join('')}
                </optgroup>
                ${otherTeams.length ? `<optgroup label="Другие лиги (${otherTeams.length})">
                  ${otherTeams.map((t: any) => `<option value="${t.id}">${__cliCtx.e(t.name)} (${__cliCtx.e(__cliCtx.compName(t.comp))}, баланс: €${((t.budget || 0) / 1_000_000).toFixed(2)}M)</option>`).join('')}
                </optgroup>` : ''}
              </select>
            </div>
            <div style="flex:1.5;min-width:160px">
              <label class="small muted">Действие</label>
              <select id="adj_mode" style="width:100%">
                <option value="add">➕ Добавить к бюджету</option>
                <option value="subtract">➖ Списать с бюджета</option>
                <option value="set">🟰 Установить точный баланс</option>
              </select>
            </div>
            <div style="flex:1.8;min-width:210px">
              <label class="small muted">Сумма</label>
              <div style="display:flex;gap:6px;align-items:center">
                <input type="number" id="adj_amt" value="1" step="0.1" min="0" style="flex:1;min-width:90px">
                <select id="adj_unit" style="width:110px">
                  <option value="mln" selected>млн €</option>
                  <option value="eur">€ (евро)</option>
                </select>
              </div>
              <div id="adj_amt_hint" class="fee-hint">Итого: €1 000 000</div>
            </div>
            <div style="flex:2.2;min-width:210px">
              <label class="small muted">Обоснование / примечание</label>
              <input id="adj_reason" placeholder="Например: Спонсорский контракт, инвестиции" style="width:100%">
            </div>
            <div style="padding-top:19px">
              <button type="button" class="btn" id="adj_submit">Применить</button>
            </div>
          </div>
          <div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap">
            <span class="small muted">Быстрый выбор:</span>
            <button type="button" class="btn sm alt quick-amt" data-mln="0.5">+500K</button>
            <button type="button" class="btn sm alt quick-amt" data-mln="1">+1 млн</button>
            <button type="button" class="btn sm alt quick-amt" data-mln="3">+3 млн</button>
            <button type="button" class="btn sm alt quick-amt" data-mln="5">+5 млн</button>
            <button type="button" class="btn sm alt quick-amt" data-mln="10">+10 млн</button>
          </div>
        </div>

        <div class="panel" style="margin-bottom:18px">
          <div class="row sp" style="flex-wrap:wrap;gap:10px;margin-bottom:12px">
            <div>
              <h3 style="margin:0">Текущие бюджеты команд (${filteredTeams.length})</h3>
              <p class="muted small" style="margin:4px 0 0">Актуальный финансовый баланс клубов РПЛ, ФНЛ и других дивизионов.</p>
            </div>
            <div class="row" style="gap:8px;flex-wrap:wrap">
              <div class="tabs" style="margin:0">
                <button type="button" class="${teamFilterComp === 'rpl' ? 'on' : ''}" data-bfilter="rpl" style="padding:4px 10px;font-size:12px">РПЛ (${rplTeams.length})</button>
                <button type="button" class="${teamFilterComp === 'fnl' ? 'on' : ''}" data-bfilter="fnl" style="padding:4px 10px;font-size:12px">Первая лига (${fnlTeams.length})</button>
                <button type="button" class="${teamFilterComp === 'all' ? 'on' : ''}" data-bfilter="all" style="padding:4px 10px;font-size:12px">Все клубы (${bTeams.length})</button>
              </div>
              <input id="b_search" placeholder="Поиск клуба..." value="${__cliCtx.e(teamSearchQuery)}" style="width:180px;padding:4px 8px;font-size:13px">
            </div>
          </div>

          <div class="wrap">
            <table>
              <thead>
                <tr>
                  <th class="l">Клуб</th>
                  <th class="l">Лига</th>
                  <th class="l">Город / Стадион</th>
                  <th>Текущий бюджет</th>
                  <th>Действие</th>
                </tr>
              </thead>
              <tbody>
                ${filteredTeams.length ? filteredTeams.map((t: any) => `
                  <tr>
                    <td class="l">
                      <div class="row" style="gap:8px">
                        ${t.logo ? `<img class="t-logo sm" src="${t.logo}" alt="">` : ''}
                        <b>${__cliCtx.e(t.name)}</b>
                      </div>
                    </td>
                    <td class="l"><span class="tag">${__cliCtx.e(__cliCtx.compName(t.comp))}</span></td>
                    <td class="l small muted">${__cliCtx.e(t.city || '')} ${t.stadium ? `· ${__cliCtx.e(t.stadium)}` : ''}</td>
                    <td style="font-size:15px;font-weight:800;color:${(t.budget || 0) < 0 ? '#b91c1c' : '#15803d'}">
                      ${(t.budget || 0) < 0 ? '-€' + Math.abs(Math.round(t.budget || 0)).toLocaleString('ru-RU') : '€' + Math.round(t.budget || 0).toLocaleString('ru-RU')}
                    </td>
                    <td>
                      <button type="button" class="btn sm alt" data-edit-team="${t.id}" data-team-name="${__cliCtx.e(t.name)}" data-team-budget="${t.budget || 0}">
                        💰 Изменить / Пополнить
                      </button>
                    </td>
                  </tr>
                `).join('') : '<tr><td colspan="5" class="empty">Клубы не найдены</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel">
          <div class="row sp" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
            <div>
              <h3 style="margin:0">📜 История бюджета и финансовых операций (${filteredHistory.length}${histFilterComp !== 'all' ? ` из ${bHistory.length}` : ''})</h3>
              <span class="muted small">Полный аудит поступлений, призовых, трансферов и списаний</span>
            </div>
            <div class="tabs" style="margin:0">
              <button type="button" class="${histFilterComp === 'all' ? 'on' : ''}" data-hfilter="all" style="padding:4px 10px;font-size:12px">Все</button>
              <button type="button" class="${histFilterComp === 'rpl' ? 'on' : ''}" data-hfilter="rpl" style="padding:4px 10px;font-size:12px">РПЛ</button>
              <button type="button" class="${histFilterComp === 'fnl' ? 'on' : ''}" data-hfilter="fnl" style="padding:4px 10px;font-size:12px">ФНЛ</button>
            </div>
          </div>

          <div class="wrap">
            <table style="font-size:12.5px">
              <thead>
                <tr>
                  <th class="l">Дата</th>
                  <th class="l">Клуб</th>
                  <th class="l">Категория</th>
                  <th>Сумма операции</th>
                  <th>Баланс после</th>
                  <th class="l">Основание / Примечание</th>
                </tr>
              </thead>
              <tbody>
                ${filteredHistory.length ? filteredHistory.map((h: any) => {
                  const isPositive = (h.amount || 0) >= 0;
                  const hComp = h.comp || bTeams.find((t: any) => t.id === h.teamId)?.comp || '';
                  return `
                    <tr>
                      <td class="l small muted">${h.date ? new Date(h.date).toLocaleDateString('ru-RU') + ' ' + new Date(h.date).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : '—'}</td>
                      <td class="l"><b>${__cliCtx.e(h.teamName || 'Клуб')}</b>${hComp ? ` <span class="tag" style="font-size:10px;padding:1px 5px">${__cliCtx.e(hComp === 'rpl' ? 'РПЛ' : hComp === 'fnl' ? 'ФНЛ' : __cliCtx.compName(hComp))}</span>` : ''}</td>
                      <td class="l">
                        <span class="tag" style="font-size:11px;background:${h.type?.includes('prize') ? '#e0f2fe;color:#0369a1' : h.type?.includes('initial') ? '#fef3c7;color:#92400e' : h.type?.includes('transfer') ? '#f1f5f9;color:#334155' : '#f0fdf4;color:#166534'}">
                          ${__cliCtx.e(h.typeLabel || h.type || 'Операция')}
                        </span>
                      </td>
                      <td style="font-weight:700;color:${isPositive ? '#16a34a' : '#dc2626'}">
                        ${isPositive ? '+' : ''}€${(h.amount || 0).toLocaleString('ru-RU')}
                      </td>
                      <td style="font-weight:700;color:var(--ink)">
                        €${(h.newBudget || 0).toLocaleString('ru-RU')}
                      </td>
                      <td class="l small muted">${__cliCtx.e(h.description || '—')}</td>
                    </tr>
                  `;
                }).join('') : '<tr><td colspan="6" class="empty">История финансовых операций пуста</td></tr>'}
              </tbody>
            </table>
          </div>
        </div>
      `;

      bindBudgetEvents();
      if (preserveSearchFocus) {
        const sEl: any = document.getElementById('b_search');
        if (sEl) {
          sEl.focus();
          const len = sEl.value.length;
          sEl.setSelectionRange(len, len);
        }
      }
    }

    function calculateTotalPrizePreview() {
      let rplSum = 0;
      let fnlSum = 0;
      let cupSum = 0;
      ab.querySelectorAll('.rpl-prize-amt').forEach((inp: any) => { rplSum += Number(inp.value) || 0; });
      ab.querySelectorAll('.fnl-prize-amt').forEach((inp: any) => { fnlSum += Number(inp.value) || 0; });
      ab.querySelectorAll('.cup-prize-amt').forEach((inp: any) => { cupSum += Number(inp.value) || 0; });
      const activeSum = prizeTab === 'fnl' ? fnlSum : prizeTab === 'cup' ? cupSum : rplSum;
      const activeLbl = prizeTab === 'fnl' ? 'ФНЛ' : prizeTab === 'cup' ? 'Кубок' : 'РПЛ';
      const prevEl = document.getElementById('prize_sum_preview');
      if (prevEl) {
        prevEl.textContent = `${activeLbl}: €${activeSum.toLocaleString('ru-RU')} (~€${(activeSum / 1_000_000).toFixed(1)} млн) · Всего (РПЛ+ФНЛ+Кубок): €${(rplSum + fnlSum + cupSum).toLocaleString('ru-RU')}`;
      }
    }

    function bindBudgetEvents() {
      const switchPrizeTab = (tab: any) => {
        prizeTab = tab;
        window.__adminBudgetPrizeTab = tab;
        __cliCtx.$('#prz_rpl_box').style.display = tab === 'rpl' ? 'block' : 'none';
        __cliCtx.$('#prz_fnl_box').style.display = tab === 'fnl' ? 'block' : 'none';
        __cliCtx.$('#prz_cup_box').style.display = tab === 'cup' ? 'block' : 'none';
        __cliCtx.$('#tab_prz_rpl')?.classList.toggle('on', tab === 'rpl');
        __cliCtx.$('#tab_prz_fnl')?.classList.toggle('on', tab === 'fnl');
        __cliCtx.$('#tab_prz_cup')?.classList.toggle('on', tab === 'cup');
        calculateTotalPrizePreview();
      };

      __cliCtx.$('#tab_prz_rpl')?.addEventListener('click', () => switchPrizeTab('rpl'));
      __cliCtx.$('#tab_prz_fnl')?.addEventListener('click', () => switchPrizeTab('fnl'));
      __cliCtx.$('#tab_prz_cup')?.addEventListener('click', () => switchPrizeTab('cup'));

      ab.querySelectorAll('[data-bleague]').forEach((b: any) => {
        b.onclick = () => {
          teamFilterComp = b.dataset.bleague;
          if (teamFilterComp === 'rpl' || teamFilterComp === 'fnl') {
            prizeTab = teamFilterComp;
            if (histFilterComp !== 'all') histFilterComp = teamFilterComp;
          }
          renderBudgetView();
        };
      });

      ab.querySelectorAll('[data-cupcomp]').forEach((b: any) => {
        b.onclick = () => {
          cupCompFilter = b.dataset.cupcomp;
          window.__adminBudgetCupFilter = cupCompFilter;
          ab.querySelectorAll('[data-cupcomp]').forEach((btn: any) => btn.classList.toggle('on', btn.dataset.cupcomp === cupCompFilter));
          ab.querySelectorAll('#cup_rows_tbody tr').forEach((tr: any) => {
            tr.style.display = (cupCompFilter === 'all' || tr.dataset.cupComp === cupCompFilter) ? '' : 'none';
          });
        };
      });

      ab.querySelectorAll('[data-hfilter]').forEach((b: any) => {
        b.onclick = () => {
          histFilterComp = b.dataset.hfilter;
          renderBudgetView();
        };
      });

      __cliCtx.$('#btn_autofill_rpl')?.addEventListener('click', () => {
        rplStandings.forEach((rs: any) => {
          const sel = ab.querySelector(`.rpl-prize-sel[data-place="${rs.place}"]`);
          if (sel) sel.value = rs.teamId;
        });
        __cliCtx.toast('Команды расставлены по текущей турнирной таблице РПЛ');
      });

      __cliCtx.$('#btn_autofill_fnl')?.addEventListener('click', () => {
        fnlStandings.forEach((fs: any) => {
          const sel = ab.querySelector(`.fnl-prize-sel[data-place="${fs.place}"]`);
          if (sel) sel.value = fs.teamId;
        });
        __cliCtx.toast('Команды расставлены по текущей турнирной таблице ФНЛ');
      });

      __cliCtx.$('#btn_autocalc_cup')?.addEventListener('click', () => {
        cupSuggestions.forEach((cs: any) => {
          const row = ab.querySelector(`tr[data-cup-tid="${cs.teamId}"]`);
          if (row) {
            const sel = row.querySelector('.cup-prize-sel');
            const stage = row.querySelector('.cup-prize-stage');
            const gwins = row.querySelector('.cup-prize-gwins');
            const amt = row.querySelector('.cup-prize-amt');
            const bd = row.querySelector('.cup-prize-breakdown');
            if (sel) sel.value = cs.teamId;
            if (stage) stage.value = cs.stage;
            if (gwins) gwins.value = cs.groupWins;
            if (amt) amt.value = cs.prize;
            if (bd) bd.textContent = cs.breakdown;
          }
        });
        calculateTotalPrizePreview();
        __cliCtx.toast('Призовые Кубка рассчитаны по результатам матчей');
      });

      ab.querySelectorAll('.rpl-prize-amt').forEach((inp: any) => {
        inp.oninput = () => {
          const place = inp.dataset.place;
          const val = Number(inp.value) || 0;
          const fmtEl = document.getElementById(`fmt_rpl_${place}`);
          if (fmtEl) fmtEl.textContent = `€${(val / 1_000_000).toFixed(1)}M`;
          calculateTotalPrizePreview();
        };
      });

      ab.querySelectorAll('.fnl-prize-amt').forEach((inp: any) => {
        inp.oninput = () => {
          const place = inp.dataset.place;
          const val = Number(inp.value) || 0;
          const fmtEl = document.getElementById(`fmt_fnl_${place}`);
          if (fmtEl) fmtEl.textContent = `€${(val / 1_000_000).toFixed(2)}M`;
          calculateTotalPrizePreview();
        };
      });

      ab.querySelectorAll('.cup-prize-amt').forEach((inp: any) => {
        inp.oninput = calculateTotalPrizePreview;
      });

      ab.querySelectorAll('[data-bfilter]').forEach((b: any) => {
        b.onclick = () => {
          teamFilterComp = b.dataset.bfilter;
          if (teamFilterComp === 'rpl' || teamFilterComp === 'fnl') {
            prizeTab = teamFilterComp;
          }
          renderBudgetView();
        };
      });

      const searchInp = document.getElementById('b_search');
      if (searchInp) {
        searchInp.oninput = (ev: any) => {
          teamSearchQuery = ev.target.value;
          renderBudgetView(true);
        };
      }

      const updateAdjPreview = () => {
        const amtInp: any = (document.getElementById('adj_amt') as any);
        const unitSel: any = (document.getElementById('adj_unit') as any);
        const hintEl = document.getElementById('adj_amt_hint');
        if (!amtInp || !hintEl) return;
        const val = Number(String(amtInp.value || '').replace(/\s+/g, '').replace(',', '.'));
        const isMln = (unitSel?.value || 'mln') === 'mln';
        if (!Number.isFinite(val) || val < 0) {
          hintEl.textContent = 'Введите корректную сумму';
          hintEl.className = 'fee-hint err';
          return;
        }
        const eur = Math.round(isMln ? val * 1_000_000 : val);
        hintEl.textContent = `Итого: €${eur.toLocaleString('ru-RU')}${eur > 0 ? ` (${(eur / 1_000_000).toFixed(2).replace(/\.?0+$/, '')} млн €)` : ''}`;
        hintEl.className = eur === 0 ? 'fee-hint zero' : 'fee-hint';
      };

      const adjAmtInp = (document.getElementById('adj_amt') as any);
      const adjUnitSel = (document.getElementById('adj_unit') as any);
      if (adjAmtInp) adjAmtInp.oninput = updateAdjPreview;
      if (adjUnitSel) {
        adjUnitSel.onchange = () => {
          const cur = Number(String(adjAmtInp?.value || '').replace(',', '.'));
          if (adjAmtInp && Number.isFinite(cur)) {
            if (adjUnitSel.value === 'eur' && cur < 1000) adjAmtInp.value = Math.round(cur * 1_000_000);
            else if (adjUnitSel.value === 'mln' && cur >= 1000) adjAmtInp.value = parseFloat((cur / 1_000_000).toFixed(6));
            adjAmtInp.step = adjUnitSel.value === 'mln' ? '0.1' : '100000';
          }
          updateAdjPreview();
        };
      }
      updateAdjPreview();

      ab.querySelectorAll('.quick-amt').forEach((b: any) => {
        b.onclick = () => {
          const mln = Number(b.dataset.mln);
          if (!adjAmtInp) return;
          adjAmtInp.value = (adjUnitSel?.value || 'mln') === 'mln' ? mln : Math.round(mln * 1_000_000);
          updateAdjPreview();
        };
      });

      __cliCtx.$('#adj_submit')?.addEventListener('click', async () => {
        const teamId = __cliCtx.$('#adj_tid').value;
        const mode = __cliCtx.$('#adj_mode').value;
        const amount = __cliCtx.$('#adj_amt').value;
        const unit = __cliCtx.$('#adj_unit')?.value || 'mln';
        const reason = __cliCtx.$('#adj_reason').value;
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/budget/adjust', { teamId, mode, amount, unit, reason }), 'Бюджет обновлен');
        if (r) re();
      });

      ab.querySelectorAll('[data-edit-team]').forEach((b: any) => {
        b.onclick = () => {
          const tid = b.dataset.editTeam;
          const tname = b.dataset.teamName;
          const tbudget = Number(b.dataset.teamBudget) || 0;

          const m = __cliCtx.modal(`
            <h3>💰 Корректировка бюджета: ${__cliCtx.e(tname)}</h3>
            <div style="background:#f0fdf4;padding:10px 14px;border-radius:8px;border:1px solid #86efac;margin-bottom:14px">
              Текущий баланс клуба: <b style="font-size:18px;color:#166534">€${tbudget.toLocaleString('ru-RU')}</b>
            </div>
            <label>Операция</label>
            <select id="m_adj_mode">
              <option value="add">➕ Добавить к бюджету (+)</option>
              <option value="subtract">➖ Списать с бюджета (-)</option>
              <option value="set">🟰 Установить точную сумму (=)</option>
            </select>
            <label style="margin-top:8px">Сумма</label>
            <div style="display:flex;gap:6px;align-items:center">
              <input type="number" id="m_adj_amt" value="1" step="0.1" min="0" style="flex:1">
              <select id="m_adj_unit" style="width:115px">
                <option value="mln" selected>млн €</option>
                <option value="eur">€ (евро)</option>
              </select>
            </div>
            <div id="m_adj_hint" class="fee-hint">Итого: €1 000 000</div>
            <div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap">
              <button type="button" class="btn sm alt m-q-amt" data-mln="0.5">+500K</button>
              <button type="button" class="btn sm alt m-q-amt" data-mln="1">+1 млн</button>
              <button type="button" class="btn sm alt m-q-amt" data-mln="5">+5 млн</button>
              <button type="button" class="btn sm alt m-q-amt" data-mln="10">+10 млн</button>
            </div>
            <label style="margin-top:8px">Обоснование / комментарий</label>
            <input id="m_adj_reason" placeholder="Например: Спонсорский контракт">
            <div class="row" style="margin-top:16px;justify-content:flex-end;gap:8px">
              <button class="btn alt" id="m_adj_cancel">Отмена</button>
              <button class="btn" id="m_adj_save">Сохранить</button>
            </div>
          `, (mEl: any) => {
            const mInp = mEl.querySelector('#m_adj_amt');
            const mUnit = mEl.querySelector('#m_adj_unit');
            const mHint = mEl.querySelector('#m_adj_hint');
            const updateMPreview = () => {
              const val = Number(String(mInp?.value || '').replace(/\s+/g, '').replace(',', '.'));
              const isMln = (mUnit?.value || 'mln') === 'mln';
              if (!Number.isFinite(val) || val < 0) {
                mHint.textContent = 'Введите корректную сумму';
                mHint.className = 'fee-hint err';
                return;
              }
              const eur = Math.round(isMln ? val * 1_000_000 : val);
              mHint.textContent = `Итого: €${eur.toLocaleString('ru-RU')}${eur > 0 ? ` (${(eur / 1_000_000).toFixed(2).replace(/\.?0+$/, '')} млн €)` : ''}`;
              mHint.className = eur === 0 ? 'fee-hint zero' : 'fee-hint';
            };
            if (mInp) mInp.oninput = updateMPreview;
            if (mUnit) {
              mUnit.onchange = () => {
                const cur = Number(String(mInp?.value || '').replace(',', '.'));
                if (mInp && Number.isFinite(cur)) {
                  if (mUnit.value === 'eur' && cur < 1000) mInp.value = Math.round(cur * 1_000_000);
                  else if (mUnit.value === 'mln' && cur >= 1000) mInp.value = parseFloat((cur / 1_000_000).toFixed(6));
                  mInp.step = mUnit.value === 'mln' ? '0.1' : '100000';
                }
                updateMPreview();
              };
            }
            updateMPreview();
            mEl.querySelector('#m_adj_cancel').onclick = () => m.remove();
            mEl.querySelectorAll('.m-q-amt').forEach((qb: any) => qb.onclick = () => {
              const mln = Number(qb.dataset.mln);
              mInp.value = (mUnit?.value || 'mln') === 'mln' ? mln : Math.round(mln * 1_000_000);
              updateMPreview();
            });
            mEl.querySelector('#m_adj_save').onclick = async () => {
              const mode = mEl.querySelector('#m_adj_mode').value;
              const amount = mEl.querySelector('#m_adj_amt').value;
              const unit = mUnit?.value || 'mln';
              const reason = mEl.querySelector('#m_adj_reason').value;
              const res = await __cliCtx.act(() => __cliCtx.api('/admin/budget/adjust', { teamId: tid, mode, amount, unit, reason }), 'Бюджет клуба обновлён');
              if (res) {
                m.remove();
                re();
              }
            };
          });
        };
      });

      __cliCtx.$('#btn_award_prizes_submit')?.addEventListener('click', () => {
        const rplAwards: any = [];
        ab.querySelectorAll('.rpl-prize-sel').forEach((sel: any) => {
          const place = Number(sel.dataset.place);
          const teamId = sel.value;
          const amtInp = ab.querySelector(`.rpl-prize-amt[data-place="${place}"]`);
          const prize = Number(amtInp?.value) || 0;
          if (teamId && prize > 0) {
            const teamObj = bTeams.find((t: any) => t.id === teamId);
            rplAwards.push({ place, teamId, teamName: teamObj?.name || 'Клуб', prize });
          }
        });

        const fnlAwards: any = [];
        ab.querySelectorAll('.fnl-prize-sel').forEach((sel: any) => {
          const place = Number(sel.dataset.place);
          const teamId = sel.value;
          const amtInp = ab.querySelector(`.fnl-prize-amt[data-place="${place}"]`);
          const prize = Number(amtInp?.value) || 0;
          if (teamId && prize > 0) {
            const teamObj = bTeams.find((t: any) => t.id === teamId);
            fnlAwards.push({ place, teamId, teamName: teamObj?.name || 'Клуб', prize });
          }
        });

        const cupAwards: any = [];
        ab.querySelectorAll('#cup_rows_tbody tr').forEach((row: any) => {
          const sel = row.querySelector('.cup-prize-sel');
          const stage = row.querySelector('.cup-prize-stage');
          const gwins = row.querySelector('.cup-prize-gwins');
          const amt = row.querySelector('.cup-prize-amt');
          const teamId = sel?.value;
          const prize = Number(amt?.value) || 0;
          if (teamId && prize > 0) {
            const teamObj = bTeams.find((t: any) => t.id === teamId);
            cupAwards.push({
              teamId,
              teamName: teamObj?.name || 'Клуб',
              stageLabel: stage?.value || 'Кубок России',
              wins: Number(gwins?.value) || 0,
              prize
            });
          }
        });

        if (!rplAwards.length && !fnlAwards.length && !cupAwards.length) {
          __cliCtx.toast('Выберите хотя бы один клуб для начисления', true);
          return;
        }

        const buildSelectedAwards = (useRpl: any, useFnl: any, useCup: any) => {
          const clubMap: any = {};
          const addEntry = (teamId: any, name: any, prize: any, detail: any) => {
            clubMap[teamId] = clubMap[teamId] || { name, total: 0, details: [] };
            clubMap[teamId].total += prize;
            clubMap[teamId].details.push(detail);
          };
          if (useRpl) {
            for (const a of rplAwards) addEntry(a.teamId, a.teamName, a.prize, `${a.place} место РПЛ: €${(a.prize / 1_000_000).toFixed(2)}M`);
          }
          if (useFnl) {
            for (const a of fnlAwards) addEntry(a.teamId, a.teamName, a.prize, `${a.place} место ФНЛ: €${(a.prize / 1_000_000).toFixed(2)}M`);
          }
          if (useCup) {
            for (const a of cupAwards) addEntry(a.teamId, a.teamName, a.prize, `Кубок (${a.stageLabel}): €${(a.prize / 1_000_000).toFixed(2)}M`);
          }
          const clubList = Object.values(clubMap).sort((a: any, b: any) => b.total - a.total);
          const totalPrizeSum = clubList.reduce((acc: any, c: any) => acc + c.total, 0);
          return { clubList, totalPrizeSum };
        };

        const m = __cliCtx.modal(`
          <div class="row sp" style="margin-bottom:12px">
            <h3 style="margin:0;color:#166534">🏆 Подтверждение начисления призовых</h3>
            <button type="button" class="btn alt sm" id="m_prz_close">✕</button>
          </div>
          <div style="display:flex;gap:12px;flex-wrap:wrap;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:10px 12px;margin-bottom:10px">
            <label style="display:flex;align-items:center;gap:6px;margin:0;font-weight:700;cursor:pointer"><input type="checkbox" id="m_prz_inc_rpl" ${prizeTab === 'rpl' ? 'checked' : ''} style="width:auto"> 🏆 РПЛ (${rplAwards.length})</label>
            <label style="display:flex;align-items:center;gap:6px;margin:0;font-weight:700;cursor:pointer"><input type="checkbox" id="m_prz_inc_fnl" ${prizeTab === 'fnl' ? 'checked' : ''} style="width:auto"> 🥈 ФНЛ (${fnlAwards.length})</label>
            <label style="display:flex;align-items:center;gap:6px;margin:0;font-weight:700;cursor:pointer"><input type="checkbox" id="m_prz_inc_cup" ${prizeTab === 'cup' ? 'checked' : ''} style="width:auto"> 🍷 Кубок (${cupAwards.length})</label>
          </div>
          <p class="small muted" id="m_prz_summary"></p>
          <div id="m_prz_list" style="max-height:46vh;overflow-y:auto;border:1px solid var(--line);border-radius:8px;padding:8px;margin:12px 0;background:#f8fafc"></div>
          <div class="warn small" style="margin-bottom:14px">
            ⚠️ Средства будут немедленно зачислены на балансы выбранных клубов, а в журнал аудита будут добавлены официальные бухгалтерские записи.
          </div>
          <div class="row sp" style="margin-top:16px">
            <button type="button" class="btn alt" id="m_prz_cancel">Отмена</button>
            <button type="button" class="btn" id="m_prz_confirm" style="background:#16a34a;font-weight:800;padding:10px 20px">
              ✅ Подтвердить и начислить призовые
            </button>
          </div>
        `, (mEl: any) => {
          const chkRpl: any = mEl.querySelector('#m_prz_inc_rpl');
          const chkFnl: any = mEl.querySelector('#m_prz_inc_fnl');
          const chkCup: any = mEl.querySelector('#m_prz_inc_cup');
          const sumEl = mEl.querySelector('#m_prz_summary');
          const listEl = mEl.querySelector('#m_prz_list');
          const confirmBtn = mEl.querySelector('#m_prz_confirm');

          const refreshModalPreview = () => {
            const { clubList, totalPrizeSum }: any = buildSelectedAwards(chkRpl.checked, chkFnl.checked, chkCup.checked);
            sumEl.innerHTML = clubList.length
              ? `Выплат будет начислено для <b>${clubList.length} клубов</b> на общую сумму <b>€${totalPrizeSum.toLocaleString('ru-RU')}</b> (~€${(totalPrizeSum / 1_000_000).toFixed(1)} млн).`
              : 'Выберите хотя бы один турнир выше для начисления призовых.';
            listEl.innerHTML = clubList.length
              ? clubList.map((c: any, i: any) => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 6px;border-bottom:1px solid #e2e8f0;font-size:13px">
                  <div>
                    <b style="font-size:14px">${i + 1}. ${__cliCtx.e(c.name)}</b>
                    <div class="small muted">${__cliCtx.e(c.details.join(' + '))}</div>
                  </div>
                  <div style="font-weight:800;color:#15803d;font-size:14px">
                    +€${c.total.toLocaleString('ru-RU')}
                  </div>
                </div>
              `).join('')
              : '<div class="empty">Нет выбранных выплат</div>';
            confirmBtn.disabled = !clubList.length;
          };

          [chkRpl, chkFnl, chkCup].forEach((c: any) => c.onchange = refreshModalPreview);
          refreshModalPreview();

          mEl.querySelector('#m_prz_close').onclick = () => m.remove();
          mEl.querySelector('#m_prz_cancel').onclick = () => m.remove();
          confirmBtn.onclick = async () => {
            const payload = {
              rplAwards: chkRpl.checked ? rplAwards : [],
              fnlAwards: chkFnl.checked ? fnlAwards : [],
              cupAwards: chkCup.checked ? cupAwards : []
            };
            const res = await __cliCtx.act(() => __cliCtx.api('/admin/budget/award-prizes', payload), 'Призовые успешно начислены!');
            if (res) {
              m.remove();
              re();
            }
          };
        });
      });

      calculateTotalPrizePreview();
    }

    renderBudgetView();
  }
  else if (__cliCtx.AT === 'aiq') {
    const q = await __cliCtx.api('/admin/ai-queue');
    if (renderSeq !== __cliCtx.ADMIN_RENDER_SEQ || !ab.isConnected) return;
    const fmt = (ms: any) => new Date(ms).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
    const hm = (ms: any) => new Date(ms).toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const ST: Record<string, any> = { wait: ['ждёт', '#2563eb'], queued: ['в очереди на запрос', '#b45309'], gen: ['идёт запрос к ИИ', '#b45309'], hold: ['готов, ждёт начала', '#166534'], live: ['в эфире', '#dc2626'], retry: ['ошибка — автоповтор', '#d97706'], overdue: ['пропущен (запуск вручную)', '#6b7280'], excluded: ['исключён из автозапуска', '#6b7280'], error: ['ошибка — нужен ручной запуск', '#dc2626'] };
    ab.innerHTML = `
    <div class="panel"><h3>Очередь нейросети</h3>
      <p class="muted small" style="margin:0 0 8px">ИИ доступен только администратору. По расписанию реального времени сами играются <b>РПЛ, Кубок России (и Суперкубок), переходные и товарищеские матчи</b>: запрос уходит за ${q.leadSec} с до начала и только для этого матча (${q.items.some((i: any) => !i.light) ? '2 запроса: по тайму' : 'по тайму'}). Первая и Вторая лиги и Медиалига запускаются только вручную и симулируются одним запросом — счёт и статистика.</p>
      <div class="row" style="gap:14px;flex-wrap:wrap;margin-bottom:8px;align-items:center">
        <span class="tag" style="background:${q.auto ? '#f0fdf4' : '#fef2f2'};color:${q.auto ? '#166534' : '#991b1b'}">Автозапуск: ${q.auto ? 'включён' : 'выключен'}</span>
        <button class="btn sm ${q.auto ? 'alt' : ''}" id="aq_toggle_auto">${q.auto ? '⏸ Выключить автозапуск' : '▶ Включить автозапуск'}</button>
        <span class="tag">Ключей: ${q.keys}${q.keysCooling ? ` (на паузе: ${q.keysCooling})` : ''}</span>
        <span class="tag">Идёт запросов: ${q.running} · в очереди: ${q.queued}</span>
        <span class="tag">За час: ${q.lastHour.ok} успешных, ${q.lastHour.fail} ошибок</span>
      </div>
      <div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap">
        <div><label>Запрос за … сек до матча</label><input id="aq_lead" type="number" min="0" max="900" value="${q.leadSec}" style="width:120px"></div>
        <div><label>Макс. запросов на матч</label><input id="aq_cap" type="number" min="1" value="${q.maxAiCalls}" style="width:120px"></div>
        <div><label>Матчей одновременно</label><input id="aq_par" type="number" min="1" value="${q.parallel}" style="width:120px"></div>
        <button class="btn sm" id="aq_save">Сохранить</button>
      </div>
    </div>
    <div class="panel"><h3>Запланированные симуляции (ближайшие 14 дней)</h3>
      ${q.items.length ? `<div class="wrap"><table><thead><tr><th class="l">Матч</th><th class="l">Турнир</th><th class="l">Начало</th><th class="l">Запрос к ИИ</th><th>Запросов</th><th class="l">Статус</th><th></th></tr></thead><tbody>${q.items.map((i: any) => {
        const [t, c] = ST[i.state] || [i.state, '#111'];
        return `<tr><td class="l">${__cliCtx.e(i.home)} — ${__cliCtx.e(i.away)}</td><td class="l">${__cliCtx.e(i.comp)}<div class="muted small">${__cliCtx.e(i.round || '')}</div></td><td class="l">${fmt(i.startAt)}</td><td class="l">${i.auto ? hm(i.triggerAt).slice(0, 8) + ' · ' + fmt(i.triggerAt).slice(0, 5) : '<span class="muted">вручную</span>'}</td><td>${i.aiCalls ? i.aiCalls + ' / ' : ''}${i.requests}${i.light ? ' (сводка)' : ''}</td><td class="l"><span style="color:${c};font-weight:600">${t}</span>${i.genProgress && i.genProgress.upToMin > 0 ? `<div class="small" style="color:#166534;font-weight:600">✓ Готово до ${Number(i.genProgress.upToMin)}' — продолжит с ${Number(i.genProgress.nextFromMin || (i.genProgress.upToMin + 1))}'</div>` : ''}${i.err ? `<div class="muted small">${__cliCtx.e(i.err)}</div>` : ''}</td><td><div class="row" style="gap:4px;justify-content:flex-end">
          ${i.state === 'queued' ? `<button class="btn alt sm" data-qdeq="${i.id}">Убрать из очереди</button>` : ''}
          ${['wait', 'hold', 'overdue', 'error', 'excluded'].includes(i.state) ? `<button class="btn sm" data-qrun="${i.id}">Запустить сейчас</button>` : ''}
          ${i.auto && ['wait', 'error', 'overdue'].includes(i.state) ? `<button class="btn alt sm" data-qtog="${i.id}" data-v="1">Исключить из авто</button>` : ''}
          ${i.auto && i.state === 'excluded' ? `<button class="btn alt sm" data-qtog="${i.id}" data-v="0">Вернуть в авто</button>` : ''}
        </div></td></tr>`;
      }).join('')}</tbody></table></div>` : '<div class="empty">Нет матчей в очереди и на ближайшие 14 дней.</div>'}
    </div>`;
    const aqToggleBtn = __cliCtx.$('#aq_toggle_auto');
    if (aqToggleBtn) aqToggleBtn.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/settings', { auto: !q.auto }), !q.auto ? 'Автозапуск включён' : 'Автозапуск выключен');
      re();
    };
    const aqSaveBtn = __cliCtx.$('#aq_save');
    if (aqSaveBtn) aqSaveBtn.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/settings', { aiLeadSec: +(__cliCtx.$('#aq_lead')?.value || 0), maxAiCalls: +(__cliCtx.$('#aq_cap')?.value || 10), aiParallel: +(__cliCtx.$('#aq_par')?.value || 2) }), 'Сохранено');
      re();
    };
    ab.querySelectorAll('[data-qrun]').forEach((b: any) => b.onclick = async () => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/run', { fid: b.dataset.qrun }), 'Матч запущен');
      if (r) setTimeout(re, 800);
    });
    ab.querySelectorAll('[data-qtog]').forEach((b: any) => b.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/ai-queue/toggle', { id: b.dataset.qtog, noAuto: b.dataset.v === '1' }), b.dataset.v === '1' ? 'Исключён из автозапуска' : 'Возвращён в автозапуск');
      re();
    });
    ab.querySelectorAll('[data-qdeq]').forEach((b: any) => b.onclick = async () => {
      await __cliCtx.act(() => __cliCtx.api('/admin/ai-queue/dequeue', { id: b.dataset.qdeq }), 'Убран из очереди');
      re();
    });
  }
  else if (__cliCtx.AT === 'aihistory') {
    ab.innerHTML = `
      <div class="panel" style="background:linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);border:1px solid #bbf7d0">
        <div class="row sp" style="flex-wrap:wrap;gap:12px;align-items:flex-start">
          <div style="flex:1;min-width:280px">
            <h2 style="margin:0 0 6px;color:#065f46">📜 История запросов к нейросети (ИИ)</h2>
            <div class="small" style="color:#047857">
              Полный журнал всех обращений к искусственному интеллекту: симуляция матчей, генерация портретов игроков, жеребьевка и трансферы. Показан точный текст каждого отправленного запроса (промпт) и полученный ответ.
            </div>
          </div>
          <div class="row" style="gap:8px">
            <button class="btn sm" id="aih_reload">🔄 Обновить</button>
            <button class="btn sm red" id="aih_clear">🗑 Очистить историю</button>
          </div>
        </div>
        <div id="aih_stats" class="row" style="gap:12px;margin-top:14px;flex-wrap:wrap"></div>
      </div>

      <div class="panel" style="padding:14px 18px;margin-bottom:14px">
        <div class="row" style="gap:12px;flex-wrap:wrap;align-items:flex-end">
          <div style="flex:2;min-width:240px">
            <label style="font-size:12px;font-weight:600;margin-bottom:4px">Поиск по тексту запроса / ответу / ошибке</label>
            <input id="aih_search" placeholder="Введите слово или фразу из промпта..." style="width:100%">
          </div>
          <div style="flex:1;min-width:160px">
            <label style="font-size:12px;font-weight:600;margin-bottom:4px">Тип задачи</label>
            <select id="aih_filter_task" style="width:100%"><option value="">Все задачи</option></select>
          </div>
          <div style="flex:1;min-width:140px">
            <label style="font-size:12px;font-weight:600;margin-bottom:4px">Статус</label>
            <select id="aih_filter_status" style="width:100%">
              <option value="">Все статусы</option>
              <option value="ok">✅ Только успешные</option>
              <option value="error">❌ Только ошибки</option>
            </select>
          </div>
        </div>
      </div>

      <div id="aih_list">Загрузка истории...</div>
    `;

    const loadHistory = async () => {
      if (__cliCtx.AT !== 'aihistory' || !isAlive()) return;
      const q = encodeURIComponent(ab.querySelector('#aih_search')?.value || '');
      const task = encodeURIComponent(ab.querySelector('#aih_filter_task')?.value || '');
      const status = encodeURIComponent(ab.querySelector('#aih_filter_status')?.value || '');
      const res = await __cliCtx.api(`/admin/ai-history?q=${q}&task=${task}&status=${status}&limit=100`);
      if (__cliCtx.AT !== 'aihistory' || !isAlive()) return;
      const listEl = ab.querySelector('#aih_list');
      const statsEl = ab.querySelector('#aih_stats');
      if (!listEl || !statsEl) return;
      if (!res || !res.ok) {
        listEl.innerHTML = '<div class="empty">Не удалось загрузить историю.</div>';
        return;
      }

      const st = res.stats || { total: 0, ok: 0, errors: 0, avgMs: 0 };
      statsEl.innerHTML = `
        <span class="tag" style="background:#fff;border:1px solid #a7f3d0;font-weight:700;color:#065f46;padding:5px 12px">Всего запросов: ${st.total}</span>
        <span class="tag" style="background:#dcfce7;border:1px solid #86efac;font-weight:700;color:#166534;padding:5px 12px">✅ Успешно: ${st.ok}</span>
        <span class="tag" style="background:#fee2e2;border:1px solid #fca5a5;font-weight:700;color:#991b1b;padding:5px 12px">❌ Ошибок: ${st.errors}</span>
        <span class="tag" style="background:#f1f5f9;border:1px solid #cbd5e1;font-weight:700;color:#334155;padding:5px 12px">⚡ Среднее время: ${st.avgMs} мс</span>
      `;

      const sel = ab.querySelector('#aih_filter_task');
      if (sel && sel.options.length <= 1 && res.tasks) {
        res.tasks.forEach((t: any) => {
          const opt = document.createElement('option');
          opt.value = t;
          opt.textContent = t;
          sel.appendChild(opt);
        });
      }

      if (!res.items || !res.items.length) {
        listEl.innerHTML = '<div class="panel empty" style="text-align:center;padding:36px">Пока нет записей в истории запросов к ИИ. Как только нейросеть получит запрос (симуляция матча, создание портрета игрока и др.), он сразу отобразится здесь с полным текстом.</div>';
        return;
      }

      listEl.innerHTML = res.items.map((item: any, idx: any) => {
        const timeStr = item.iso ? new Date(item.iso).toLocaleString('ru-RU') : (item.ts ? new Date(item.ts).toLocaleString('ru-RU') : '—');
        const isOk = item.ok;
        const provBadge = item.provider ? `<span class="tag" style="background:#e0f2fe;color:#0369a1;border-color:#bae6fd;font-weight:600">${__cliCtx.e(item.provider)}${item.model ? ': ' + __cliCtx.e(item.model) : ''}</span>` : '';
        const taskBadge = `<span class="tag" style="background:#ede9fe;color:#5b21b6;border-color:#ddd6fe;font-weight:700">${__cliCtx.e(item.task || 'Запрос')}</span>`;
        const statusBadge = isOk
          ? `<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac;font-weight:700">✅ Успешно (${item.ms || 0} мс)</span>`
          : `<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5;font-weight:700">❌ Ошибка (${item.ms || 0} мс)</span>`;

        const promptPreview = item.userPrompt ? __cliCtx.e(item.userPrompt.slice(0, 180) + (item.userPrompt.length > 180 ? '…' : '')) : '<i class="muted">текст отсутствует</i>';

        return `
          <div class="panel" style="border-left:4px solid ${isOk ? '#22c55e' : '#ef4444'};margin-bottom:12px;padding:14px 16px">
            <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px">
              <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">
                <b style="font-size:13px;color:#475569">${timeStr}</b>
                ${taskBadge}
                ${provBadge}
                ${statusBadge}
              </div>
              <div>
                <button class="btn sm alt aih-toggle" data-idx="${idx}" style="font-size:12px">👁 Показать полный текст</button>
              </div>
            </div>

            <div style="font-size:13px;color:#1e293b;margin:6px 0;line-height:1.4">
              <b>Текст запроса (начало):</b> <span style="font-family:ui-monospace,monospace;background:#f8fafc;padding:2px 6px;border-radius:4px;border:1px solid #e2e8f0">${promptPreview}</span>
            </div>

            ${!isOk && item.err ? `<div class="warn" style="margin:8px 0;padding:8px 12px;font-size:13px"><b>Ошибка выполнения:</b> ${__cliCtx.e(item.err)}</div>` : ''}

            <div id="aih_detail_${idx}" style="display:none;margin-top:14px;padding-top:14px;border-top:1px dashed var(--line)">
              <div style="margin-bottom:14px">
                <div class="row sp" style="margin-bottom:6px">
                  <label style="font-weight:800;color:#0f172a;margin:0">📥 Точный текст отправленного запроса (User Prompt):</label>
                  <button class="btn sm aih-copy" data-target="aih_prompt_${idx}" style="font-size:11px">📋 Скопировать текст запроса</button>
                </div>
                <pre id="aih_prompt_${idx}" style="margin:0;padding:12px;background:#0f172a;color:#f8fafc;border-radius:8px;font:12px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-word;max-height:360px;overflow-y:auto">${__cliCtx.e(item.userPrompt || '(пусто)')}</pre>
              </div>

              ${item.systemPrompt ? `
                <div style="margin-bottom:14px">
                  <div class="row sp" style="margin-bottom:6px">
                    <label style="font-weight:700;color:#475569;margin:0">⚙️ Системная инструкция (System Prompt):</label>
                    <button class="btn sm aih-copy" data-target="aih_sys_${idx}" style="font-size:11px">📋 Скопировать</button>
                  </div>
                  <pre id="aih_sys_${idx}" style="margin:0;padding:10px;background:#f1f5f9;color:#334155;border-radius:6px;font:11px/1.4 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-word;max-height:180px;overflow-y:auto">${__cliCtx.e(item.systemPrompt)}</pre>
                </div>
              ` : ''}

              <div>
                <div class="row sp" style="margin-bottom:6px">
                  <label style="font-weight:800;color:#0f172a;margin:0">📤 Ответ нейросети (AI Response):</label>
                  <button class="btn sm aih-copy" data-target="aih_resp_${idx}" style="font-size:11px">📋 Скопировать ответ</button>
                </div>
                <pre id="aih_resp_${idx}" style="margin:0;padding:12px;background:#1e293b;color:#e2e8f0;border-radius:8px;font:12px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap;word-break:break-word;max-height:360px;overflow-y:auto">${__cliCtx.e(item.response || (item.ok ? '(пустой ответ)' : item.err || 'Ошибка'))}</pre>
              </div>
            </div>
          </div>
        `;
      }).join('');

      ab.querySelectorAll('.aih-toggle').forEach((b: any) => {
        b.onclick = () => {
          const det = __cliCtx.$(`#aih_detail_${b.dataset.idx}`);
          if (det) {
            const isHidden = det.style.display === 'none';
            det.style.display = isHidden ? 'block' : 'none';
            b.textContent = isHidden ? '✕ Скрыть текст' : '👁 Показать полный текст';
          }
        };
      });

      ab.querySelectorAll('.aih-copy').forEach((b: any) => {
        b.onclick = () => {
          const el = __cliCtx.$(`#${b.dataset.target}`);
          if (el) {
            navigator.clipboard.writeText(el.innerText || el.textContent || '').then(() => {
              const old = b.textContent;
              b.textContent = '✅ Скопировано!';
              setTimeout(() => { b.textContent = old; }, 1500);
            }).catch(() => __cliCtx.toast('Не удалось скопировать'));
          }
        };
      });
    };

    let searchTimer: any;
    const aihSearch = ab.querySelector('#aih_search');
    const aihTask = ab.querySelector('#aih_filter_task');
    const aihStatus = ab.querySelector('#aih_filter_status');
    const aihReload = ab.querySelector('#aih_reload');
    const aihClear = ab.querySelector('#aih_clear');
    if (aihSearch) aihSearch.oninput = () => { clearTimeout(searchTimer); searchTimer = setTimeout(loadHistory, 300); };
    if (aihTask) aihTask.onchange = loadHistory;
    if (aihStatus) aihStatus.onchange = loadHistory;
    if (aihReload) aihReload.onclick = loadHistory;
    if (aihClear) aihClear.onclick = async () => {
      if (confirm('Вы уверены, что хотите полностью очистить журнал истории запросов к ИИ?')) {
        await __cliCtx.act(() => __cliCtx.api('/admin/ai-history/clear', {}), 'История ИИ очищена');
        loadHistory();
      }
    };

    loadHistory();
  }
  else if (__cliCtx.AT === 'ads') {
    const ext = await __cliCtx.ensureExt();
    if (__cliCtx.AT !== 'ads' || !isAlive()) return;
    await ext.renderAdminAdsTab(ab, ov, re);
  }
  else if (__cliCtx.AT === 'ad_errors') {
    const ext = await __cliCtx.ensureExt();
    if (__cliCtx.AT !== 'ad_errors' || !isAlive()) return;
    await ext.renderAdminAdErrorsTab(ab, ov, re);
  }
  else if (__cliCtx.AT === 'fines') {
    const fnExt = await __cliCtx.ensureFines();
    if (__cliCtx.AT !== 'fines' || !isAlive()) return;
    await fnExt.renderAdminFinesTab(ab, ov, re);
  }
  else if (__cliCtx.AT === 'board_goals') {
    const bgExt = await __cliCtx.ensureBoardGoals();
    if (__cliCtx.AT !== 'board_goals' || !isAlive()) return;
    await bgExt.renderAdminBoardGoalsTab(ab, re, { api: __cliCtx.api, e: __cliCtx.e, toast: __cliCtx.toast, teamLogo: __cliCtx.teamLogo });
  }
  else if (__cliCtx.AT === 'fan_awards') {
    const faExt = await __cliCtx.ensureFanAwards();
    if (__cliCtx.AT !== 'fan_awards' || !isAlive()) return;
    await faExt.renderAdminFanAwardsTab(ab, { api: __cliCtx.api, e: __cliCtx.e, toast: __cliCtx.toast, teamLogo: __cliCtx.teamLogo, isAdmin: () => __cliCtx.S.me?.role === 'admin' });
  }
  else if (__cliCtx.AT === 'stability') {
    const stbExt = await __cliCtx.ensureStability();
    if (__cliCtx.AT !== 'stability' || !isAlive()) return;
    await stbExt.renderAdminStabilityTab(ab, ov, re, {
      api: __cliCtx.api,
      act: __cliCtx.act,
      e: __cliCtx.e,
      toast: __cliCtx.toast,
      getToken: () => __cliCtx.S.tok || '',
      getCode: () => __cliCtx.S.code || ''
    });
  }
  else if (__cliCtx.AT === 'diagnostics') {
    await renderAdminDiagnosticsTab(ab, {
      api: __cliCtx.api,
      e: __cliCtx.e,
      toast: __cliCtx.toast
    }, () => __cliCtx.AT === 'diagnostics' && isAlive());
  }
  else if (__cliCtx.AT === 'ai') {
    ab.innerHTML = '<div class="panel">Загрузка данных ИИ и ключей…</div>';
    const fmtNum = (n: any) => Number(n || 0).toLocaleString('ru-RU');
    const fmtTime = (ms: any) => ms ? new Date(ms).toLocaleTimeString('ru-RU') : '—';
    const statusBadge = (st: any, sec: any) => {
      if (st === 'ready') return '<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac;font-weight:700">🟢 Активен</span>';
      if (st === 'cooling') return `<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fcd34d;font-weight:700">⏳ Пауза 429${sec ? ` (${sec}с)` : ''}</span>`;
      if (st === 'daily_limit') return `<span class="tag" style="background:#ffedd5;color:#9a3412;border-color:#fdba74;font-weight:700">🟠 Дневной лимит${sec ? ` (${Math.ceil(sec / 60)}м)` : ''}</span>`;
      if (st === 'auth_error') return '<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5;font-weight:700">🔴 Ошибка ключа (401/403)</span>';
      return `<span class="tag">${__cliCtx.e(st)}</span>`;
    };

    let lastTestBoxHtml = '';
    const renderAiPanel = async (presetData?: any) => {
      if (__cliCtx.AT !== 'ai' || !isAlive()) return;
      const d = presetData || await __cliCtx.api('/admin/ai-status');
      if (__cliCtx.AT !== 'ai' || !isAlive()) return;
      if (!d || !d.ok) {
        ab.innerHTML = '<div class="empty panel">Не удалось загрузить статус ИИ.</div>';
        return;
      }
      const sum = d.summary || {};
      const cfg = d.appConfig || d.limitsConfig || {};
      const mods = d.models || {};
      const proxy = d.proxy || {};
      const keys = d.keys || [];
      const presets = Array.isArray(mods.presets) && mods.presets.length
        ? mods.presets
        : ['gemini-4-hydrogen', 'gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'];
      const curModel = mods.primary || 'gemini-4-hydrogen';
      const isPresetModel = presets.includes(curModel);

      ab.innerHTML = `
        <div class="panel" style="background:linear-gradient(135deg,#ecfdf5 0%,#f0f9ff 100%);border:1px solid #a7f3d0">
          <div class="row sp" style="flex-wrap:wrap;gap:12px;align-items:flex-start">
            <div style="flex:1;min-width:260px">
              <h2 style="margin:0 0 6px;color:#065f46">🧠 ИИ: модель, ключи и Cloudflare Worker</h2>
              <div class="small" style="color:#047857;line-height:1.5">
                Активная модель Gemini: <b><code>${__cliCtx.e(curModel)}</code></b> · Балансировка: <b>Round-Robin</b> по всем активным ключам
                <br>
                Прокси: ${proxy.active
                  ? `<span style="color:#065f46;font-weight:700">🟢 Cloudflare Worker</span> (<code>${__cliCtx.e(proxy.workerUrl)}</code>${proxy.hasWorkerSecret ? ' · секрет задан' : ''})`
                  : '<span class="muted">⚪ Напрямую (Cloudflare Worker не задан)</span>'}
              </div>
            </div>
            <div class="row" style="gap:8px;flex-wrap:wrap">
              <button type="button" class="btn sm" id="ai_refresh_btn">🔄 Обновить</button>
              <button type="button" class="btn sm alt" id="ai_test_all_btn" ${!keys.length ? 'disabled' : ''}>🧪 Проверить все ключи</button>
              <button type="button" class="btn sm alt" id="ai_reset_all_btn" ${!keys.length ? 'disabled' : ''}>🔓 Сбросить паузы</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:10px;margin-top:14px">
            <div style="background:#fff;border:1px solid #d1fae5;border-radius:8px;padding:10px 12px">
              <div class="small muted">Ключи Gemini</div>
              <div style="font-size:20px;font-weight:800;color:#065f46;margin:2px 0">${sum.readyKeys || 0} / ${sum.totalKeys || 0} <span style="font-size:12px;font-weight:600">готово</span></div>
              <div class="small muted">На паузе: ${sum.coolingKeys || 0} · Ошибки: ${sum.invalidKeys || 0}</div>
            </div>
            <div style="background:#fff;border:1px solid #ddd6fe;border-radius:8px;padding:10px 12px">
              <div class="small muted">Запросы за сутки (${__cliCtx.e(d.today)})</div>
              <div style="font-size:20px;font-weight:800;color:#5b21b6;margin:2px 0">${fmtNum(sum.rpdToday)}</div>
              <div class="small muted">Успешно: ${fmtNum(sum.okToday)} · Успех: ${sum.successRate ?? 100}%</div>
            </div>
            <div style="background:#fff;border:1px solid #fecaca;border-radius:8px;padding:10px 12px">
              <div class="small muted">Ошибки и 429 за сутки</div>
              <div style="font-size:20px;font-weight:800;color:#991b1b;margin:2px 0">${fmtNum(sum.errorsToday)}</div>
              <div class="small muted">429-лимитов: ${fmtNum(sum.rateLimitsToday)}</div>
            </div>
            <div style="background:#fff;border:1px solid #fde68a;border-radius:8px;padding:10px 12px">
              <div class="small muted">Токены за сутки и скорость</div>
              <div style="font-size:20px;font-weight:800;color:#92400e;margin:2px 0">${fmtNum(sum.tokensToday)}</div>
              <div class="small muted">Ср. ответ: ${sum.avgMs || 0} мс</div>
            </div>
          </div>
        </div>

        <div id="ai_test_results">${lastTestBoxHtml}</div>

        <div class="panel">
          <h3>⚙️ Модель ИИ и Cloudflare Worker</h3>
          <div class="grid g2">
            <div>
              <label>Модель Gemini (одна для всех ключей)</label>
              <select id="ai_primary_model_sel">
                ${presets.map((m: any) => `<option value="${__cliCtx.e(m)}" ${curModel === m ? 'selected' : ''}>${__cliCtx.e(m)}</option>`).join('')}
                <option value="__custom__" ${!isPresetModel ? 'selected' : ''}>Своя модель…</option>
              </select>
              <input id="ai_primary_model" value="${__cliCtx.e(curModel)}" placeholder="gemini-4-hydrogen" style="margin-top:6px;${isPresetModel ? 'display:none' : ''}">
              <div class="small muted" style="margin-top:3px">Все ключи Gemini работают на этой выбранной модели по кругу (Round-Robin).</div>
            </div>
            <div>
              <label>URL Cloudflare Worker (прокси)</label>
              <input id="ai_worker_url" value="${__cliCtx.e(proxy.workerUrl || '')}" placeholder="https://my-proxy.workers.dev">
              <div class="small muted" style="margin-top:3px">Запросы к Gemini (/gemini), Mistral (/mistral), OpenRouter (/openrouter) и Telegram (/telegram) пойдут через этот Worker.</div>
            </div>
          </div>

          <div class="grid g2" style="margin-top:10px">
            <div>
              <label>PROXY_SECRET (заголовок <code>x-proxy-secret</code>)</label>
              <input id="ai_worker_secret" type="password" value="" autocomplete="off" placeholder="${proxy.hasWorkerSecret ? '•••••• (задан, оставьте пустым чтобы не менять)' : 'Введите PROXY_SECRET из настроек Worker'}">
              ${proxy.hasWorkerSecret ? `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:4px;font-size:12px"><input type="checkbox" id="ai_clear_worker_secret" style="width:auto"> Очистить PROXY_SECRET</label>` : ''}
            </div>
            <div style="display:flex;align-items:flex-end">
              <div class="small muted" style="line-height:1.45">
                В Cloudflare Worker: <code>PROXY_SECRET</code> в Variables. Оставьте поле URL пустым, чтобы отправлять запросы напрямую.
              </div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:12px">
            <div>
              <label>Макс. ИИ-запросов на матч</label>
              <input id="ai_max_calls" type="number" min="1" value="${cfg.maxAiCalls || 12}">
            </div>
            <div>
              <label>Матчей в ИИ одновременно</label>
              <input id="ai_parallel" type="number" min="1" value="${cfg.aiParallel || 2}">
            </div>
            <div>
              <label>Запрос за … сек до матча</label>
              <input id="ai_lead_sec" type="number" min="0" max="900" value="${cfg.aiLeadSec ?? 240}">
            </div>
            <div>
              <label>Запросов на матч (части)</label>
              <select id="ai_chunks">
                <option value="2" selected>2 (по таймам — 2 части)</option>
              </select>
            </div>
          </div>

          <div class="row" style="gap:18px;flex-wrap:wrap;margin-top:12px">
            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="ai_grounding" ${cfg.grounding ? 'checked' : ''} style="width:auto"> Поиск Google при создании карточек</label>
            <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="ai_auto" ${cfg.auto ? 'checked' : ''} style="width:auto"> Автозапуск матчей по расписанию</label>
            <span class="small muted">Лимит вопросов в интервью MOTM: <b>${cfg.interviewLimit || 3}</b> на игрока за матч</span>
          </div>

          <div style="margin-top:14px">
            <button type="button" class="btn" id="ai_save_btn">💾 Сохранить настройки ИИ и прокси</button>
          </div>
        </div>

        <div class="panel">
          <div class="row sp" style="flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <h3 style="margin:0">🔑 Ключи Gemini (${keys.length})</h3>
            ${mods.mistral || mods.openrouter ? `<span class="small muted">Цепочка резерва (после 3 ошибок): ${mods.mistral ? `Mistral (<code>${__cliCtx.e(mods.mistral)}</code>${mods.mistralUsingFallback ? ' · запасная' : ''}, зап. <code>${__cliCtx.e(mods.mistralFallback || 'ministral-8b-latest')}</code>) ` : ''}${mods.openrouter ? `→ OpenRouter (<code>${__cliCtx.e(mods.openrouter)}</code>)` : ''}</span>` : ''}
          </div>
          <p class="small muted" style="margin:0 0 12px;line-height:1.45">
            Все запросы равномерно распределяются по ключам (Round-Robin) на выбранной модели <code>${__cliCtx.e(curModel)}</code>. При 429 или ошибке ключ уходит на паузу и запрос переходит на следующий ключ. Список ключей редактируется во вкладке «⚙️ Настройки».
          </p>

          ${keys.length ? `<div style="display:grid;gap:10px">
            ${keys.map((k: any) => `
              <div style="border:1px solid var(--line);border-left:4px solid ${k.status === 'ready' ? '#16a34a' : k.status === 'auth_error' ? '#dc2626' : '#d97706'};border-radius:8px;padding:12px 14px;background:#fff">
                <div class="row sp" style="flex-wrap:wrap;gap:8px;align-items:center">
                  <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center">
                    <b style="font-size:15px">Ключ #${k.index} <code style="background:var(--soft);padding:2px 6px;border-radius:4px">${__cliCtx.e(k.tail)}</code></b>
                    <span class="tag">${__cliCtx.e(k.source)}</span>
                    ${statusBadge(k.status, k.cooldownRemainingSec)}
                  </div>
                  <div class="row" style="gap:6px">
                    <button type="button" class="btn sm alt" data-ai-test="${__cliCtx.e(k.keyId)}">🧪 Тест</button>
                    <button type="button" class="btn sm alt" data-ai-reset="${__cliCtx.e(k.keyId)}">🔓 Сброс паузы</button>
                  </div>
                </div>

                <div class="row" style="gap:12px;flex-wrap:wrap;margin-top:8px;font-size:12px;color:#475569">
                  <span>📨 Запросов: <b>${fmtNum(k.rpdToday)}</b></span>
                  <span>✅ Успешно: <b>${fmtNum(k.okToday)}</b></span>
                  <span>❌ Ошибок: <b>${fmtNum(k.errorsToday)}</b></span>
                  <span>⚠️ 429: <b>${fmtNum(k.rateLimitsToday)}</b></span>
                  <span>🪙 Токены: <b>${fmtNum(k.tokensToday)}</b></span>
                  <span>⚡ Ср. время: <b>${k.avgMs} мс</b></span>
                  <span>🕒 Посл. запрос: <b>${fmtTime(k.lastUsedAt)}</b></span>
                </div>

                ${k.lastError ? `<div class="warn" style="margin-top:8px;padding:7px 10px;font-size:12px"><b>Последняя ошибка (${k.lastErrorStatus || '—'}, ${fmtTime(k.lastErrorAt)}):</b> ${__cliCtx.e(k.lastError)}</div>` : ''}
              </div>
            `).join('')}
          </div>` : '<div class="empty">Ключи Gemini не найдены. Добавьте ключи во вкладке «Настройки» или через переменную окружения GEMINI_API_KEY.</div>'}
        </div>
      `;

      const aiRefreshBtn = ab.querySelector('#ai_refresh_btn');
      if (aiRefreshBtn) aiRefreshBtn.onclick = () => renderAiPanel();

      const aiPrimarySel = ab.querySelector('#ai_primary_model_sel');
      if (aiPrimarySel) {
        aiPrimarySel.onchange = () => {
          const selVal = aiPrimarySel.value;
          const inp = ab.querySelector('#ai_primary_model');
          if (!inp) return;
          if (selVal === '__custom__') {
            inp.style.display = '';
            inp.focus();
          } else {
            inp.style.display = 'none';
            inp.value = selVal;
          }
        };
      }

      const aiSaveBtn = ab.querySelector('#ai_save_btn');
      if (aiSaveBtn) {
        aiSaveBtn.onclick = async () => {
          const selVal = ab.querySelector('#ai_primary_model_sel')?.value;
          const primaryModel = selVal === '__custom__' ? (ab.querySelector('#ai_primary_model')?.value?.trim() || 'gemini-4-hydrogen') : (selVal || curModel);
          const clearEl = ab.querySelector('#ai_clear_worker_secret');
          const updated = await __cliCtx.act(() => __cliCtx.api('/admin/ai/settings', {
            primaryModel,
            workerUrl: ab.querySelector('#ai_worker_url')?.value?.trim() || '',
            workerSecret: ab.querySelector('#ai_worker_secret')?.value || '',
            clearWorkerSecret: !!(clearEl && clearEl.checked),
            maxAiCalls: +(ab.querySelector('#ai_max_calls')?.value || 12),
            aiParallel: +(ab.querySelector('#ai_parallel')?.value || 2),
            aiLeadSec: +(ab.querySelector('#ai_lead_sec')?.value ?? 240),
            chunks: +(ab.querySelector('#ai_chunks')?.value || 2),
            grounding: !!ab.querySelector('#ai_grounding')?.checked,
            auto: !!ab.querySelector('#ai_auto')?.checked
          }), 'Настройки ИИ и Cloudflare Worker сохранены');
          if (updated && isAlive()) renderAiPanel(updated);
        };
      }

      const aiResetAllBtn = ab.querySelector('#ai_reset_all_btn');
      if (aiResetAllBtn) {
        aiResetAllBtn.onclick = async () => {
          const updated = await __cliCtx.act(() => __cliCtx.api('/admin/ai/reset-cooldowns', {}), 'Паузы всех ключей сброшены');
          if (updated && isAlive()) renderAiPanel(updated);
        };
      }

      ab.querySelectorAll('[data-ai-reset]').forEach((btn: any) => {
        btn.onclick = async () => {
          const updated = await __cliCtx.act(() => __cliCtx.api('/admin/ai/reset-cooldowns', { keyId: btn.dataset.aiReset }), 'Пауза ключа сброшена');
          if (updated && isAlive()) renderAiPanel(updated);
        };
      });

      const runKeyTest = async (keyId: any) => {
        const selVal = ab.querySelector('#ai_primary_model_sel')?.value;
        const testedModel = (selVal === '__custom__' ? ab.querySelector('#ai_primary_model')?.value?.trim() : selVal) || mods.primary;
        const res = await __cliCtx.act(() => __cliCtx.api('/admin/ai/test-key', { keyId, model: testedModel }));
        if (res && res.results && isAlive()) {
          lastTestBoxHtml = `<div class="panel" style="border-left:4px solid #0284c7;background:#f0f9ff">
            <div class="row sp" style="margin-bottom:6px"><b>🧪 Результат проверки ключей (${__cliCtx.e(testedModel)})</b><button type="button" class="btn sm alt" onclick="this.closest('.panel').remove()">✕</button></div>
            <div style="display:grid;gap:6px">
              ${res.results.map((r: any) => r.ok
                ? `<div class="small" style="color:#166534">✅ Ключ <code>${__cliCtx.e(r.tail)}</code> (${__cliCtx.e(r.model)}) — ответ «${__cliCtx.e(r.reply)}» за <b>${r.ms} мс</b> (токенов: ${r.usage?.totalTokens || 0})</div>`
                : `<div class="small" style="color:#991b1b">❌ Ключ <code>${__cliCtx.e(r.tail)}</code> (${__cliCtx.e(r.model)}) — ошибка ${r.status || ''}: ${__cliCtx.e(r.error)}</div>`
              ).join('')}
            </div>
          </div>`;
          renderAiPanel(res.status);
        }
      };

      const aiTestAllBtn = ab.querySelector('#ai_test_all_btn');
      if (aiTestAllBtn) aiTestAllBtn.onclick = () => runKeyTest('');
      ab.querySelectorAll('[data-ai-test]').forEach((btn: any) => {
        btn.onclick = () => runKeyTest(btn.dataset.aiTest);
      });
    };

    await renderAiPanel();
  }
  else if (__cliCtx.AT === 'settings') {
    const s = ov.settings, k = ov.keys, mo = ov.models || {};
    ab.innerHTML = `<div class="panel" style="border:1px solid ${s.secretsStatus?.parseError ? '#fca5a5' : (s.secretsStatus?.empty || s.secretsStatus?.exists === false ? '#fde68a' : '#86efac')};background:${s.secretsStatus?.parseError ? '#fef2f2' : (s.secretsStatus?.empty || s.secretsStatus?.exists === false ? '#fffbeb' : '#f0fdf4')};margin-bottom:14px">
      <div class="row sp" style="align-items:center;flex-wrap:wrap;gap:10px">
        <div style="flex:1;min-width:240px">
          <h3 style="margin:0 0 4px;color:${s.secretsStatus?.parseError ? '#991b1b' : (s.secretsStatus?.empty || s.secretsStatus?.exists === false ? '#92400e' : '#166534')}">📁 Отдельный файл секретов: ${__cliCtx.e(s.secretsStatus?.location || 'secrets.json')}</h3>
          <p class="small muted" style="margin:0">Файл <code>secrets.json</code> лежит в корне проекта рядом с <code>server.ts</code> и защищён от прямого доступа по HTTP. Не публикуйте заполненные ключи в публичный репозиторий; также можно загрузить или вставить JSON кнопками справа.</p>
          <div class="small muted" style="margin-top:4px">Сейчас активно: БД <b>${s.pgActive ? 'PostgreSQL' : (s.hasDatabaseUrl ? 'PostgreSQL (ошибка)' : 'нет')}</b> · Gemini <b>${k.geminiCount || 0}</b> · Mistral <b>${k.mistralCount || 0}</b> · OpenRouter <b>${k.openrouterCount || 0}</b> · Worker <b>${s.workerUrl ? 'да' : 'нет'}</b> · Telegram <b>${s.hasTgToken ? 'да' : 'нет'}</b> · Flyer <b>${s.hasFlyeroApiKey ? 'да' : 'нет'}</b> · MGRAM <b>${s.hasMgramApiKey ? 'да' : 'нет'}</b></div>
          ${s.secretsStatus?.parseError ? `<div style="margin-top:6px;font-size:12px;color:#991b1b"><b>Ошибка JSON в файле:</b> ${__cliCtx.e(s.secretsStatus.parseError)}</div>` : ''}
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${s.secretsStatus?.parseError
            ? '<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5;font-weight:700">Ошибка JSON</span>'
            : (s.secretsStatus?.exists === false
              ? '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a;font-weight:700">Файл не найден</span>'
              : (s.secretsStatus?.empty
                ? '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a;font-weight:700">secrets.json пустой</span>'
                : '<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac;font-weight:700">secrets.json загружен</span>'))}
          <label class="btn alt sm" id="btn_import_secrets" style="position:relative;overflow:hidden;cursor:pointer;display:inline-flex;align-items:center">📤 Загрузить secrets.json<input type="file" id="inp_import_secrets" accept=".json,application/json" style="position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer"></label>
          <button type="button" class="btn alt sm" id="btn_paste_secrets">📋 Вставить JSON</button>
        </div>
      </div>
      <div id="box_paste_secrets" hidden style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,0,0,0.08)">
        <label style="font-size:12px">Вставьте содержимое вашего файла <code>secrets.json</code>:</label>
        <textarea id="txt_import_secrets" rows="6" style="font:12px/1.4 ui-monospace,Consolas,monospace" placeholder='{
  "databaseUrl": "postgresql://...",
  "geminiKeys": ["..."],
  "workerUrl": "https://...",
  "tgToken": "...",
  "tgChat": "@..."
}'></textarea>
        <div class="row" style="margin-top:8px;gap:8px">
          <button type="button" class="btn sm" id="btn_apply_paste_secrets">Применить JSON в secrets.json</button>
          <button type="button" class="btn alt sm" id="btn_cancel_paste_secrets">Отмена</button>
        </div>
      </div>
    </div>
    <div class="panel"><h3>Код администратора</h3><div class="code">${__cliCtx.e(s.adminCode)}</div><p class="muted small">Его можно переопределить переменной окружения ADMIN_CODE.</p></div>
    <div class="panel">
      <div class="row sp" style="flex-wrap:wrap;gap:8px;margin-bottom:6px">
        <h3 style="margin:0">🗄 База данных (URL в secrets.json)</h3>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${s.pgActive
            ? '<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac;font-weight:700">PostgreSQL активен</span>'
            : (s.hasDatabaseUrl
              ? '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a;font-weight:700">PostgreSQL недоступен · локальный data/db.json</span>'
              : '<span class="tag">Локальный файл data/db.json</span>')}
          <button type="button" class="btn alt sm" id="pg_reconnect_btn">🔄 Проверить и переподключить БД</button>
        </div>
      </div>
      <label>PostgreSQL / Neon URL (<code>databaseUrl</code> или <code>url</code> в <code>secrets.json</code>)</label>
      <input id="s_database_url" type="password" value="" autocomplete="off" placeholder="${s.hasDatabaseUrl ? __cliCtx.e(s.databaseUrlMasked || '••••••') + ' (задан, пусто — не менять)' : 'postgresql://user:password@host/db?sslmode=require'}">
      ${s.hasDatabaseUrl ? `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:6px;font-size:12px"><input type="checkbox" id="s_clear_database_url" style="width:auto"> Очистить URL базы данных (перейти на локальный data/db.json)</label>` : ''}
      ${s.pgError && !s.pgActive ? `<div style="background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;padding:8px 10px;border-radius:8px;margin-top:6px;font-size:12px"><b>Ошибка PostgreSQL:</b> ${__cliCtx.e(s.pgError)}</div>` : ''}
      <div class="small muted" style="margin-top:4px">Хранится в <code>secrets.json</code> (ключ <code>databaseUrl</code>, также поддерживаются <code>url</code>, <code>pgUrl</code>, <code>postgresUrl</code>). Подключается сразу после сохранения без перезапуска.</div>
    </div>
    <div class="panel"><h3>Нейросеть и Cloudflare Worker</h3><p class="muted small">Цепочка резерва: Gemini (<code>${__cliCtx.e(mo.gemini || 'gemini-4-hydrogen')}</code>, после 3 ошибок всех ключей) → Mistral AI (<code>${__cliCtx.e(mo.mistral || 'ministral-14b-latest')}</code>, после 3 ошибок → <code>${__cliCtx.e(mo.mistralFallback || 'ministral-8b-latest')}</code>) → OpenRouter (<code>${__cliCtx.e(mo.openrouter || 'openrouter/free')}</code>). Подробнее во вкладке «🧠 ИИ».</p>
    ${[['gemini', 'Google Gemini (AI Studio)', 'gemini-4-hydrogen'], ['mistral', 'Mistral AI', 'ministral-14b-latest'], ['openrouter', 'OpenRouter', 'openrouter/free']].map(([n, t, d]: any) => `<div class="row" style="margin-top:8px;align-items:flex-start"><div style="flex:1;min-width:230px">${n === 'gemini' ? `<label>${t} ${k.geminiCount ? '<span class="tag">активных ключей: ' + k.geminiCount + (k.geminiFileCount || k.geminiEnvCount ? ` (secrets.json: ${k.geminiFileCount || 0}, env: ${k.geminiEnvCount || 0})` : '') + (k.geminiCooling ? ' (на паузе: ' + k.geminiCooling + ')' : '') + '</span>' : '<span class="tag" style="background:#fef2f2;color:#991b1b;border-color:#fca5a5">ключей нет</span>'}</label><textarea id="k_gemini" rows="5" style="font:13px/1.4 ui-monospace,Consolas,monospace" autocomplete="off" placeholder="${k.geminiCount ? 'Сейчас: ' + (k.geminiTails || []).join(', ') + '. Вставьте любые ключи (по одному в строке, без ограничений — хоть 50 штук). Пусто — не менять.' : 'Вставьте ключи Gemini, по одному в строке (неограниченно: 10, 20, 50+ штук). Будет работать балансировка Round-Robin.'}"></textarea><div class="muted small" style="margin-top:3px">✨ Поддерживается любое количество ключей Gemini (до 50+). Все ключи используют одну выбранную модель по кругу (Round-Robin).</div>` : `<label>${t} ${k[n + 'Count'] ? '<span class="tag">активных ключей: ' + k[n + 'Count'] + '</span>' : (k[n] ? '<span class="tag">ключ есть</span>' : '')}</label><textarea id="k_${n}" rows="3" style="font:13px/1.4 ui-monospace,Consolas,monospace" autocomplete="off" placeholder="${k[n + 'Count'] ? 'Сейчас: ' + (k[n + 'Tails'] || []).join(', ') + '. Вставьте ключи по одному в строке (пусто — не менять).' : 'Вставьте один или несколько ключей, по одному в строке'}"></textarea><div class="muted small" style="margin-top:3px">Можно добавить несколько ключей (по одному в строке или через запятую).</div>`}</div><div style="flex:1;min-width:200px"><label>${n === 'mistral' ? 'Основная модель Mistral' : 'Модель'}</label><input id="m_${n}" value="${__cliCtx.e(mo[n] || '')}" placeholder="${d}">${n === 'mistral' ? `<label style="margin-top:8px">Запасная модель (после 3 ошибок)</label><input id="m_mistralFallback" value="${__cliCtx.e(mo.mistralFallback || 'ministral-8b-latest')}" placeholder="ministral-8b-latest">` : ''}</div></div>`).join('')}
    <div class="row" style="margin-top:10px"><div style="flex:1;min-width:230px"><label>URL Cloudflare Worker (прокси)</label><input id="s_worker_url" value="${__cliCtx.e(s.workerUrl || '')}" placeholder="https://my-proxy.workers.dev"></div><div style="flex:1;min-width:200px"><label>PROXY_SECRET</label><input id="s_worker_secret" type="password" value="" autocomplete="off" placeholder="${s.hasWorkerSecret ? '•••••• (задан, пусто — не менять)' : 'вставьте PROXY_SECRET'}"></div></div>
    <label style="margin-top:10px"><input type="checkbox" id="gr" ${s.grounding ? 'checked' : ''} style="width:auto"> Поиск Google при создании карточек (только Gemini)</label></div>
    <div class="panel"><h3>Трансляция и Telegram</h3><div class="row"><div style="flex:1;min-width:200px"><label>Секунд реального времени на минуту матча</label><input id="spm" type="number" step="0.5" value="${s.secPerMin}"></div><div style="flex:1;min-width:200px"><label>Пауза на перерыве, сек</label><input id="brk" type="number" value="${s.breakSec}"></div></div>
    <div class="row"><div style="flex:1;min-width:220px"><label>Токен Telegram-бота</label><input id="tgt" type="password" value="${__cliCtx.e(s.tgToken)}" placeholder="123456:ABC…"></div><div style="flex:1;min-width:200px"><label>ID канала или чата</label><input id="tgc" value="${__cliCtx.e(s.tgChat)}" placeholder="@matchsmotr"></div></div>
    <div class="row sp" style="margin-top:10px;align-items:center;flex-wrap:wrap;gap:8px">
      <span class="muted small">💡 Все события матчей, трансферы, серии пенальти, расписание РПЛ и Кубка России на день в 00:00 МСК и сборная тура отправляются в Telegram. Бот должен быть администратором канала.</span>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn alt sm" id="tg_today_btn">📅 Отправить матчи на сегодня</button>
        <button type="button" class="btn alt sm" id="tg_test_btn">🔔 Проверить отправку в Telegram</button>
      </div>
    </div>
    <div id="tg_test_res" style="margin-top:8px" hidden></div>
    ${ov.telegramStatus && !ov.telegramStatus.ok ? `
      <div style="background:#fef2f2;border:1px solid #f87171;color:#991b1b;padding:12px 14px;border-radius:8px;margin-top:10px;font-size:13px;line-height:1.5">
        <b>⚠️ Статус Telegram: Бот не добавлен в администраторы канала!</b><br/>
        Ответ Telegram: <i>${__cliCtx.e(ov.telegramStatus.error || 'Forbidden: bot is not a member of the channel chat')}</i>.<br/>
        <b>Как исправить:</b> Откройте канал <b>${__cliCtx.e(s.tgChat || '@matchsmotr')}</b> в Telegram → <i>Управление каналом</i> → <i>Администраторы</i> → <i>Добавить администратора</i> → найдите бота <b>@RPLVIRT_bot</b> и выдайте ему разрешение <b>«Публикация сообщений»</b>.
      </div>
    ` : ''}
    <label style="margin-top:10px">Адрес сайта (для ссылок в Telegram)</label><input id="url" value="${__cliCtx.e(s.siteUrl)}" placeholder="https://mysite.ru"></div>
    <div class="panel">
      <div class="row sp" style="flex-wrap:wrap;gap:8px;margin-bottom:6px">
        <h3 style="margin:0">🎯 Flyer (обязательная подписка при входе · 1 подписка раз в ${Number.isFinite(Number(s.flyeroIntervalHours)) ? Number(s.flyeroIntervalHours) : 24} ч.)</h3>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${s.hasFlyeroApiKey
            ? `<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac;font-weight:700">Ключ задан (${__cliCtx.e(s.flyeroKeyMasked || '••••')})</span>`
            : '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a;font-weight:700">Ключ не задан</span>'}
          <span class="tag">Активных перерывов: ${Number(s.flyeroPassedUsersCount || 0)}</span>
        </div>
      </div>
      <div class="row">
        <div style="flex:1;min-width:170px">
          <label>Перерыв между проверками Flyer (часов, 0 = каждый вход)</label>
          <input id="s_flyero_hours" type="number" min="0" max="168" step="0.5" value="${Number.isFinite(Number(s.flyeroIntervalHours)) ? Number(s.flyeroIntervalHours) : 24}">
          <div class="muted small" style="margin-top:2px">По умолчанию 24 часа (после прохождения).</div>
        </div>
        <div style="flex:1;min-width:170px">
          <label>Подписок Flyer за 24 часа</label>
          <select id="s_flyero_limit" disabled>
            <option value="1" selected>1 подписка (фиксировано)</option>
          </select>
        </div>
        <div style="flex:1;min-width:220px">
          <label>API-ключ Flyer (<code>flyeroApiKey</code> в файле <code>secret</code> / <code>secrets.json</code>)</label>
          <input id="s_flyero_key" type="password" value="" autocomplete="off" placeholder="${s.hasFlyeroApiKey ? `${__cliCtx.e(s.flyeroKeyMasked || '••••')} (задан, пусто — не менять)` : 'Вставьте ключ Flyer API'}">
          ${s.hasFlyeroApiKey ? `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:6px;font-size:12px"><input type="checkbox" id="s_clear_flyero_key" style="width:auto"> Очистить сохранённый ключ Flyer</label>` : ''}
        </div>
      </div>
      <label style="margin-top:8px"><input type="checkbox" id="s_flyero_enabled" ${s.flyeroEnabled !== false ? 'checked' : ''} style="width:auto"> Включить обязательную стартовую проверку подписок Flyer при запуске</label>
      <label style="margin-top:6px"><input type="checkbox" id="s_flyero_outside_tg" ${s.requireFlyeroOutsideTg ? 'checked' : ''} style="width:auto"> Требовать Flyer даже при открытии вне Telegram Mini App</label>
      <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn alt sm" id="s_flyero_test_btn">▶ Проверить Flyer API</button>
        <button type="button" class="btn alt sm" id="s_flyero_reset_btn">🔄 Сбросить перерывы Flyer</button>
      </div>
      <div id="s_flyero_test_res" style="margin-top:8px" hidden></div>
    </div>
    <div class="panel">
      <div class="row sp" style="flex-wrap:wrap;gap:8px;margin-bottom:6px">
        <h3 style="margin:0">⚡ MGRAM (безлимитная реклама / задания · пауза 2 сек)</h3>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          ${s.hasMgramApiKey
            ? `<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac;font-weight:700">Токен задан (${__cliCtx.e(s.mgramKeyMasked || '••••')})</span>`
            : '<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a;font-weight:700">Токен не задан</span>'}
        </div>
      </div>
      <div class="row">
        <div style="flex:1;min-width:220px">
          <label>Токен MGRAM (<code>mgramApiKey</code> в файле <code>secret</code> / <code>secrets.json</code>)</label>
          <input id="s_mgram_key" type="password" value="" autocomplete="off" placeholder="${s.hasMgramApiKey ? `${__cliCtx.e(s.mgramKeyMasked || '••••')} (задан, пусто — не менять)` : 'Вставьте токен MGRAM (api.mgram.biz)'}">
          ${s.hasMgramApiKey ? `<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;margin-top:6px;font-size:12px"><input type="checkbox" id="s_clear_mgram_key" style="width:auto"> Очистить сохранённый токен MGRAM</label>` : ''}
        </div>
      </div>
      <label style="margin-top:8px"><input type="checkbox" id="s_mgram_enabled" ${s.mgramEnabled !== false ? 'checked' : ''} style="width:auto"> Включить MGRAM рядом с Adsgram (безлимитное выполнение с паузой 2 секунды)</label>
      <div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap">
        <button type="button" class="btn alt sm" id="s_mgram_test_btn">▶ Проверить MGRAM API</button>
      </div>
      <div id="s_mgram_test_res" style="margin-top:8px" hidden></div>
    </div>
    <div class="panel"><h3>Игра</h3><div class="row"><div style="flex:1;min-width:200px"><label>Максимум игроков в заявке</label><input id="sqm" type="number" min="1" max="28" value="${Math.min(28, s.squadMax || 28)}"><div class="muted small" style="margin-top:2px">Максимум по регламенту: 28 игроков</div></div><div style="flex:1;min-width:200px"><label>Запросов на матч</label><select id="chk"><option value="2" selected>2 (по таймам — 2 части)</option></select></div></div>
    <label style="margin-top:8px"><input type="checkbox" id="auto" ${s.auto ? 'checked' : ''} style="width:auto"> Автозапуск матчей по расписанию</label>
    <label style="margin-top:6px"><input type="checkbox" id="s_camps_tab_enabled" ${s.campsTabEnabled ? 'checked' : ''} style="width:auto"> Показывать вкладку «Сборы и турниры» в верхнем меню (для всех; в разделе Клуб она доступна всегда)</label>
    <label style="margin-top:6px"><input type="checkbox" id="tdef" ${s.techDefeat ? 'checked' : ''} style="width:auto"> Авто-ТП 0:3 для клубов С ВЛАДЕЛЬЦЕМ (при неподанном составе, неполном штабе, отсутствии заявки или неоформленном выезде + штраф КДК; клубам без владельца ИИ сам подбирает состав и тактику без ТП)</label>
    ${(() => {
      const tdComps = (ov.comps && ov.comps.length ? ov.comps : (__cliCtx.S.st?.comps || []).filter((c: any) => c && c.id && c.id !== 'friendly_match' && c.type !== 'friendly' && c.type !== 'abroad' && c.type !== 'national' && c.type !== 'tournament').flatMap((c: any) => c.id === 'cup' ? [
        { id: 'cup_rpl', name: 'Кубок России · Путь РПЛ', level: 'Группы, плей-офф Пути РПЛ и Суперфинал' },
        { id: 'cup_regions', name: 'Кубок России · Путь регионов', level: 'Отбор (Р1–Р6) и плей-офф Пути регионов' }
      ] : [c]));
      const rawSel = Array.isArray(s.techDefeatComps) ? s.techDefeatComps : tdComps.map((c: any) => c.id);
      const selComps = rawSel.flatMap((id: any) => id === 'cup' ? ['cup_rpl', 'cup_regions'] : [id]);
      return `<div id="tdef_comps_box" style="margin:10px 0 4px 22px;padding:12px 14px;border:1px solid var(--bd);border-radius:10px;background:var(--bg2,#f8fafc);${s.techDefeat ? '' : 'opacity:0.55;'}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
          <div>
            <b style="font-size:13px">Лиги и турниры с Авто-ТН</b>
            <div class="muted small">Выберите соревнования, в которых срабатывает автоматическое техническое поражение 0:3 (товарищеские матчи исключены всегда).</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn alt sm" id="tdef_all">Выбрать все</button>
            <button type="button" class="btn alt sm" id="tdef_pro">РПЛ + Кубок (Путь РПЛ) + ФНЛ</button>
            <button type="button" class="btn alt sm" id="tdef_none">Снять все</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px 12px">
          ${tdComps.map((c: any) => `<label style="display:flex;align-items:flex-start;gap:7px;margin:0;padding:5px 7px;border-radius:7px;background:var(--card,#fff);border:1px solid var(--bd);cursor:pointer;font-size:12.5px">
            <input type="checkbox" class="tdef-comp" value="${__cliCtx.e(c.id)}" ${selComps.includes(c.id) ? 'checked' : ''} style="width:auto;margin-top:2px">
            <span><b>${__cliCtx.e(c.name)}</b>${c.level ? `<br><span class="muted small">${__cliCtx.e(c.level)}</span>` : ''}</span>
          </label>`).join('')}
        </div>
      </div>`;
    })()}</div>
    <div class="panel" style="border-left:4px solid #7c3aed">
      <div class="row sp" style="margin-bottom:6px;flex-wrap:wrap;gap:8px">
        <h3 style="margin:0">📝 Пометка / добавление к промпту для нейросети</h3>
        <select id="s_ai_note_scope" style="width:auto;max-width:320px" title="В каких запросах к нейросети прикреплять эту пометку">
          <option value="all" ${(s.aiPromptNoteScope || 'all') === 'all' ? 'selected' : ''}>Учитывать во всех ИИ-запросах</option>
          <option value="matches_tv" ${s.aiPromptNoteScope === 'matches_tv' ? 'selected' : ''}>Матчи, интервью, оценки и Матч ТВ</option>
          <option value="matches" ${s.aiPromptNoteScope === 'matches' ? 'selected' : ''}>Только генерация матчей и интервью</option>
        </select>
      </div>
      <p class="muted small" style="margin:0 0 8px">Это <b>не</b> замена системного промпта — базовые правила и формат JSON остаются нетронутыми. Текст ниже автоматически добавляется к запросам, чтобы нейросеть видела ваши указания (акцент тура, стиль трансляции, манера комментаторов и т.п.). Оставьте пустым, чтобы отключить.</p>
      <textarea id="s_ai_note" maxlength="4000" placeholder="Например: В этом туре дерби повышенный накал — делай акцент на борьбе, эмоциях тренеров у бровки и живом русском языке комментаторов..." style="min-height:92px;font:13px/1.45 system-ui,sans-serif">${__cliCtx.e(s.aiPromptNote || '')}</textarea>
    </div>
    <div class="panel"><h3>Системный промпт матча</h3><textarea id="sys" style="min-height:220px;font:13px/1.4 ui-monospace,Consolas,monospace">${__cliCtx.e(s.systemPrompt)}</textarea></div>
    <div class="row"><button class="btn" id="ssv">Сохранить настройки</button></div>
    <div class="panel" style="margin-top:16px"><h3>Последние запросы к нейросети</h3><div class="wrap"><table><thead><tr><th class="l">Время</th><th class="l">Задача</th><th class="l">Провайдер</th><th>мс</th><th class="l">Результат</th></tr></thead><tbody>${ov.log.map((l: any) => `<tr><td class="l">${new Date(l.ts).toLocaleTimeString('ru-RU')}</td><td class="l">${__cliCtx.e(l.task)}</td><td class="l">${__cliCtx.e(l.p)}</td><td>${l.ms}</td><td class="l small" style="white-space:normal">${l.ok ? 'ок' : __cliCtx.e(l.err)}</td></tr>`).join('') || '<tr><td colspan="5" class="empty">Пока пусто</td></tr>'}</tbody></table></div></div>`;

    const tgTestBtn = __cliCtx.$('#tg_test_btn');
    if (tgTestBtn) tgTestBtn.onclick = async () => {
      const btn = tgTestBtn;
      const resBox = __cliCtx.$('#tg_test_res');
      btn.disabled = true;
      btn.textContent = 'Отправляю тест… ⏳';
      if (resBox) resBox.hidden = true;
      const token = (__cliCtx.$('#tgt')?.value || '').trim();
      const chat = (__cliCtx.$('#tgc')?.value || '').trim();
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/telegram/test', { tgToken: token, tgChat: chat }));
      if (!btn.isConnected) return;
      btn.disabled = false;
      btn.textContent = '🔔 Проверить отправку в Telegram';
      if (r && resBox) {
        resBox.hidden = false;
        if (r.ok) {
          resBox.innerHTML = `<div class="tag" style="background:#f0fdf4;color:#166534;border:1px solid #86efac;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(r.message)}</div>`;
        } else {
          resBox.innerHTML = `<div class="tag" style="background:#fef2f2;color:#991b1b;border:1px solid #f87171;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(r.error || 'Ошибка отправки')}</div>`;
        }
      }
    };
    const tgTodayBtn = __cliCtx.$('#tg_today_btn');
    if (tgTodayBtn) {
      tgTodayBtn.onclick = async () => {
        const resBox = __cliCtx.$('#tg_test_res');
        tgTodayBtn.disabled = true;
        tgTodayBtn.textContent = 'Отправляю… ⏳';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/telegram/send-today', {}));
        tgTodayBtn.disabled = false;
        tgTodayBtn.textContent = '📅 Отправить матчи на сегодня';
        if (r) {
          resBox.hidden = false;
          resBox.innerHTML = `<div class="tag" style="background:#f0fdf4;color:#166534;border:1px solid #86efac;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(r.message)}</div>`;
        }
      };
    }

    const applyImportedSecretsJson = async (rawJson: any) => {
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/secrets/import', { rawJson }), (res: any) => {
        if (res?.hasDatabaseUrl && !res?.pgActive && res?.pgError) {
          return 'secrets.json импортирован · ошибка БД: ' + res.pgError;
        }
        return res?.pgActive ? 'secrets.json импортирован · PostgreSQL подключён!' : 'secrets.json успешно импортирован!';
      });
      if (r && r.hasDatabaseUrl && !r.pgActive && r.pgError) {
        __cliCtx.toast('Ошибка PostgreSQL: ' + r.pgError, true);
      }
      if (r) re();
      return r;
    };
    const inpImportSec = __cliCtx.$('#inp_import_secrets');
    if (inpImportSec) {
      inpImportSec.onchange = async () => {
        const f = inpImportSec.files && inpImportSec.files[0];
        if (!f) return;
        try {
          const rawJson = await f.text();
          await applyImportedSecretsJson(rawJson);
        } finally {
          inpImportSec.value = '';
        }
      };
    }
    const btnPasteSec = __cliCtx.$('#btn_paste_secrets');
    const boxPasteSec = __cliCtx.$('#box_paste_secrets');
    const txtPasteSec = __cliCtx.$('#txt_import_secrets');
    const btnApplyPasteSec = __cliCtx.$('#btn_apply_paste_secrets');
    const btnCancelPasteSec = __cliCtx.$('#btn_cancel_paste_secrets');
    if (btnPasteSec && boxPasteSec) {
      btnPasteSec.onclick = () => {
        boxPasteSec.hidden = !boxPasteSec.hidden;
        if (!boxPasteSec.hidden && txtPasteSec) txtPasteSec.focus();
      };
    }
    if (btnCancelPasteSec && boxPasteSec) {
      btnCancelPasteSec.onclick = () => { boxPasteSec.hidden = true; };
    }
    if (btnApplyPasteSec && txtPasteSec) {
      btnApplyPasteSec.onclick = async () => {
        const rawJson = txtPasteSec.value.trim();
        if (!rawJson) return __cliCtx.toast('Вставьте содержимое JSON из secrets.json', true);
        btnApplyPasteSec.disabled = true;
        btnApplyPasteSec.textContent = 'Применяю… ⏳';
        try {
          await applyImportedSecretsJson(rawJson);
        } finally {
          btnApplyPasteSec.disabled = false;
          btnApplyPasteSec.textContent = 'Применить JSON в secrets.json';
        }
      };
    }

    const pgReconnectBtn = __cliCtx.$('#pg_reconnect_btn');
    if (pgReconnectBtn) {
      pgReconnectBtn.onclick = async () => {
        pgReconnectBtn.disabled = true;
        pgReconnectBtn.textContent = 'Подключаюсь… ⏳';
        const r = await __cliCtx.act(() => __cliCtx.api('/admin/database/reconnect', {}));
        pgReconnectBtn.disabled = false;
        pgReconnectBtn.textContent = '🔄 Проверить и переподключить БД';
        if (r) {
          if (r.pgActive) __cliCtx.toast('PostgreSQL подключён и база загружена!');
          else if (r.pgError) __cliCtx.toast('PostgreSQL недоступен: ' + r.pgError, true);
          else __cliCtx.toast('URL базы не задан — используется локальный data/db.json');
          re();
        }
      };
    }

    const tdefChk = __cliCtx.$('#tdef');
    const tdefBox = __cliCtx.$('#tdef_comps_box');
    if (tdefChk && tdefBox) {
      tdefChk.onchange = () => {
        tdefBox.style.opacity = tdefChk.checked ? '1' : '0.55';
      };
    }
    if (__cliCtx.$('#tdef_all')) __cliCtx.$('#tdef_all').onclick = () => ab.querySelectorAll('.tdef-comp').forEach((x: any) => { x.checked = true; });
    if (__cliCtx.$('#tdef_none')) __cliCtx.$('#tdef_none').onclick = () => ab.querySelectorAll('.tdef-comp').forEach((x: any) => { x.checked = false; });
    if (__cliCtx.$('#tdef_pro')) __cliCtx.$('#tdef_pro').onclick = () => {
      const pro = new Set(['rpl', 'supercup', 'cup_rpl', 'playoff', 'fnl']);
      ab.querySelectorAll('.tdef-comp').forEach((x: any) => { x.checked = pro.has(x.value); });
    };

    const flyeroTestBtn = __cliCtx.$('#s_flyero_test_btn');
    if (flyeroTestBtn) {
      flyeroTestBtn.onclick = async () => {
        const resBox = __cliCtx.$('#s_flyero_test_res');
        flyeroTestBtn.disabled = true;
        flyeroTestBtn.textContent = 'Проверяю Flyero… ⏳';
        if (resBox) resBox.hidden = true;
        try {
          const r = await __cliCtx.api('/admin/ads/flyero/test', {
            tgInitData: window.Telegram?.WebApp?.initData || '',
            tgUser: window.Telegram?.WebApp?.initDataUnsafe?.user || null
          });
          if (resBox) {
            resBox.hidden = false;
            resBox.innerHTML = `<div class="tag" style="background:#f0fdf4;color:#166534;border:1px solid #86efac;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(r?.message || 'Flyero API работает!')}</div>`;
          }
          __cliCtx.toast(r?.message || 'Flyero API работает!');
        } catch (err: any) {
          const msg = err?.message || 'Ошибка проверки Flyero API';
          if (resBox) {
            resBox.hidden = false;
            resBox.innerHTML = `<div class="tag" style="background:#fef2f2;color:#991b1b;border:1px solid #f87171;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(msg)}</div>`;
          }
          __cliCtx.toast(msg, true);
        } finally {
          if (flyeroTestBtn.isConnected) {
            flyeroTestBtn.disabled = false;
            flyeroTestBtn.textContent = '▶ Проверить Flyero API';
          }
        }
      };
    }

    const flyeroResetBtn = __cliCtx.$('#s_flyero_reset_btn');
    if (flyeroResetBtn) {
      flyeroResetBtn.onclick = async () => {
        flyeroResetBtn.disabled = true;
        try {
          const r = await __cliCtx.act(() => __cliCtx.api('/admin/ads/flyero/reset-passes', {}), (res: any) => res?.message || 'Перерывы Flyero сброшены');
          if (r) re();
        } finally {
          if (flyeroResetBtn.isConnected) flyeroResetBtn.disabled = false;
        }
      };
    }

    const mgramTestBtn = __cliCtx.$('#s_mgram_test_btn');
    if (mgramTestBtn) {
      mgramTestBtn.onclick = async () => {
        const resBox = __cliCtx.$('#s_mgram_test_res');
        mgramTestBtn.disabled = true;
        mgramTestBtn.textContent = 'Проверяю MGRAM… ⏳';
        if (resBox) resBox.hidden = true;
        try {
          const r = await __cliCtx.api('/admin/ads/mgram/test', {
            tgInitData: window.Telegram?.WebApp?.initData || '',
            tgUser: window.Telegram?.WebApp?.initDataUnsafe?.user || null
          });
          if (resBox) {
            resBox.hidden = false;
            resBox.innerHTML = `<div class="tag" style="background:#f0fdf4;color:#166534;border:1px solid #86efac;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(r?.message || 'MGRAM API работает!')}</div>`;
          }
          __cliCtx.toast(r?.message || 'MGRAM API работает!');
        } catch (err: any) {
          const msg = err?.message || 'Ошибка проверки MGRAM API';
          if (resBox) {
            resBox.hidden = false;
            resBox.innerHTML = `<div class="tag" style="background:#fef2f2;color:#991b1b;border:1px solid #f87171;padding:8px 12px;display:block;white-space:normal">${__cliCtx.e(msg)}</div>`;
          }
          __cliCtx.toast(msg, true);
        } finally {
          if (mgramTestBtn.isConnected) {
            mgramTestBtn.disabled = false;
            mgramTestBtn.textContent = '▶ Проверить MGRAM API';
          }
        }
      };
    }

    const ssvBtn = __cliCtx.$('#ssv');
    if (ssvBtn) ssvBtn.onclick = async () => {
      const keys: any = {}, models: any = {};
      for (const n of ['gemini', 'mistral', 'openrouter']) {
        keys[n] = __cliCtx.$('#k_' + n).value;
        models[n] = __cliCtx.$('#m_' + n).value;
        if (!keys[n]) delete keys[n];
      }
      if (__cliCtx.$('#m_mistralFallback')) models.mistralFallback = __cliCtx.$('#m_mistralFallback').value;
      const clearDbEl = __cliCtx.$('#s_clear_database_url');
      const clearFlyeroEl = __cliCtx.$('#s_clear_flyero_key');
      const clearMgramEl = __cliCtx.$('#s_clear_mgram_key');
      const flyeroHoursRaw = __cliCtx.$('#s_flyero_hours')?.value;
      const flyeroIntervalHours = flyeroHoursRaw !== undefined && flyeroHoursRaw !== '' ? Number(flyeroHoursRaw) : undefined;
      const flyeroLimitRaw = __cliCtx.$('#s_flyero_limit')?.value;
      const flyeroTasksLimit = flyeroLimitRaw !== undefined && flyeroLimitRaw !== '' ? Number(flyeroLimitRaw) : undefined;
      const techDefeatComps = Array.from(ab.querySelectorAll('.tdef-comp:checked')).map((x: any) => x.value);
      const r = await __cliCtx.act(() => __cliCtx.api('/admin/settings', { keys, models, databaseUrl: __cliCtx.$('#s_database_url')?.value || '', clearDatabaseUrl: !!(clearDbEl && clearDbEl.checked), workerUrl: __cliCtx.$('#s_worker_url').value.trim(), workerSecret: __cliCtx.$('#s_worker_secret').value, grounding: __cliCtx.$('#gr').checked, secPerMin: __cliCtx.$('#spm').value, breakSec: __cliCtx.$('#brk').value, tgToken: __cliCtx.$('#tgt').value, tgChat: __cliCtx.$('#tgc').value, siteUrl: __cliCtx.$('#url').value, flyeroEnabled: __cliCtx.$('#s_flyero_enabled') ? __cliCtx.$('#s_flyero_enabled').checked : undefined, flyeroIntervalHours, flyeroTasksLimit, requireFlyeroOutsideTg: __cliCtx.$('#s_flyero_outside_tg') ? __cliCtx.$('#s_flyero_outside_tg').checked : undefined, flyeroApiKey: __cliCtx.$('#s_flyero_key')?.value?.trim() || '', clearFlyeroApiKey: !!(clearFlyeroEl && clearFlyeroEl.checked), mgramEnabled: __cliCtx.$('#s_mgram_enabled') ? __cliCtx.$('#s_mgram_enabled').checked : undefined, mgramApiKey: __cliCtx.$('#s_mgram_key')?.value?.trim() || '', clearMgramApiKey: !!(clearMgramEl && clearMgramEl.checked), squadMax: __cliCtx.$('#sqm').value, chunks: __cliCtx.$('#chk').value, auto: __cliCtx.$('#auto').checked, campsTabEnabled: __cliCtx.$('#s_camps_tab_enabled') ? __cliCtx.$('#s_camps_tab_enabled').checked : undefined, techDefeat: __cliCtx.$('#tdef').checked, techDefeatComps, aiPromptNote: __cliCtx.$('#s_ai_note')?.value ?? '', aiPromptNoteScope: __cliCtx.$('#s_ai_note_scope')?.value || 'all', systemPrompt: __cliCtx.$('#sys').value }), (r: any) => {
        if (r?.databaseUrlChanged) {
          if (r.pgActive) return 'Настройки сохранены · PostgreSQL подключён!';
          if (r.pgError) return 'Настройки сохранены · PostgreSQL недоступен: ' + r.pgError;
          return 'Настройки сохранены · локальный data/db.json';
        }
        return 'Настройки сохранены';
      });
      if (r && r.databaseUrlChanged && !r.pgActive && r.pgError) {
        __cliCtx.toast('Ошибка PostgreSQL: ' + r.pgError, true);
      }
      if (r) { try { __cliCtx.S.st = await __cliCtx.api('/state'); __cliCtx.drawChrome(); } catch {} }
      re();
    };
  }
}
}
