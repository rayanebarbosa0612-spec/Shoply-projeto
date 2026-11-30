import { DecimalPipe, UpperCasePipe } from '@angular/common';
import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon, IonSpinner, ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cartOutline } from 'ionicons/icons';
import { Subscription } from 'rxjs';
import { AppHeaderComponent } from '../../components/app-header.component';
import { StockBadgeDirective } from '../../directives/stock-badge.directive';
import { Product } from '../../models/product';
import { BrlPipe } from '../../pipes/brl.pipe';
import { CategoriaPipe } from '../../pipes/categoria.pipe';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { StarsPipe } from '../../pipes/stars.pipe';
import { CartService } from '../../services/cart.service';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-detalhe',
  imports: [
    IonContent,
    IonButton,
    IonIcon,
    IonSpinner,
    RouterLink,
    AppHeaderComponent,
    StockBadgeDirective,
    BrlPipe,
    CategoriaPipe,
    DecimalPipe,
    DiscountPipe,
    StarsPipe,
    UpperCasePipe,
  ],
  templateUrl: './detalhe.page.html',
  styleUrl: './detalhe.page.scss',
})
export class DetalhePage {
  private readonly api = inject(ProductService);
  private readonly cart = inject(CartService);
  private readonly toast = inject(ToastController);
  private sub?: Subscription;

  /** Parâmetro de rota /produto/:id (vem via withComponentInputBinding). */
  readonly id = input.required<string>();

  protected readonly product = signal<Product | null>(null);
  protected readonly selected = signal(0);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);

  constructor() {
    addIcons({ cartOutline });

    effect(() => {
      const id = Number(this.id());
      untracked(() => this.load(id));
    });
  }

  protected async add(product: Product): Promise<void> {
    this.cart.add(product);
    const toast = await this.toast.create({
      message: 'Adicionado ao carrinho',
      duration: 1500,
      position: 'bottom',
      color: 'primary',
    });
    await toast.present();
  }

  private load(id: number): void {
    this.sub?.unsubscribe();
    this.loading.set(true);
    this.error.set(false);
    this.selected.set(0);

    if (!Number.isInteger(id) || id <= 0) {
      this.error.set(true);
      this.loading.set(false);
      return;
    }

    // GET /products/{id}
    this.sub = this.api.getProduct(id).subscribe({
      next: (p) => {
        this.product.set(p);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
