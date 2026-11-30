import { Injectable, computed, effect, signal } from '@angular/core';
import { CartItem, Product } from '../models/product';
import { applyDiscount } from '../utils/price';

const STORAGE_KEY = 'shoply.cart';

/** Estado do carrinho, guardado em signals e persistido no localStorage. */
@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>(this.load());

  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().reduce((sum, i) => sum + i.qty, 0));
  readonly total = computed(() =>
    this._items().reduce((sum, i) => sum + applyDiscount(i.product.price, i.product.discountPercentage) * i.qty, 0),
  );

  constructor() {
    effect(() => {
      const items = this._items();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
      } catch {
        /* armazenamento indisponível: o carrinho continua só em memória */
      }
    });
  }

  add(product: Product, qty = 1): void {
    this._items.update((items) => {
      const found = items.find((i) => i.product.id === product.id);
      if (found) {
        return items.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...items, { product, qty }];
    });
  }

  setQty(productId: number, qty: number): void {
    if (qty <= 0) {
      this.remove(productId);
      return;
    }
    this._items.update((items) => items.map((i) => (i.product.id === productId ? { ...i, qty } : i)));
  }

  remove(productId: number): void {
    this._items.update((items) => items.filter((i) => i.product.id !== productId));
  }

  clear(): void {
    this._items.set([]);
  }

  private load(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }
}
