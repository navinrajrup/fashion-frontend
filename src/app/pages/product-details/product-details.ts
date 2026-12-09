
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NavController } from '@ionic/angular';
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  images: string[];
  description: string;
  sizes: string[];
  totalReviews: number
  colors: { name: string; code: string }[];
  specifications: any[]
}

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.scss'],
  standalone: false
})
export class ProductDetailsComponent {

  private router = inject(Router);
  private navCtrl = inject(NavController);
  selectedImage = 0;
  selectedSize = 'M';
  selectedColor = '#d9a7a0';
  quantity = 1;
  pincode = '';
  showDescription = true;
  isWishlisted = false;

  product: Product = {
    id: 1,
    name: 'Elegant Floral Summer Dress',
    category: 'Women Fashion',
    price: 1299,
    originalPrice: 1999,
    discount: 35,
    rating: 4.8,
    reviews: 245,
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900'
    ],
    description:
      'Discover effortless elegance with this beautiful floral summer dress. Designed with premium fabric, comfortable fitting and a stylish look. Perfect for casual outings, parties and special occasions.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Rose Pink', code: '#d9a7a0' },
      { name: 'Black', code: '#222222' },
      { name: 'Lavender', code: '#a99bc9' },
      { name: 'Cream', code: '#e9d9bb' }
    ],
    totalReviews: 4,
    specifications: [
      { key: 'Brand', value: 'Creative Fashion' },
      { key: 'Fabric', value: 'Premium Rayon' },
      { key: 'Color', value: 'Rose Pink' },
      { key: 'Pattern', value: 'Floral Printed' },
      { key: 'Fit', value: 'Regular Fit' },
      { key: 'Neck', value: 'Round Neck' },
      { key: 'Sleeve', value: 'Short Sleeve' },
      { key: 'Length', value: 'Knee Length' },
      { key: 'Occasion', value: 'Casual / Party Wear' },
      { key: 'Wash Care', value: 'Machine Wash' },
      { key: 'Country of Origin', value: 'India' }
    ]
  };

  get totalPrice(): number {
    return this.product.price * this.quantity;
  }

  changeImage(index: number) {
    this.selectedImage = index;
  }

  selectSize(size: string) {
    this.selectedSize = size;
  }

  selectColor(color: string) {
    this.selectedColor = color;
  }

  increaseQuantity() {
    if (this.quantity < 10) {
      this.quantity++;
    }
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  toggleWishlist() {
    this.isWishlisted = !this.isWishlisted;
  }

  checkPincode() {
    if (!/^[1-9][0-9]{5}$/.test(this.pincode)) {
      console.log('Enter valid 6 digit pincode');
      return;
    }

    console.log('Checking delivery for:', this.pincode);
    // Connect delivery API here
  }

  addToCart() {
    const cartItem = {
      product: this.product,
      size: this.selectedSize,
      color: this.selectedColor,
      quantity: this.quantity
    };

    console.log('Added to cart:', cartItem);
    // Integrate CartService here
  }

  buyNow() {
    this.addToCart();
    // Navigate to checkout after CartService integration
  }

  tryAtHome() {
    console.log('Try at Home:', {
      productId: this.product.id,
      size: this.selectedSize,
      color: this.selectedColor,
      quantity: this.quantity
    });

    // Integrate Try At Home booking API here
  }

  goBack() {
    this.router.navigate(['/pages/list-product']);
  }




  increaseQty() {
    if (this.quantity < 10) {
      this.quantity++;
    }
  }

  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  navigateToCart() {
    this.navCtrl.navigateForward(['/pages/cart']);
  }

}
