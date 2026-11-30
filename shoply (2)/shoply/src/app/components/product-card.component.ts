import { UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HoverLiftDirective } from '../directives/hover-lift.directive';
import { StockBadgeDirective } from '../directives/stock-badge.directive';
import { Product } from '../models/product';
import { BrlPipe } from '../pipes/brl.pipe';
import { CategoriaPipe } from '../pipes/categoria.pipe';
import { DiscountPipe } from '../pipes/discount.pipe';
import { StarsPipe } from '../pipes/stars.pipe';
import { TruncatePipe } from '../pipes/truncate.pipe';

@Component({
  selector: 'app-product-card',
  imports: [
    RouterLink,
    UpperCasePipe,
    HoverLiftDirective,
    StockBadgeDirective,
    BrlPipe,
    CategoriaPipe,
    DiscountPipe,
    StarsPipe,
    TruncatePipe,
  ],
  template: `
    <article class="card product" appHoverLift [routerLink]="['/produto', product().id]">
      <img [src]="product().thumbnail" [alt]="product().title" loading="lazy" />
      <div class="info">
        <span class="category">{{ product().category | categoria | uppercase }}</span>
        <h3>{{ product().title | truncate: 34 }}</h3>
        <div class="stars" [attr.aria-label]="'Nota ' + product().rating">{{ product().rating | stars }}</div>
        <div class="price">
          <strong>{{ product().price | discount: product().discountPercentage | brl }}</strong>
          @if (product().discountPercentage >= 1) {
            <s class="muted">{{ product().price | brl }}</s>
          }
        </div>
        <small [appStockBadge]="product().stock">
          {{ product().stock > 0 ? product().stock + ' em estoque' : 'Esgotado' }}
        </small>
      </div>
    </article>
  `,
  styles: `
    .product {
      overflow: hidden;
      height: 100%;
    }
    img {
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      background: var(--shoply-surface-2);
      display: block;
    }
    .info {
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .category {
      color: var(--shoply-accent);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
    }
    h3 {
      margin: 0;
      font-size: 14px;
      font-weight: 600;
    }
    .stars {
      color: var(--shoply-star);
      font-size: 13px;
      letter-spacing: 1px;
    }
    .price {
      display: flex;
      align-items: baseline;
      gap: 8px;
    }
    .price strong {
      font-size: 16px;
    }
    .price s {
      font-size: 12px;
    }
    small {
      font-size: 12px;
    }
  `,
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
