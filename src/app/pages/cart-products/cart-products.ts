
import { Component, computed, inject, signal } from '@angular/core';
import { addIcons } from 'ionicons';
import {
  addOutline,
  removeOutline,
  homeOutline,
  trashOutline,
  arrowBackOutline,
  checkmarkCircleOutline,
  informationCircleOutline
} from 'ionicons/icons';
import { HandleRouting } from '../../shared/services/haldle-routing-service';


interface CartProduct {
  id: number;
  name: string;
  image: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
}

type PaymentMethod = 'COD' | 'ONLINE';

@Component({
  selector: 'app-cart-products',
  templateUrl: './cart-products.html',
  styleUrls: ['./cart-products.scss'],
  standalone: false
})
export class CartProductsPage {
  products = signal<CartProduct[]>([
    {
      id: 1,
      name: 'Premium Cotton T-Shirt',
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
      size: 'M',
      color: 'Black',
      price: 799,
      quantity: 1
    },

  ]);

  public handleRouting = inject(HandleRouting)

  tryAtHome = signal(false);

  selectedPayment = signal<PaymentMethod>('ONLINE');

  convenienceFee = 99;

  itemTotal = computed(() =>
    this.products().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  );

  totalQuantity = computed(() =>
    this.products().reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  grandTotal = computed(() =>
    this.tryAtHome() ? this.convenienceFee : this.itemTotal()
  );



  constructor() {
    addIcons({
      'add-outline': addOutline,
      'remove-outline': removeOutline,
      'home-outline': homeOutline,
      'trash-outline': trashOutline,
      'arrow-back-outline': arrowBackOutline,
      'checkmark-circle-outline': checkmarkCircleOutline,
      'information-circle-outline': informationCircleOutline
    });
  }


  // toggleTryAtHome(event: CustomEvent) {
  //   const checked = event.detail.checked;

  //   this.tryAtHome.set(checked);
  // }

  increaseQuantity(id: number) {
    this.products.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  decreaseQuantity(id: number) {
    this.products.update(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  }

  removeProduct(id: number) {
    this.products.update(items =>
      items.filter(item => item.id !== id)
    );
  }

  toggleTryAtHome(event: any) {

    const checked = event.detail.checked;

    this.tryAtHome.set(checked);
    const enabled = event.detail.checked;

    this.tryAtHome.set(enabled);

    if (enabled && this.selectedPayment() === 'COD') {
      this.selectedPayment.set('ONLINE');
    }
  }

  selectPayment(method: PaymentMethod) {
    if (this.tryAtHome() && method === 'COD') {
      return;
    }

    this.selectedPayment.set(method);
  }

  buyNow() {
    if (this.tryAtHome() || this.products().length === 0) {
      return;
    }

    const payload = {
      products: this.products(),
      paymentMethod: this.selectedPayment(),
      totalAmount: this.grandTotal()
    };

    console.log('Buy Now Payload:', payload);
  }

  bookHomeTrial() {
    if (!this.tryAtHome() || this.products().length === 0) {
      return;
    }

    const payload = {
      products: this.products(),
      service: 'TRY_AT_HOME',
      convenienceFee: this.convenienceFee,
      totalAmount: this.grandTotal()
    };

    console.log('Home Trial Payload:', payload);
  }
  goToBuyNow() {
    this.handleRouting.handleRouter("/pages/checkout");
  }

}
