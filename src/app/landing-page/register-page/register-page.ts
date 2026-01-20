import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { Router } from '@vaadin/router';
import { defineComponents, IgcButtonComponent, IgcInputComponent } from 'igniteui-webcomponents';
import { ifDefined } from 'lit/directives/if-defined.js';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcInputComponent, IgcButtonComponent);

@customElement('app-register-page')
export default class RegisterPage extends LitElement {
  static styles = css`
    :host {
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
    }
    .row-layout {
      display: flex;
    }
    .registration-form-row-layout {
      justify-content: center;
      align-items: center;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      padding: 32px;
      min-width: min-content;
      min-height: 0;
      flex-grow: 1;
      flex-basis: 0;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .registration-form-column-layout {
      justify-content: center;
      align-items: stretch;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      min-width: 320px;
      min-height: 50px;
      max-width: 560px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .registration-form-header {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .registration-form-fields {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .login-prompt {
      justify-content: center;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .content {
      height: max-content;
      min-width: min-content;
    }
    .sign-in-link {
      color: var(--ig-info-500);
      cursor: pointer;
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .full-name-input {
      height: max-content;
      min-width: min-content;
    }
    .create-account-button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
    }
  `;

  @state()
  private value?: string;

  @state()
  private value1?: string;

  @state()
  private value2?: string;

  @state()
  private value3?: string;

  render() {
    return html`
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="row-layout registration-form-row-layout">
        <div class="column-layout registration-form-column-layout">
          <div class="column-layout registration-form-header">
            <h4 class="content">
              Create Account
            </h4>
            <h6 class="content">
              Sign up to start your coffee journey
            </h6>
          </div>
          <div class="column-layout registration-form-fields">
            <igc-input value=${ifDefined(this.value)} label="Full Name" placeholder="Enter your full name" required=${true} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value = e.detail} class="full-name-input">
              <p slot="value-missing">This field is required</p>
            </igc-input>
            <igc-input type="email" value=${ifDefined(this.value1)} label="Email address" placeholder="your.email@example.com" required=${true} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value1 = e.detail} class="full-name-input">
              <p slot="value-missing">This field is required</p>
            </igc-input>
            <igc-input type="password" value=${ifDefined(this.value2)} label="Password" placeholder="Create a password" required=${true} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value2 = e.detail} class="full-name-input">
              <p slot="value-missing">This field is required</p>
            </igc-input>
            <igc-input type="password" value=${ifDefined(this.value3)} label="Password" placeholder="Confirm your password" required=${true} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value3 = e.detail} class="full-name-input">
              <p slot="value-missing">This field is required</p>
            </igc-input>
            <igc-button type="button" class="create-account-button">
              Create account
            </igc-button>
          </div>
          <div class="row-layout login-prompt">
            <p class="typography__body-2 content">
              Already have an account?
            </p>
            <a target="_blank" @click=${() => Router.go(`/landing-page/login-page`)} class="typography__body-2 sign-in-link">
              Sign in
            </a>
          </div>
        </div>
      </div>
    `;
  }
}
