// Connects the game engine to the server (x_1925408_csdmgame.CsdmQuestApi through the widget server script).
// The game never waits on the server: every call runs in the background, in order, and a failed call shows
// "Couldn't save to the CMDB – retrying" and is tried once more.
import {i18n} from '@servicenow/aiux/aiux-services';

// Prototype records that stand for several server records (e.g. 'loc' = Locations ×6 = loc1..loc6).
const SPLIT = {loc: 'loc', cap: 'cap', info: 'info', web: 'web', aps2: 'app', hosts: 'host', items: 'item'};

// Domain steps in play order (same as CsdmQuestAviation.STEPS on the server).
const STEPS = ['found', 'idea', 'design', 'build', 'deliv', 'cons', 'port'];

const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);

export function createHost(widget) {
  let sessionId = '';
  let industry = '';
  let starting = null;
  let queue = Promise.resolve();
  let keys = {}; // server key -> {table, id, step}
  let completed = false;
  let gen = 0; // bumped by Play again, so a late answer for the old game is ignored

  const root = () => widget.renderRoot;
  const toast = text => {
    const wrap = root().querySelector('.cqroot');
    if (!wrap) return;
    const e = document.createElement('div');
    e.className = 'toast';
    e.setAttribute('role', 'status');
    e.textContent = text;
    wrap.appendChild(e);
    setTimeout(() => e.remove(), 2600);
  };

  async function call(method, args) {
    const res = await widget.server.get({action: 'api', method, args: JSON.stringify(args)});
    if (!res || res.isError) throw new Error((res && res.errorMessage) || 'No response');
    const r = res.result;
    if (r && r.ok === false && r.error && !r.records) throw new Error(r.error);
    return r;
  }

  async function withRetry(what, fn) {
    try {
      return await fn();
    } catch (e1) {
      console.warn('CSDM Quest: ' + what + ' failed, retrying', e1);
      toast(i18n.getMessage("Couldn't save to the CMDB – retrying"));
      try {
        return await fn();
      } catch (e2) {
        console.warn('CSDM Quest: ' + what + ' failed', e2);
        toast(i18n.getMessage("Couldn't save to the CMDB"));
        return null;
      }
    }
  }

  function remember(records, step) {
    (records || []).forEach(x => {
      if (x && x.key && x.sysId) keys[x.key] = {table: x.table, id: x.sysId, step};
    });
  }

  // Forget the CMDB links of records made by the given steps: they are being rebuilt (the player went Back
  // and is clearing an earlier domain again), so the game shows "Saving to the CMDB…" instead of stale links.
  function forget(test) {
    Object.keys(keys).forEach(k => {
      if (test(keys[k].step)) delete keys[k];
    });
  }
  const fromStep = step => s => STEPS.indexOf(s) >= STEPS.indexOf(step);

  function ensureSession() {
    if (sessionId) return Promise.resolve(sessionId);
    if (!starting) {
      const g = gen;
      starting = withRetry('startSession', () => call('startSession', [industry])).then(r => {
        if (g !== gen) return '';
        if (r && r.sessionId) sessionId = r.sessionId;
        starting = null;
        return sessionId;
      });
    }
    return starting;
  }

  // Server records behind one prototype record id.
  function refsFor(id) {
    if (keys[id]) return [keys[id]];
    const p = SPLIT[id];
    if (!p) return [];
    const re = new RegExp('^' + p + '\\d+$');
    return Object.keys(keys)
      .filter(k => re.test(k))
      .sort((a, b) => a.localeCompare(b, undefined, {numeric: true}))
      .map(k => keys[k]);
  }

  function cmdbLink(id, label) {
    const refs = refsFor(id);
    if (!refs.length) {
      const msg = industry === 'aviation' && (sessionId || starting) ? i18n.getMessage('Saving to the CMDB…') : i18n.getMessage('Not saved to the CMDB');
      return `<span class="small">${esc(msg)}</span>`;
    }
    const table = refs[0].table;
    const href =
      refs.length === 1
        ? `/${table}.do?sys_id=${refs[0].id}`
        : `/${table}_list.do?sysparm_query=sys_idIN${refs.map(r => r.id).join(',')}`;
    const name = i18n.getMessage('Open in CMDB: {0}', [label]);
    return `<a class="cmdbl" href="${esc(href)}" target="_blank" rel="noopener" aria-label="${esc(name + ' ' + i18n.getMessage('(opens in a new tab)'))}">${esc(i18n.getMessage('Open in CMDB'))} ↗</a> <span class="small">${esc(label)} · <code>${esc(table)}</code>${refs.length > 1 ? ' ×' + refs.length : ''}</span>`;
  }

  function fmtDate(v) {
    if (!v) return '';
    const d = new Date(String(v).replace(' ', 'T') + 'Z');
    return isNaN(d) ? v : new Intl.DateTimeFormat(undefined, {dateStyle: 'medium', timeStyle: 'short'}).format(d);
  }

  async function showBoard(el) {
    const out = el.querySelector('.lbt');
    if (!out) return;
    const r = await withRetry('getLeaderboard', () => call('getLeaderboard', []));
    if (!r) return;
    const rows = r.rows || [];
    out.innerHTML = rows.length
      ? `<table class="lbtab"><caption class="small">${esc(i18n.getMessage('Top 20 by CSDM XP; ties go to the earliest finish'))}</caption><thead><tr><th scope="col">#</th><th scope="col">${esc(i18n.getMessage('Player'))}</th><th scope="col" class="n">${esc(i18n.getMessage('XP'))}</th><th scope="col">${esc(i18n.getMessage('Stars'))}</th><th scope="col">${esc(i18n.getMessage('Finished'))}</th></tr></thead><tbody>${rows
          .map(x => {
            const mine = x.sessionId === sessionId;
            return `<tr class="${mine ? 'me' : ''}"${mine ? ' aria-current="true"' : ''}><td>${x.rank}</td><td>${esc(x.displayName)}${mine ? ` <b>${esc(i18n.getMessage('(you)'))}</b>` : ''}</td><td class="n">${x.xp}</td><td aria-label="${esc(i18n.getMessage('{0} of 3 stars', [String(x.stars)]))}">${'★'.repeat(x.stars)}</td><td>${esc(fmtDate(x.completed))}</td></tr>`;
          })
          .join('')}</tbody></table>`
      : `<p class="small">${esc(i18n.getMessage('No finished games yet. Be the first.'))}</p>`;
  }

  return {
    // The prototype scrolled the window to the top on every scene change.
    scrollTop(instant) {
      widget.scrollIntoView({block: 'start', behavior: instant ? 'auto' : 'smooth'});
    },

    start(ind) {
      if (sessionId || starting) return;
      industry = ind;
      ensureSession();
    },

    // A domain was cleared: create its records and links on the server (CsdmQuestApi.clearStep).
    // The server retires this step's earlier records and every later step's before it builds this step again.
    cleared(step, choices) {
      if (industry !== 'aviation') return;
      const snapshot = JSON.parse(JSON.stringify(choices || {}));
      const g = gen;
      forget(fromStep(step));
      queue = queue.then(async () => {
        const sid = await ensureSession();
        if (!sid) return;
        const r = await withRetry('clearStep ' + step, async () => {
          const res = await call('clearStep', [sid, step, snapshot]);
          if (!res || !res.records) throw new Error((res && res.error) || 'No records returned');
          return res;
        });
        if (g !== gen) return;
        // An answer for a later step that was still on its way is stale too.
        forget(fromStep(step));
        if (r) {
          remember(r.records, step);
          const bad = (r.records || []).concat(r.links || []).filter(x => ['created', 'exists', 'shared'].indexOf(x.status) < 0);
          if (bad.length) console.warn('CSDM Quest: ' + step + ' saved with problems', bad);
        }
      });
    },

    // Back: the game state went back to an earlier copy; forget links of domains it no longer has cleared.
    back(done) {
      forget(s => !(done && done[s]));
    },

    // Blueprint, trace and map: put an "Open in CMDB" line for the shown record into the container.
    pick(container, id, S) {
      const r = S.recs.find(x => x.id === id);
      if (!r || !container) return;
      let bar = container.querySelector(':scope > .cmdb');
      if (!bar) {
        bar = document.createElement('p');
        bar.className = 'cmdb';
        bar.setAttribute('aria-live', 'polite');
        container.appendChild(bar);
      }
      bar.innerHTML = cmdbLink(id, r.label);
    },

    // Finale: ask for a display name, complete the session, show the leaderboard.
    finale(el, summary) {
      if (!el) return;
      el.innerHTML = `<div class="lbp"><h3>${esc(i18n.getMessage('Leaderboard'))}</h3>${
        completed
          ? ''
          : `<form class="lbf"><label for="lbn">${esc(i18n.getMessage('Your display name (up to 40 characters)'))}</label><div class="row"><input id="lbn" name="displayName" maxlength="40" autocomplete="nickname" required><button class="cta" type="submit">${esc(i18n.getMessage('Save my score'))}</button></div></form>`
      }<p class="lbs small" role="status" aria-live="polite"></p><div class="lbt"></div></div>`;
      const status = el.querySelector('.lbs');
      const form = el.querySelector('.lbf');
      if (form) {
        form.addEventListener('submit', async ev => {
          ev.preventDefault();
          const name = String(form.querySelector('#lbn').value || '').replace(/\s+/g, ' ').trim().slice(0, 40);
          if (!name) {
            status.textContent = i18n.getMessage('Enter a display name.');
            form.querySelector('#lbn').focus();
            return;
          }
          const btn = form.querySelector('button');
          btn.disabled = true;
          status.textContent = i18n.getMessage('Saving your score…');
          await queue;
          const sid = await ensureSession();
          if (!sid) {
            status.textContent = i18n.getMessage("Your game wasn't saved to the CMDB, so it can't join the leaderboard.");
            btn.disabled = false;
            return;
          }
          const r = await withRetry('completeSession', () => call('completeSession', [sid, Object.assign({displayName: name}, summary)]));
          if (!r) {
            btn.disabled = false;
            status.textContent = '';
            return;
          }
          completed = true;
          form.remove();
          status.textContent = i18n.getMessage('Saved as {0}.', [name]);
          showBoard(el);
        });
      }
      showBoard(el);
    },

    // "Reset my records": delete everything this session created. A finished game stays on the leaderboard.
    resetRecords() {
      if (!sessionId) {
        toast(i18n.getMessage('Nothing to reset'));
        return;
      }
      const sid = sessionId;
      queue = queue.then(async () => {
        const r = await withRetry('resetSession', () => call('resetSession', [sid]));
        if (!r) return;
        keys = {};
        toast(r.ok ? i18n.getMessage('Your records were removed from the CMDB') : i18n.getMessage('Some records could not be removed'));
        if (!r.ok) console.warn('CSDM Quest: reset left records', r.left);
      });
    },

    // "Play again": reset this session's records in the background and start fresh.
    playAgain() {
      const sid = sessionId;
      const old = queue;
      gen++;
      sessionId = '';
      starting = null;
      keys = {};
      completed = false;
      queue = Promise.resolve();
      if (sid) old.then(() => withRetry('resetSession', () => call('resetSession', [sid])));
    }
  };
}
