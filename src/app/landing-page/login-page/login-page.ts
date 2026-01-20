import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { Router } from '@vaadin/router';
import { defineComponents, IgcButtonComponent, IgcCheckboxChangeEventArgs, IgcCheckboxComponent, IgcInputComponent } from 'igniteui-webcomponents';
import { ifDefined } from 'lit/directives/if-defined.js';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcInputComponent, IgcCheckboxComponent, IgcButtonComponent);

@customElement('app-login-page')
export default class LoginPage extends LitElement {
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
    .login-form-row-layout {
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
    .login-form-column-layout {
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
    .login-form-fields {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .remember-me-forgot-pass {
      justify-content: space-between;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .create-account-prompt {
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
    .forgot-password-link {
      color: var(--ig-info-500);
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .create-account-link {
      color: var(--ig-info-500);
      cursor: pointer;
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .login-email-input {
      height: max-content;
      min-width: min-content;
    }
    .remember-me-checkbox {
      width: max-content;
      height: max-content;
    }
    .sign-in-button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
    }
  `;

  @state()
  private value?: string;

  @state()
  private value1?: string;

  @state()
  private checked: boolean = false;

  render() {
    return html`
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="row-layout login-form-row-layout">
        <div class="column-layout login-form-column-layout">
          <h4 class="content">
            Login
          </h4>
          <div class="column-layout login-form-fields">
            <igc-input type="email" value=${ifDefined(this.value)} label="Email address" required=${true} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value = e.detail} class="login-email-input">
              <p slot="value-missing">This field is required</p>
            </igc-input>
            <igc-input type="password" value=${ifDefined(this.value1)} label="Password" required=${true} ?outlined=${true} @igcChange=${(e: CustomEvent<string>) => this.value1 = e.detail} class="login-email-input">
              <p slot="value-missing">This field is required</p>
            </igc-input>
            <div class="row-layout remember-me-forgot-pass">
              <igc-checkbox .labelPosition=${"after"} .checked=${this.checked} @igcChange=${(e: CustomEvent<IgcCheckboxChangeEventArgs>) => this.checked = !!e.detail.checked} class="remember-me-checkbox">
                Remember me
              </igc-checkbox>
              <a target="_blank" class="typography__body-2 forgot-password-link">
                Forgot your password?
              </a>
            </div>
            <igc-button type="button" class="sign-in-button">
              Sign in
            </igc-button>
          </div>
          <div class="row-layout create-account-prompt">
            <p class="typography__body-2 content">
              Don't have an account?
            </p>
            <a target="_blank" @click=${() => Router.go(`/landing-page/register-page`)} class="typography__body-2 create-account-link">
              Create new account
            </a>
          </div>
        </div>
      </div>
    `;
  }
}
