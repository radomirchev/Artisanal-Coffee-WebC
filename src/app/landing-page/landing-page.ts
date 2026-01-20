import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement } from 'lit/decorators.js';
import { Router } from '@vaadin/router';
import { defineComponents, IgcButtonComponent, IgcIconButtonComponent, IgcIconComponent, IgcNavbarComponent } from 'igniteui-webcomponents';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcNavbarComponent, IgcIconComponent, IgcButtonComponent, IgcIconButtonComponent);

@customElement('app-landing-page')
export default class LandingPage extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 0;
    }
    .landing-page-nav-bar {
      color: var(--ig-surface-500-contrast);
      background-color: var(--ig-surface-500);
      z-index: 1;
      position: sticky;
      width: 100%;
      min-width: 100%;
      max-width: 100%;
    }
    .landing-page-container {
      overflow: auto;
      display: block;
      position: relative;
      min-width: 0;
      min-height: 0;
      flex-grow: 1;
    }
    .row-layout {
      display: flex;
    }
    .group {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 1rem;
      overflow: hidden;
    }
    .app-logo {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .app-icon {
      --size: 24px;
      font-size: 24px;
      width: 24px;
      height: 24px;
    }
    .app-title {
      height: max-content;
      min-width: min-content;
    }
    .icon {
      color: var(--ig-surface-500-contrast);
    }
    .home-nav-button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
      flex-shrink: 0;
    }
    .search-icon::part(base) {
      color: var(--ig-surface-500-contrast);
    }
  `;

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <igc-navbar class="landing-page-nav-bar">
        <div class="row-layout group">
          <div @click=${() => Router.go(`/landing-page/landing-page-content`)} class="row-layout app-logo">
            <span class="material-icons app-icon">
              coffee
            </span>
            <h6 class="app-title">
              Artisanal Coffee
            </h6>
          </div>
          <igc-button variant="flat" type="button" class="home-nav-button">
            Home
          </igc-button>
          <igc-button variant="flat" type="button" class="home-nav-button">
            How it Works
          </igc-button>
          <igc-button variant="flat" type="button" class="home-nav-button">
            Pricing
          </igc-button>
          <igc-button variant="flat" type="button" class="home-nav-button">
            Dashboard
          </igc-button>
          <igc-button variant="flat" type="button" class="home-nav-button">
            Inventory
          </igc-button>
        </div>
        <igc-icon-button variant="flat" slot="end" class="search-icon">
          <span class="material-icons icon">
            search
          </span>
        </igc-icon-button>
        <igc-icon-button variant="flat" slot="end" class="search-icon">
          <span class="material-icons icon">
            perm_identity
          </span>
        </igc-icon-button>
        <igc-icon-button variant="flat" slot="end" class="search-icon">
          <span class="material-icons icon">
            shopping_cart
          </span>
        </igc-icon-button>
      </igc-navbar>
      <slot class="landing-page-container"></slot>
    `;
  }
}
