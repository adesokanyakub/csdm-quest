import {css, html, unsafeCSS} from 'lit';
import {customElement} from 'lit/decorators.js';
import {AIUXWidgetElement, decorators} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import {GAME_CSS} from './game/styles.js';
import {createGame} from './game/engine.js';
import {createHost} from './game/sync.js';

const {name, description, bestFor, chatCompatible, category, server, discoverable, acl} = decorators;

// Styles the port adds on top of the prototype CSS: Open in CMDB line and the leaderboard.
const PORT_CSS = `
:host{--cq-scrim:rgba(5,3,25,.82)}
.foot{text-align:center;padding:0 16px 24px}
.cmdb{margin:8px 0 0;font-size:14px;overflow-wrap:anywhere}
.cmdbl{color:var(--gold);font-weight:800}
.lbp{margin-top:16px;background:var(--glass2);border:1px solid var(--line);border-radius:16px;padding:14px}
.lbf label{display:block;font-weight:700;margin:6px 0}
.lbf input{font:inherit;color:#fff;background:rgba(0,0,0,.25);border:1px solid var(--line);border-radius:12px;padding:10px 12px;flex:1 1 180px}
.lbtab{width:100%;margin-top:8px}
.lbtab caption{text-align:left;padding-bottom:6px}
.lbtab tr.me td{background:color-mix(in srgb,var(--gold) 28%,transparent);font-weight:700}
@media (forced-colors: active){.lbtab tr.me td{outline:2px solid CanvasText}}
`;

// The CSDM Quest game (port of the prototype index.html). The prototype's page markup is rendered once;
// the game engine then draws every scene into it, as in the prototype.
@customElement('x-1925408-csdmgame-game')
@name('CSDM Quest')
@description('Arcade game: build a real CSDM 5 model in the CMDB, one decision at a time.')
@bestFor('Learning the Common Service Data Model by playing.')
@chatCompatible(false)
@category('custom')
@server('./server-script.js')
// Players only (admins pass too): covers the widget and its server calls (CMDB writes, leaderboard).
@acl([{decision: 'allow_if', roles: ['x_1925408_csdmgame.player'], id: 'csdmquest-game-player'}])
@discoverable(true)
export default class CsdmQuestGame extends AIUXWidgetElement {
  // Prototype CSS, then the rules for the shell markup in render() (moved here from the prototype CSS
  // unchanged by scripts/port/make-game.mjs), then the port's own additions.
  static styles = [
    unsafeCSS(GAME_CSS),
    css`
      .stats {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .modal {
        position: fixed;
        inset: 0;
        background: var(--cq-scrim);
        z-index: 30;
        display: none;
        overflow: auto;
        padding: min(4vw, 24px);
      }
      .modal.open {
        display: block;
      }
    `,
    unsafeCSS(PORT_CSS)
  ];

  firstUpdated() {
    this._game = createGame(this.renderRoot, createHost(this));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._game) this._game.destroy();
  }

  render() {
    return html`
      <div class="cqroot">
        <header class="hud" id="hud">
          <div class="logo">
            <svg width="32" height="32" viewBox="0 0 34 34" aria-hidden="true">
              <path d="M6 30 L16 4 L22 4 L18 22 L30 22 L28 30 Z" fill="#fff" />
              <path d="M18 22 L30 22 L28 30 L16 30 Z" fill="#ff5a5f" />
            </svg>
            <span data-i18n-skip>CSDM QUEST</span>
            <button class="ghost back" id="back" aria-label=${i18n.getMessage('Go back one step')}>${i18n.getMessage('← Back')}</button>
          </div>
          <nav class="track" id="track" aria-label=${i18n.getMessage('CSDM domains')}></nav>
          <div class="stats" id="stats"></div>
        </header>
        <div><section class="stage" id="stage" aria-live="polite"></section></div>
        <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mt"><div class="mbox" id="mbox"></div></div>
        <p class="small foot">
          ${i18n.getMessage(
            "Records you create are written to this instance's CMDB, and removed when you reset or play again. All companies, products and figures are fictional and simulated."
          )}
        </p>
      </div>
    `;
  }
}
