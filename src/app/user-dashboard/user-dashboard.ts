import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { IgcPieChartModule } from '@infragistics/igniteui-webcomponents-charts';
import { ModuleManager } from '@infragistics/igniteui-webcomponents-core';
import { defineComponents, IgcAvatarComponent, IgcCalendarComponent, IgcCardComponent, IgcIconComponent, IgcListComponent, IgcListItemComponent } from 'igniteui-webcomponents';
import baseStyles from '/src/app/base-view-styles.css?inline';
import { CoffeeFlavorProfilesType } from '../models/CoffeeFlavorPreferences/coffee-flavor-profiles-type';
import { coffeeFlavorPreferencesService } from '../services/coffee-flavor-preferences-service';

defineComponents(IgcCardComponent, IgcAvatarComponent, IgcIconComponent, IgcCalendarComponent, IgcListComponent, IgcListItemComponent);

ModuleManager.register(IgcPieChartModule);

@customElement('app-user-dashboard')
export default class UserDashboard extends LitElement {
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
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .dashboard-content {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      overflow: auto;
      position: relative;
      padding: 24px;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .dashboard-header {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: unset;
      max-height: unset;
      flex-shrink: 0;
    }
    .row-layout {
      display: flex;
    }
    .dashboard-metrics {
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 16px;
      position: relative;
      min-width: 50px;
      flex-shrink: 0;
    }
    .next-shipment-card {
      --header-text-color: var(--ig-card-header-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --subtitle-text-color: var(--ig-card-subtitle-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --content-text-color: var(--ig-card-content-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --actions-text-color: var(--ig-card-actions-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --background: var(--ig-card-background, var(--surface-500));
      height: max-content;
      min-width: 260px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .next-shipment-content {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 0;
      position: relative;
      min-width: unset;
      max-height: unset;
    }
    .next-shipment-details {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: unset;
      max-height: unset;
      flex-shrink: 0;
    }
    .dashboard-statistics {
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: stretch;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .recent-orders-section {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 360px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .content {
      height: max-content;
      min-width: min-content;
    }
    .next-shipment-icon::part(base) {
      color: var(--ig-info-500-contrast);
      background-color: var(--ig-info-500);
    }
    .icon {
      color: var(--ig-info-500-contrast);
    }
    .shipment-status {
      color: var(--ig-success-500);
      height: max-content;
      min-width: min-content;
    }
    .icon_1 {
      color: var(--ig-warn-500-contrast);
    }
    .delivery-calendar {
      width: max-content;
      height: max-content;
      min-width: max-content;
    }
    .icon_2 {
      color: var(--ig-error-500-contrast);
    }
    .order-1-avatar {
      --ig-size: var(--ig-size-small);
    }
    .icon_3 {
      color: var(--ig-primary-100-contrast);
    }
    .next-shipment-icon_1::part(base) {
      color: var(--ig-warn-500-contrast);
      background-color: var(--ig-warn-500);
    }
    .next-shipment-icon_2::part(base) {
      color: var(--ig-error-500-contrast);
      background-color: var(--ig-error-500);
    }
    .order-1-avatar_1::part(base) {
      color: var(--ig-primary-100-contrast);
      background-color: var(--ig-primary-100);
    }
    .order-1-avatar_2::part(base) {
      color: var(--ig-primary-100-contrast);
      background-color: var(--ig-primary-100);
    }
    .order-1-avatar_3::part(base) {
      color: var(--ig-primary-100-contrast);
      background-color: var(--ig-primary-100);
    }
    .order-1-avatar_4::part(base) {
      color: var(--ig-primary-100-contrast);
      background-color: var(--ig-primary-100);
    }
    .body-content {
      min-width: 50px;
      min-height: 50px;
    }
    .flavor-profile-chart {
      min-width: 250px;
      min-height: 250px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .recent-orders-list {
      height: max-content;
    }
  `;

  constructor() {
    super();
    this.coffeeFlavorPreferencesCoffeeFlavorProfiles = coffeeFlavorPreferencesService.getCoffeeFlavorProfiles();
  }

  @state()
  private recentOrdersListSelectedItem?: string;

  @state()
  private subscriptionInfoListSelectedItem?: string;

  @state()
  private coffeeFlavorPreferencesCoffeeFlavorProfiles: CoffeeFlavorProfilesType[] = [];

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="column-layout dashboard-content">
        <div class="column-layout dashboard-header">
          <h4 class="content">
            My Coffee Dashboard
          </h4>
          <p class="typography__body-1 content">
            Manage your subscription, view shipments, and explore your flavor profile.
          </p>
        </div>
        <div class="row-layout dashboard-metrics">
          <igc-card class="next-shipment-card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar shape="circle" class="next-shipment-icon">
                  <span class="material-icons icon">
                    local_shipping
                  </span>
                </igc-avatar>
              </div>
              <h3 slot="title">
                Next Shipment
              </h3>
              <h5 slot="subtitle">
            </h5>
            </igc-card-header>
            <igc-card-content class="body-content">
              <div class="column-layout next-shipment-content">
                <h3 class="content">
                  Oct 26, 2024
                </h3>
                <div class="row-layout next-shipment-details">
                  <p class="typography__subtitle-2 shipment-status">
                    On Schedule
                  </p>
                  <p class="typography__body-2 content">
                    Your next delivery is almost here!
                  </p>
                </div>
              </div>
            </igc-card-content>
          </igc-card>
          <igc-card class="next-shipment-card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar shape="circle" class="next-shipment-icon_1">
                  <span class="material-icons icon_1">
                    event
                  </span>
                </igc-avatar>
              </div>
              <h3 slot="title">
                Delivery Calendar
              </h3>
              <h5 slot="subtitle">
            </h5>
            </igc-card-header>
            <igc-card-content class="body-content">
              <div class="column-layout next-shipment-content">
                <igc-calendar value=${new Date('10/26/2024 00:00:00')} ?hide-header=${true} header-orientation="horizontal" class="delivery-calendar"></igc-calendar>
              </div>
            </igc-card-content>
          </igc-card>
          <igc-card class="next-shipment-card">
            <igc-card-header>
              <div slot="thumbnail">
                <igc-avatar shape="circle" class="next-shipment-icon_2">
                  <span class="material-icons icon_2">
                    water_drop
                  </span>
                </igc-avatar>
              </div>
              <h3 slot="title">
                Coffee Flavor Profile
              </h3>
              <h5 slot="subtitle">
            </h5>
            </igc-card-header>
            <igc-card-content class="body-content">
              <div class="column-layout next-shipment-content">
                <igc-pie-chart .dataSource=${this.coffeeFlavorPreferencesCoffeeFlavorProfiles} label-member-path value-member-path class="flavor-profile-chart"></igc-pie-chart>
              </div>
            </igc-card-content>
          </igc-card>
        </div>
        <div class="row-layout dashboard-statistics">
          <div class="column-layout recent-orders-section">
            <div class="column-layout dashboard-header">
              <h5 class="content">
                Recent Orders
              </h5>
              <p class="typography__body-2 content">
                Your latest coffee deliveries
              </p>
            </div>
            <igc-list class="recent-orders-list">
              <igc-list-item ?selected=${this.recentOrdersListSelectedItem != null && this.recentOrdersListSelectedItem === '0'} @click=${() => this.recentOrdersListSelectedItem = '0'}>
                <igc-avatar slot="start" shape="circle" class="order-1-avatar order-1-avatar_1">
                  <span class="material-icons icon_3">
                    coffee
                  </span>
                </igc-avatar>
                <div slot="title">Ethiopian Yirgacheffe</div>
                <div slot="subtitle">Delivered Oct 10, 2024</div>
              </igc-list-item>
              <igc-list-item ?selected=${this.recentOrdersListSelectedItem != null && this.recentOrdersListSelectedItem === '1'} @click=${() => this.recentOrdersListSelectedItem = '1'}>
                <igc-avatar slot="start" shape="circle" class="order-1-avatar order-1-avatar_2">
                  <span class="material-icons icon_3">
                    coffee
                  </span>
                </igc-avatar>
                <div slot="title">Brazilian Santos</div>
                <div slot="subtitle">Delivered Sep 10, 2024</div>
              </igc-list-item>
            </igc-list>
          </div>
          <div class="column-layout recent-orders-section">
            <div class="column-layout dashboard-header">
              <h5 class="content">
                Subscription Details
              </h5>
              <p class="typography__body-2 content">
                Your current plan and next billing date
              </p>
            </div>
            <igc-list class="recent-orders-list">
              <igc-list-item ?selected=${this.subscriptionInfoListSelectedItem != null && this.subscriptionInfoListSelectedItem === '0'} @click=${() => this.subscriptionInfoListSelectedItem = '0'}>
                <igc-avatar slot="start" shape="circle" class="order-1-avatar order-1-avatar_3">
                  <span class="material-icons icon_3">
                    military_tech
                  </span>
                </igc-avatar>
                <div slot="title">Current Plan</div>
                <div slot="subtitle">Enthusiast Brew</div>
              </igc-list-item>
              <igc-list-item ?selected=${this.subscriptionInfoListSelectedItem != null && this.subscriptionInfoListSelectedItem === '1'} @click=${() => this.subscriptionInfoListSelectedItem = '1'}>
                <igc-avatar slot="start" shape="circle" class="order-1-avatar order-1-avatar_4">
                  <span class="material-icons icon_3">
                    payment
                  </span>
                </igc-avatar>
                <div slot="title">Next Billing Date</div>
                <div slot="subtitle">Oct 26, 2024</div>
              </igc-list-item>
            </igc-list>
          </div>
        </div>
      </div>
    `;
  }
}
