import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { defineComponents, IgcAvatarComponent, IgcButtonComponent, IgcCardComponent, IgcIconComponent, IgcListComponent, IgcListItemComponent } from 'igniteui-webcomponents';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcButtonComponent, IgcCardComponent, IgcAvatarComponent, IgcIconComponent, IgcListComponent, IgcListItemComponent);

@customElement('app-landing-page-content')
export default class LandingPageContent extends LitElement {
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
    .row-layout {
      display: flex;
    }
    .hero-section {
      background-color: var(--ig-surface-500);
      justify-content: center;
      align-items: stretch;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      padding: 48px 32px;
      min-width: 50px;
      min-height: 400px;
      flex-shrink: 0;
    }
    .hero-section-wrapper {
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      max-width: 1400px;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .hero-section-content {
      justify-content: center;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 320px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .hero-buttons {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .hero-actions {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 16px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .how-it-works-section {
      background-color: var(--ig-surface-500);
      justify-content: center;
      align-items: center;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      padding: 48px 32px;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .how-it-works-section-wrapper {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      max-width: 1400px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .how-it-works-header {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .how-it-works-cards {
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .step-1-card {
      --header-text-color: var(--ig-card-header-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --subtitle-text-color: var(--ig-card-subtitle-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --content-text-color: var(--ig-card-content-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --actions-text-color: var(--ig-card-actions-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --background: var(--ig-surface-200);
      height: max-content;
      min-width: 240px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .step-1-card-content {
      justify-content: flex-start;
      align-items: flex-start;
      align-content: flex-start;
      gap: 16px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .pricing-section {
      background-color: var(--ig-surface-50);
      justify-content: center;
      align-items: center;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      padding: 48px 32px;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .pricing-cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-template-rows: repeat(2, 1fr);
      justify-items: stretch;
      align-items: stretch;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .starter-plan-card {
      --header-text-color: var(--ig-card-header-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --subtitle-text-color: var(--ig-card-subtitle-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --content-text-color: var(--ig-card-content-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --actions-text-color: var(--ig-card-actions-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --background: var(--ig-card-background, var(--surface-500));
      height: max-content;
      min-width: 240px;
    }
    .starter-plan-content {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 16px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .starter-plan-name-and-price {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 4px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .content {
      height: max-content;
      min-width: min-content;
    }
    .engage-statement {
      color: var(--ig-gray-800);
      height: max-content;
      min-width: min-content;
    }
    .hero-image {
      object-fit: cover;
      border-radius: 8px;
      min-width: 200px;
      min-height: 0;
      max-height: 350px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .content_1 {
      text-align: center;
      height: max-content;
      min-width: min-content;
    }
    .step-1-icon {
      --ig-size: var(--ig-size-medium);
    }
    .icon {
      color: var(--ig-secondary-100-contrast);
    }
    .starter-plan-benefit-1-icon {
      --ig-size: var(--ig-size-small);
    }
    .step-1-icon_1::part(base) {
      color: var(--ig-secondary-100-contrast);
      background-color: var(--ig-secondary-100);
    }
    .step-1-icon_2::part(base) {
      color: var(--ig-secondary-100-contrast);
      background-color: var(--ig-secondary-100);
    }
    .step-1-icon_3::part(base) {
      color: var(--ig-secondary-100-contrast);
      background-color: var(--ig-secondary-100);
    }
    .starter-plan-benefit-1-icon_1::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_2::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_3::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_4::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_5::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_6::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_7::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_8::part(base) {
      background-color: transparent;
    }
    .starter-plan-benefit-1-icon_9::part(base) {
      background-color: transparent;
    }
    .body-content {
      min-width: 50px;
      min-height: 50px;
    }
    .actions-content {
      min-width: 50px;
      min-height: 40px;
    }
    .main-action-button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
      flex-shrink: 0;
    }
    .step-1-button {
      --ig-size: var(--ig-size-medium);
      height: max-content;
    }
    .starter-plan-benefits {
      height: max-content;
    }
  `;

  @state()
  private starterPlanBenefitsSelectedItem?: string;

  @state()
  private enthusiastPlanBenefitsSelectedItem?: string;

  @state()
  private connoisseurPlanBenefitsSelectedItem?: string;

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="row-layout hero-section">
        <div class="row-layout hero-section-wrapper">
          <div class="column-layout hero-section-content">
            <h2 class="content">
              Artisanal Coffee, Delivered to Your Door
            </h2>
            <h6 class="content">
              Experience the freshest roasts and unique flavors from around the world.
            </h6>
            <div class="column-layout hero-buttons">
              <div class="row-layout hero-actions">
                <igc-button type="button" class="main-action-button">
                  Subscribe Now
                </igc-button>
                <igc-button variant="outlined" type="button" class="main-action-button">
                  Learn More
                </igc-button>
              </div>
              <p class="typography__body-2 engage-statement">
                Join our community of coffee lovers and elevate your morning ritual.
              </p>
            </div>
          </div>
          <img src="/src/assets/Auto%20generated%20image%20for%20b467b9ea-ff73-4450-b349-366393489b14-b33bdec7-a4cd-486b-93ad-f33973961e44.png" alt="" class="hero-image" />
        </div>
      </div>
      <div class="row-layout how-it-works-section">
        <div class="column-layout how-it-works-section-wrapper">
          <div class="column-layout how-it-works-header">
            <h4 class="content_1">
              How It Works
            </h4>
            <h6 class="content_1">
              Simple steps to your perfect cup
            </h6>
          </div>
          <div class="row-layout how-it-works-cards">
            <igc-card class="step-1-card">
              <igc-card-header>
                <h3 slot="title">
              </h3>
                <h5 slot="subtitle">
              </h5>
              </igc-card-header>
              <igc-card-content class="body-content">
                <div class="column-layout step-1-card-content">
                  <igc-avatar shape="circle" class="step-1-icon step-1-icon_1">
                    <span class="material-icons icon">
                      filter_vintage
                    </span>
                  </igc-avatar>
                  <h6 class="content">
                    Select Your Blend
                  </h6>
                  <p class="typography__body-1 content">
                    Choose from our curated selection of single-origin and blended coffees.
                  </p>
                </div>
              </igc-card-content>
              <igc-card-actions class="actions-content">
                <igc-button variant="flat" type="button" slot="start" class="step-1-button">
                  <span>Learn more</span>
                  <span class="material-icons">
                    arrow_right_alt
                  </span>
                </igc-button>
              </igc-card-actions>
            </igc-card>
            <igc-card class="step-1-card">
              <igc-card-header>
                <h3 slot="title">
              </h3>
                <h5 slot="subtitle">
              </h5>
              </igc-card-header>
              <igc-card-content class="body-content">
                <div class="column-layout step-1-card-content">
                  <igc-avatar shape="circle" class="step-1-icon step-1-icon_2">
                    <span class="material-icons icon">
                      calendar_today
                    </span>
                  </igc-avatar>
                  <h6 class="content">
                    Set Your Schedule
                  </h6>
                  <p class="typography__body-1 content">
                    Decide how often you want to receive fresh coffee at your door.
                  </p>
                </div>
              </igc-card-content>
              <igc-card-actions class="actions-content">
                <igc-button variant="flat" type="button" slot="start" class="step-1-button">
                  <span>Learn more</span>
                  <span class="material-icons">
                    arrow_right_alt
                  </span>
                </igc-button>
              </igc-card-actions>
            </igc-card>
            <igc-card class="step-1-card">
              <igc-card-header>
                <h3 slot="title">
              </h3>
                <h5 slot="subtitle">
              </h5>
              </igc-card-header>
              <igc-card-content class="body-content">
                <div class="column-layout step-1-card-content">
                  <igc-avatar shape="circle" class="step-1-icon step-1-icon_3">
                    <span class="material-icons icon">
                      local_shipping
                    </span>
                  </igc-avatar>
                  <h6 class="content">
                    Enjoy Fresh Coffee
                  </h6>
                  <p class="typography__body-1 content">
                    Your freshly roasted coffee will arrive right at your doorstep.
                  </p>
                </div>
              </igc-card-content>
              <igc-card-actions class="actions-content">
                <igc-button variant="flat" type="button" slot="start" class="step-1-button">
                  <span>Learn more</span>
                  <span class="material-icons">
                    arrow_right_alt
                  </span>
                </igc-button>
              </igc-card-actions>
            </igc-card>
          </div>
        </div>
      </div>
      <div class="row-layout pricing-section">
        <div class="column-layout how-it-works-section-wrapper">
          <div class="column-layout how-it-works-header">
            <h4 class="content_1">
              Our Subscription Plans
            </h4>
            <h6 class="content_1">
              Choose the perfect plan for your coffee needs
            </h6>
          </div>
          <div class="pricing-cards">
            <igc-card class="starter-plan-card">
              <igc-card-header>
                <h3 slot="title">
              </h3>
                <h5 slot="subtitle">
              </h5>
              </igc-card-header>
              <igc-card-content class="body-content">
                <div class="column-layout starter-plan-content">
                  <div class="column-layout how-it-works-header">
                    <div class="column-layout starter-plan-name-and-price">
                      <h5 class="content_1">
                        Starter Roast
                      </h5>
                      <h2 class="content_1">
                        $19.99/month
                      </h2>
                    </div>
                  </div>
                  <p class="typography__body-1 content_1">
                    Perfect for light coffee drinkers.
                  </p>
                  <igc-list class="starter-plan-benefits">
                    <igc-list-item ?selected=${this.starterPlanBenefitsSelectedItem != null && this.starterPlanBenefitsSelectedItem === '0'} @click=${() => this.starterPlanBenefitsSelectedItem = '0'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_1">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">1 bag of coffee per month</div>
                    </igc-list-item>
                    <igc-list-item ?selected=${this.starterPlanBenefitsSelectedItem != null && this.starterPlanBenefitsSelectedItem === '1'} @click=${() => this.starterPlanBenefitsSelectedItem = '1'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_2">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">Curated blend</div>
                    </igc-list-item>
                    <igc-list-item ?selected=${this.starterPlanBenefitsSelectedItem != null && this.starterPlanBenefitsSelectedItem === '2'} @click=${() => this.starterPlanBenefitsSelectedItem = '2'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_3">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">Free shipping</div>
                    </igc-list-item>
                  </igc-list>
                  <igc-button type="button" class="step-1-button">
                    Choose Plan
                  </igc-button>
                </div>
              </igc-card-content>
            </igc-card>
            <igc-card class="starter-plan-card">
              <igc-card-header>
                <h3 slot="title">
              </h3>
                <h5 slot="subtitle">
              </h5>
              </igc-card-header>
              <igc-card-content class="body-content">
                <div class="column-layout starter-plan-content">
                  <div class="column-layout how-it-works-header">
                    <div class="column-layout starter-plan-name-and-price">
                      <h5 class="content_1">
                        Enthusiast Brew
                      </h5>
                      <h2 class="content_1">
                        $34.99/month
                      </h2>
                    </div>
                  </div>
                  <p class="typography__body-1 content_1">
                    For those who love to explore diverse flavors.
                  </p>
                  <igc-list class="starter-plan-benefits">
                    <igc-list-item ?selected=${this.enthusiastPlanBenefitsSelectedItem != null && this.enthusiastPlanBenefitsSelectedItem === '0'} @click=${() => this.enthusiastPlanBenefitsSelectedItem = '0'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_4">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">2 bags of coffee per month</div>
                    </igc-list-item>
                    <igc-list-item ?selected=${this.enthusiastPlanBenefitsSelectedItem != null && this.enthusiastPlanBenefitsSelectedItem === '1'} @click=${() => this.enthusiastPlanBenefitsSelectedItem = '1'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_5">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">Customizable blends</div>
                    </igc-list-item>
                    <igc-list-item ?selected=${this.enthusiastPlanBenefitsSelectedItem != null && this.enthusiastPlanBenefitsSelectedItem === '2'} @click=${() => this.enthusiastPlanBenefitsSelectedItem = '2'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_6">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">Early access to new roasts</div>
                    </igc-list-item>
                  </igc-list>
                  <igc-button type="button" class="step-1-button">
                    Choose Plan
                  </igc-button>
                </div>
              </igc-card-content>
            </igc-card>
            <igc-card class="starter-plan-card">
              <igc-card-header>
                <h3 slot="title">
              </h3>
                <h5 slot="subtitle">
              </h5>
              </igc-card-header>
              <igc-card-content class="body-content">
                <div class="column-layout starter-plan-content">
                  <div class="column-layout how-it-works-header">
                    <div class="column-layout starter-plan-name-and-price">
                      <h5 class="content_1">
                        Connoisseur Collection
                      </h5>
                      <h2 class="content_1">
                        $49.99/month
                      </h2>
                    </div>
                  </div>
                  <p class="typography__body-1 content_1">
                    The ultimate experience for true coffee connoisseurs.
                  </p>
                  <igc-list class="starter-plan-benefits">
                    <igc-list-item ?selected=${this.connoisseurPlanBenefitsSelectedItem != null && this.connoisseurPlanBenefitsSelectedItem === '0'} @click=${() => this.connoisseurPlanBenefitsSelectedItem = '0'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_7">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">3 bags of rare &amp; exclusive coffees per month</div>
                    </igc-list-item>
                    <igc-list-item ?selected=${this.connoisseurPlanBenefitsSelectedItem != null && this.connoisseurPlanBenefitsSelectedItem === '1'} @click=${() => this.connoisseurPlanBenefitsSelectedItem = '1'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_8">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">Personalized flavor profile</div>
                    </igc-list-item>
                    <igc-list-item ?selected=${this.connoisseurPlanBenefitsSelectedItem != null && this.connoisseurPlanBenefitsSelectedItem === '2'} @click=${() => this.connoisseurPlanBenefitsSelectedItem = '2'}>
                      <igc-avatar slot="start" shape="circle" class="starter-plan-benefit-1-icon starter-plan-benefit-1-icon_9">
                        <span class="material-icons">
                          check
                        </span>
                      </igc-avatar>
                      <div slot="title">VIP customer support</div>
                    </igc-list-item>
                  </igc-list>
                  <igc-button type="button" class="step-1-button">
                    Choose Plan
                  </igc-button>
                </div>
              </igc-card-content>
            </igc-card>
          </div>
        </div>
      </div>
    `;
  }
}
