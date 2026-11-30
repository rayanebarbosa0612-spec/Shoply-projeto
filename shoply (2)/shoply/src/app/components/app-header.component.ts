import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonBackButton, IonBadge, IonButton, IonButtons, IonHeader, IonIcon, IonTitle, IonToolbar } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-header',
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton, IonButton, IonIcon, IonBadge, RouterLink],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        @if (showBack()) {
          <ion-buttons slot="start">
            <ion-back-button [defaultHref]="backHref()" text=""></ion-back-button>
          </ion-buttons>
        }
        <ion-title>{{ title() }}</ion-title>
        <ion-buttons slot="end">
          <ion-button routerLink="/carrinho" aria-label="Abrir carrinho">
            <ion-icon slot="icon-only" name="cart-outline"></ion-icon>
            @if (cart.count() > 0) {
              <ion-badge color="primary" class="badge">{{ cart.count() }}</ion-badge>
            }
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
  `,
  styles: `
    ion-title {
      font-weight: 800;
      letter-spacing: 0.02em;
    }
    ion-button {
      position: relative;
    }
    .badge {
      position: absolute;
      top: 2px;
      right: 0;
      min-width: 18px;
      font-size: 11px;
    }
  `,
})
export class AppHeaderComponent {
  protected readonly cart = inject(CartService);

  readonly title = input('Shoply');
  readonly showBack = input(false);
  readonly backHref = input('/home');

  constructor() {
    addIcons({ cartOutline });
  }
}
