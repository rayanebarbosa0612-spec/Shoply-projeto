import { Component, effect, inject, input, signal, untracked } from '@angular/core';
import { Router } from '@angular/router';
import { IonButton, IonChip, IonContent, IonSearchbar, IonSpinner } from '@ionic/angular';
import { Subscription } from 'rxjs';
import { AppHeaderComponent } from '../../components/app-header.component';
import { ProductCardComponent } from '../../components/product-card.component';
import { Category, Product } from '../../models/product';
import { CategoriaPipe } from '../../pipes/categoria.pipe';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-produtos',
  imports: [
    IonContent,
    IonSearchbar,
    IonChip,
    IonButton,
    IonSpinner,
    AppHeaderComponent,
    ProductCardComponent,
    CategoriaPipe,
  ],
  templateUrl: './produtos.page.html',
  styleUrl: './produtos.page.scss',
})
export class ProdutosPage {
  private readonly api = inject(ProductService);
  private readonly router = inject(Router);
  private sub?: Subscription;

  /** Vem da query string (?categoria=slug) graças ao withComponentInputBinding. */
  readonly categoria = input<string>();

  protected readonly categories = signal<Category[]>([]);
  protected readonly products = signal<Product[]>([]);
  protected readonly query = signal('');
  protected readonly loading = signal(true);
  protected readonly error = signal(false);

  constructor() {
    // GET /products/categories
    this.api.getCategories().subscribe({
      next: (list) => this.categories.set(list),
      error: () => this.categories.set([]),
    });

    // Recarrega a lista sempre que a categoria da URL mudar.
    effect(() => {
      this.categoria();
      untracked(() => this.load());
    });
  }

  protected onSearch(ev: CustomEvent): void {
    this.query.set((ev.detail.value ?? '').toString());
    this.load();
  }

  protected selectCategory(slug: string | null): void {
    this.query.set('');
    this.router.navigate([], { queryParams: { categoria: slug }, queryParamsHandling: 'merge' });
  }

  protected load(): void {
    this.sub?.unsubscribe();
    this.loading.set(true);
    this.error.set(false);

    const text = this.query().trim();
    const slug = this.categoria();

    // Escolhe qual GET usar: busca, categoria ou lista geral.
    const request = text ? this.api.search(text) : slug ? this.api.getByCategory(slug) : this.api.getProducts(30);

    this.sub = request.subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
