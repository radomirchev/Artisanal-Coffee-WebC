import { html, css, LitElement, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { defineComponents, IgcBadgeComponent, IgcButtonComponent, IgcCardComponent, IgcIconButtonComponent, IgcIconComponent, IgcListComponent, IgcListHeaderComponent, IgcListItemComponent, IgcRatingComponent, IgcSelectComponent, IgcSelectItemComponent } from 'igniteui-webcomponents';
import baseStyles from '/src/app/base-view-styles.css?inline';

defineComponents(IgcListComponent, IgcListHeaderComponent, IgcListItemComponent, IgcSelectComponent, IgcCardComponent, IgcRatingComponent, IgcBadgeComponent, IgcIconButtonComponent, IgcIconComponent, IgcButtonComponent);

@customElement('app-inventory-page')
export default class InventoryPage extends LitElement {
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
    .inventory-section {
      justify-content: center;
      align-items: stretch;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      padding: 48px 32px;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .column-layout {
      display: flex;
      flex-direction: column;
    }
    .inventory-wrapper {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 32px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      max-width: 1400px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .inventory-header {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .inventory-content {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .product-filters {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 240px;
      min-height: 50px;
    }
    .product-list-right-content {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .product-list-sort {
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      flex-shrink: 0;
    }
    .product-cards {
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 24px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-grow: 1;
      flex-shrink: 0;
    }
    .colombian-supremo {
      --header-text-color: var(--ig-card-header-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --subtitle-text-color: var(--ig-card-subtitle-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --content-text-color: var(--ig-card-content-text-color, lch(from hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1) calc(l + (50 - l) * 0.1 + sign(50 - l) * 7) c h));
      --actions-text-color: var(--ig-card-actions-text-color, hsla(from color(from var(--background) var(--y-contrast)) h 0 l/1));
      --background: var(--ig-surface-200);
      height: max-content;
      min-width: 160px;
      flex-grow: 1;
      flex-basis: 0;
    }
    .colombian-supremo-content {
      justify-content: flex-start;
      align-items: stretch;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
    }
    .colombian-supremo-rating {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 4px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .colombian-supremo-stock {
      justify-content: flex-start;
      align-items: center;
      align-content: flex-start;
      gap: 8px;
      position: relative;
      min-width: 50px;
      min-height: 50px;
      flex-shrink: 0;
    }
    .content {
      height: max-content;
      min-width: min-content;
    }
    .see-more-categories {
      color: var(--ig-info-500);
      height: max-content;
      min-width: min-content;
    }
    .image {
      height: 100%;
      min-height: 100%;
      max-height: 100%;
    }
    .media-content {
      height: 200px;
      min-height: 200px;
      max-height: 200px;
    }
    .body-content {
      min-width: 50px;
      min-height: 50px;
    }
    .actions-content {
      min-width: 50px;
      min-height: 40px;
    }
    .category-list {
      height: max-content;
    }
    .sort-by-select {
      height: max-content;
      min-width: min-content;
      flex-shrink: 0;
    }
    .colombian-supremo-stars {
      --ig-size: var(--ig-size-small);
      width: max-content;
      height: max-content;
    }
    .colombian-supremo-edit {
      --ig-size: var(--ig-size-small);
    }
    .colombian-supremo-add {
      --ig-size: var(--ig-size-medium);
      height: max-content;
    }
    .colombian-supremo-stock-badge {
      width: max-content;
      height: max-content;
    }
  `;

  @state()
  private stockLevelListSelectedItem?: string;

  @state()
  private categoryListSelectedItem?: string;

  @state()
  private value: string = '1';

  @state()
  private value1: number = 4;

  @state()
  private value2: number = 5;

  @state()
  private value3: number = 4;

  @state()
  private value4: number = 4;

  @state()
  private value5: number = 4;

  @state()
  private value6: number = 5;

  render() {
    return html`
      <link href='https://fonts.googleapis.com/icon?family=Material+Icons' rel='stylesheet'>
      <style>${unsafeCSS(baseStyles)}</style>
      <div class="row-layout inventory-section">
        <div class="column-layout inventory-wrapper">
          <div class="column-layout inventory-header">
            <h3 class="content">
              Coffee Inventory
            </h3>
            <p class="typography__body-1 content">
              Track the stock levels of your favorite artisanal coffees.
            </p>
          </div>
          <div class="row-layout inventory-content">
            <div class="column-layout product-filters">
              <div class="column-layout inventory-header">
                <igc-list class="category-list">
                  <igc-list-header>Category</igc-list-header>
                  <igc-list-item ?selected=${this.categoryListSelectedItem != null && this.categoryListSelectedItem === '1'} @click=${() => this.categoryListSelectedItem = '1'}>
                    <div slot="title">Single Origin</div>
                  </igc-list-item>
                  <igc-list-item ?selected=${this.categoryListSelectedItem != null && this.categoryListSelectedItem === '2'} @click=${() => this.categoryListSelectedItem = '2'}>
                    <div slot="title">Blends</div>
                  </igc-list-item>
                  <igc-list-item ?selected=${this.categoryListSelectedItem != null && this.categoryListSelectedItem === '3'} @click=${() => this.categoryListSelectedItem = '3'}>
                    <div slot="title">Decaf</div>
                  </igc-list-item>
                </igc-list>
                <a class="typography__body-2 see-more-categories">
                  See more
                </a>
              </div>
              <igc-list class="category-list">
                <igc-list-header>Stock Level</igc-list-header>
                <igc-list-item ?selected=${this.stockLevelListSelectedItem != null && this.stockLevelListSelectedItem === '1'} @click=${() => this.stockLevelListSelectedItem = '1'}>
                  <div slot="title">High Stock</div>
                </igc-list-item>
                <igc-list-item ?selected=${this.stockLevelListSelectedItem != null && this.stockLevelListSelectedItem === '2'} @click=${() => this.stockLevelListSelectedItem = '2'}>
                  <div slot="title">Medium Stock</div>
                </igc-list-item>
                <igc-list-item ?selected=${this.stockLevelListSelectedItem != null && this.stockLevelListSelectedItem === '3'} @click=${() => this.stockLevelListSelectedItem = '3'}>
                  <div slot="title">Low Stock</div>
                </igc-list-item>
              </igc-list>
            </div>
            <div class="column-layout product-list-right-content">
              <div class="row-layout product-list-sort">
                <p class="typography__body-1 content">
                  Showing 1-5 of 5 results
                </p>
                <igc-select ?outlined=${false} label="Sort by" .value=${this.value} @igcChange=${(e: CustomEvent<IgcSelectItemComponent>) => this.value = e.detail.value ?? ''} class="sort-by-select">
                  <igc-select-item value="1">
                    Featured
                  </igc-select-item>
                  <igc-select-item value="2">
                    Recently added
                  </igc-select-item>
                  <igc-select-item value="3">
                    Price low to high
                  </igc-select-item>
                  <igc-select-item value="4">
                    Price high to low
                  </igc-select-item>
                </igc-select>
              </div>
              <div class="row-layout product-cards">
                <igc-card class="colombian-supremo">
                  <igc-card-media class="media-content">
                    <img src="/src/assets/Auto%20generated%20image%20for%2081c9fd1d-eeec-4dbd-9bbe-93615b4521f2-22ae6cf1-6b64-4749-a440-423d420e7c97.png" alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      Colombian Supremo
                    </h3>
                    <h5 slot="subtitle">
                      Smooth &amp; Balanced
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <div class="column-layout colombian-supremo-content">
                      <div class="row-layout colombian-supremo-rating">
                        <igc-rating .value=${this.value1} @igcChange=${(e: CustomEvent<number>) => this.value1 = e.detail} class="colombian-supremo-stars"></igc-rating>
                        <p class="typography__body-2 content">
                          (150)
                        </p>
                      </div>
                      <h6 class="content">
                        $14.99
                      </h6>
                      <div class="row-layout colombian-supremo-stock">
                        <igc-badge variant="success" class="colombian-supremo-stock-badge">
                          In Stock
                        </igc-badge>
                        <igc-icon-button variant="flat" class="colombian-supremo-edit">
                          <span class="material-icons">
                            edit
                          </span>
                        </igc-icon-button>
                      </div>
                    </div>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button type="button" slot="start" class="colombian-supremo-add">
                      <span class="material-icons">
                        add_shopping_cart
                      </span>
                      <span>Add to cart</span>
                    </igc-button>
                  </igc-card-actions>
                </igc-card>
                <igc-card class="colombian-supremo">
                  <igc-card-media class="media-content">
                    <img src="/src/assets/Auto%20generated%20image%20for%2075baf07f-a995-475f-9e96-17d675f77884-eaf424a8-7f77-498f-a59c-0be1ee983c36.png" alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      Ethiopian Yirgacheffe
                    </h3>
                    <h5 slot="subtitle">
                      Fruity &amp; Floral
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <div class="column-layout colombian-supremo-content">
                      <div class="row-layout colombian-supremo-rating">
                        <igc-rating .value=${this.value2} @igcChange=${(e: CustomEvent<number>) => this.value2 = e.detail} class="colombian-supremo-stars"></igc-rating>
                        <p class="typography__body-2 content">
                          (200)
                        </p>
                      </div>
                      <h6 class="content">
                        $16.50
                      </h6>
                      <div class="row-layout colombian-supremo-stock">
                        <igc-badge variant="Warn" class="colombian-supremo-stock-badge">
                          Low Stock
                        </igc-badge>
                        <igc-icon-button variant="flat" class="colombian-supremo-edit">
                          <span class="material-icons">
                            edit
                          </span>
                        </igc-icon-button>
                      </div>
                    </div>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button type="button" slot="start" class="colombian-supremo-add">
                      <span class="material-icons">
                        add_shopping_cart
                      </span>
                      <span>Add to cart</span>
                    </igc-button>
                  </igc-card-actions>
                </igc-card>
                <igc-card class="colombian-supremo">
                  <igc-card-media class="media-content">
                    <img src="/src/assets/Auto%20generated%20image%20for%2057fdd465-7c81-412e-a772-b5da8e0abfd1-52789c2a-69cb-4032-9fee-396346452541.png" alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      Brazilian Santos
                    </h3>
                    <h5 slot="subtitle">
                      Nutty &amp; Chocolatey
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <div class="column-layout colombian-supremo-content">
                      <div class="row-layout colombian-supremo-rating">
                        <igc-rating .value=${this.value3} @igcChange=${(e: CustomEvent<number>) => this.value3 = e.detail} class="colombian-supremo-stars"></igc-rating>
                        <p class="typography__body-2 content">
                          (180)
                        </p>
                      </div>
                      <h6 class="content">
                        $12.75
                      </h6>
                      <div class="row-layout colombian-supremo-stock">
                        <igc-badge variant="success" class="colombian-supremo-stock-badge">
                          In Stock
                        </igc-badge>
                        <igc-icon-button variant="flat" class="colombian-supremo-edit">
                          <span class="material-icons">
                            edit
                          </span>
                        </igc-icon-button>
                      </div>
                    </div>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button type="button" slot="start" class="colombian-supremo-add">
                      <span class="material-icons">
                        add_shopping_cart
                      </span>
                      <span>Add to cart</span>
                    </igc-button>
                  </igc-card-actions>
                </igc-card>
                <igc-card class="colombian-supremo">
                  <igc-card-media class="media-content">
                    <img src="/src/assets/Auto%20generated%20image%20for%207485d9d3-3caa-4e2a-8f43-5537e2069b01-265ad33c-e657-4804-bf85-6bcaeb375f63.png" alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      Sumatran Mandheling
                    </h3>
                    <h5 slot="subtitle">
                      Earthy &amp; Bold
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <div class="column-layout colombian-supremo-content">
                      <div class="row-layout colombian-supremo-rating">
                        <igc-rating .value=${this.value4} @igcChange=${(e: CustomEvent<number>) => this.value4 = e.detail} class="colombian-supremo-stars"></igc-rating>
                        <p class="typography__body-2 content">
                          (100)
                        </p>
                      </div>
                      <h6 class="content">
                        $15.50
                      </h6>
                      <div class="row-layout colombian-supremo-stock">
                        <igc-badge variant="success" class="colombian-supremo-stock-badge">
                          In Stock
                        </igc-badge>
                        <igc-icon-button variant="flat" class="colombian-supremo-edit">
                          <span class="material-icons">
                            edit
                          </span>
                        </igc-icon-button>
                      </div>
                    </div>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button type="button" slot="start" class="colombian-supremo-add">
                      <span class="material-icons">
                        add_shopping_cart
                      </span>
                      <span>Add to cart</span>
                    </igc-button>
                  </igc-card-actions>
                </igc-card>
                <igc-card class="colombian-supremo">
                  <igc-card-media class="media-content">
                    <img src="/src/assets/Auto%20generated%20image%20for%20d0c9e75d-a576-4a9f-b745-88e6754de65f-6abd3d77-9d2e-4009-8385-6a994e1ae490.png" alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      Guatemalan Antigua
                    </h3>
                    <h5 slot="subtitle">
                      Spicy &amp; Smoky
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <div class="column-layout colombian-supremo-content">
                      <div class="row-layout colombian-supremo-rating">
                        <igc-rating .value=${this.value5} @igcChange=${(e: CustomEvent<number>) => this.value5 = e.detail} class="colombian-supremo-stars"></igc-rating>
                        <p class="typography__body-2 content">
                          (130)
                        </p>
                      </div>
                      <h6 class="content">
                        $13.99
                      </h6>
                      <div class="row-layout colombian-supremo-stock">
                        <igc-badge variant="success" class="colombian-supremo-stock-badge">
                          In Stock
                        </igc-badge>
                        <igc-icon-button variant="flat" class="colombian-supremo-edit">
                          <span class="material-icons">
                            edit
                          </span>
                        </igc-icon-button>
                      </div>
                    </div>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button type="button" slot="start" class="colombian-supremo-add">
                      <span class="material-icons">
                        add_shopping_cart
                      </span>
                      <span>Add to cart</span>
                    </igc-button>
                  </igc-card-actions>
                </igc-card>
                <igc-card class="colombian-supremo">
                  <igc-card-media class="media-content">
                    <img src="/src/assets/Auto%20generated%20image%20for%20137f0fcb-0cff-4d10-9f82-3c9b0fc5e760-922a71e3-cf20-42a6-b5e7-f5fa1c293ba6.png" alt="" class="image" />
                  </igc-card-media>
                  <igc-card-header>
                    <h3 slot="title">
                      Kenyan AA
                    </h3>
                    <h5 slot="subtitle">
                      Bright &amp; Berry
                    </h5>
                  </igc-card-header>
                  <igc-card-content class="body-content">
                    <div class="column-layout colombian-supremo-content">
                      <div class="row-layout colombian-supremo-rating">
                        <igc-rating .value=${this.value6} @igcChange=${(e: CustomEvent<number>) => this.value6 = e.detail} class="colombian-supremo-stars"></igc-rating>
                        <p class="typography__body-2 content">
                          (190)
                        </p>
                      </div>
                      <h6 class="content">
                        $17.25
                      </h6>
                      <div class="row-layout colombian-supremo-stock">
                        <igc-badge variant="success" class="colombian-supremo-stock-badge">
                          In Stock
                        </igc-badge>
                        <igc-icon-button variant="flat" class="colombian-supremo-edit">
                          <span class="material-icons">
                            edit
                          </span>
                        </igc-icon-button>
                      </div>
                    </div>
                  </igc-card-content>
                  <igc-card-actions class="actions-content">
                    <igc-button type="button" slot="start" class="colombian-supremo-add">
                      <span class="material-icons">
                        add_shopping_cart
                      </span>
                      <span>Add to cart</span>
                    </igc-button>
                  </igc-card-actions>
                </igc-card>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }
}
