import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonChip, IonContent, IonIcon, IonSpinner } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowForward } from 'ionicons/icons';
import { AppHeaderComponent } from '../../components/app-header.component';
import { ProductCardComponent } from '../../components/product-card.component';
import { Category, Product } from '../../models/product';
import { CategoriaPipe } from '../../pipes/categoria.pipe';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-home',
  imports: [
    IonContent,
    IonButton,
    IonChip,
    IonIcon,
    IonSpinner,
    RouterLink,
    AppHeaderComponent,
    ProductCardComponent,
    CategoriaPipe,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  private readonly api = inject(ProductService);

  protected readonly categories = signal<Category[]>([]);
  protected readonly featured = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal(false);

  constructor() {
    addIcons({ arrowForward });
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(false);

    // GET /products/categories
    this.api.getCategories().subscribe({
      next: (list) => this.categories.set(list.slice(0, 12)),
      error: () => this.categories.set([]),
    });

    // GET /products?sortBy=rating&order=desc&limit=6
    this.api.getProducts(6, 'rating', 'desc').subscribe({
      next: (res) => {
        this.featured.set(res.products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }
}
