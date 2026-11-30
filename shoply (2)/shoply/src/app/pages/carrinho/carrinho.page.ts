import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonButton, IonContent, IonIcon, ToastController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add, remove, trashOutline } from 'ionicons/icons';
import { AppHeaderComponent } from '../../components/app-header.component';
import { BrlPipe } from '../../pipes/brl.pipe';
import { DiscountPipe } from '../../pipes/discount.pipe';
import { TruncatePipe } from '../../pipes/truncate.pipe';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-carrinho',
  imports: [IonContent, IonButton, IonIcon, RouterLink, AppHeaderComponent, BrlPipe, DiscountPipe, TruncatePipe],
  templateUrl: './carrinho.page.html',
  styleUrl: './carrinho.page.scss',
})
export class CarrinhoPage {
  protected readonly cart = inject(CartService);
  private readonly toast = inject(ToastController);

  constructor() {
    addIcons({ add, remove, trashOutline });
  }

  protected async checkout(): Promise<void> {
    this.cart.clear();
    const toast = await this.toast.create({
      message: 'Compra simulada com sucesso!',
      duration: 2000,
      position: 'bottom',
      color: 'primary',
    });
    await toast.present();
  }
}
