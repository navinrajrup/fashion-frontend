
import { Component, computed, signal } from '@angular/core';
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
      image: 'assets/images/product-1.jpg',
      size: 'M',
      color: 'Black',
      price: 799,
      quantity: 1
    },
    {
      id: 2,
      name: 'Casual Denim Jeans',
      image: 'assets/images/product-2.jpg',
      size: '32',
      color: 'Blue',
      price: 1499,
      quantity: 1
    }
  ]);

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
    this.itemTotal() +
    (this.tryAtHome() ? this.convenienceFee : 0)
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
}
