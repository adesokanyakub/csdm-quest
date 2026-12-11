import {html, css} from 'lit';
import {customElement} from 'lit/decorators.js';
import {AIUXElement, decorators} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import {setDocumentTitle} from '../../utils/document-title.js';
import '../../widgets/csdmquest-game/index.js';

const {global} = decorators;

@customElement('x-1925408-csdmgame-home-page')
@global(false)
export default class HomePage extends AIUXElement {
  static styles = css`
    :host {
      display: block;
    }
  `;

  firstUpdated() {
    setDocumentTitle(i18n.getMessage('CSDM Quest'));
  }

  render() {
    return html`
      <x-1925408-csdmgame-game></x-1925408-csdmgame-game>
    `;
  }
}
