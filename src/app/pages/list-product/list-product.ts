import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { HandleRouting } from '../../shared/services/haldle-routing-service';
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  rating: number;
  isWishlist: boolean;
}

@Component({
  selector: 'app-product-list',
  templateUrl: './list-product.html',
  styleUrls: ['./list-product.scss'],
  standalone: false
})
export class ProductListPage {
  private navCtrl = inject(NavController);
  selectedCategory = 'All';
  searchText = '';
  private handleRouting = inject(HandleRouting);
  categories = ['All', 'Women', 'Men', 'Kids', 'Gifts'];
  public router = inject(Router);
  products: Product[] = [
    {
      id: 1,
      name: 'Elegant Floral Dress',
      category: 'Women',
      price: 1299,
      originalPrice: 2499,
      discount: 48,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600',
      rating: 4.8,
      isWishlist: false
    },
    {
      id: 2,
      name: 'Classic Casual Shirt',
      category: 'Men',
      price: 899,
      originalPrice: 1599,
      discount: 44,
      image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600',
      rating: 4.5,
      isWishlist: false
    },
    {
      id: 3,
      name: 'Premium Summer Outfit',
      category: 'Women',
      price: 1599,
      originalPrice: 2999,
      discount: 47,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
      rating: 4.9,
      isWishlist: false
    },
    {
      id: 4,
      name: 'Kids Fashion Set',
      category: 'Kids',
      price: 699,
      originalPrice: 1199,
      discount: 42,
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
      rating: 4.6,
      isWishlist: false
    },
    {
      id: 5,
      name: 'Men Premium Jacket',
      category: 'Men',
      price: 1899,
      originalPrice: 3499,
      discount: 46,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
      rating: 4.7,
      isWishlist: false
    },
    {
      id: 6,
      name: 'Luxury Gift Box',
      category: 'Gifts',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600',
      rating: 4.8,
      isWishlist: false
    },
    {
      id: 7,
      name: 'Elegant Floral Dress',
      category: 'Women',
      price: 1299,
      originalPrice: 2499,
      discount: 48,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600',
      rating: 4.8,
      isWishlist: false
    },
    {
      id: 8,
      name: 'Classic Casual Shirt',
      category: 'Men',
      price: 899,
      originalPrice: 1599,
      discount: 44,
      image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600',
      rating: 4.5,
      isWishlist: false
    },
    {
      id: 9,
      name: 'Premium Summer Outfit',
      category: 'Women',
      price: 1599,
      originalPrice: 2999,
      discount: 47,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
      rating: 4.9,
      isWishlist: false
    },
    {
      id: 10,
      name: 'Kids Fashion Set',
      category: 'Kids',
      price: 699,
      originalPrice: 1199,
      discount: 42,
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
      rating: 4.6,
      isWishlist: false
    },
    {
      id: 11,
      name: 'Men Premium Jacket',
      category: 'Men',
      price: 1899,
      originalPrice: 3499,
      discount: 46,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
      rating: 4.7,
      isWishlist: false
    },
    {
      id: 12,
      name: 'Luxury Gift Box',
      category: 'Gifts',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600',
      rating: 4.8,
      isWishlist: false
    },
    {
      id: 13,
      name: 'Elegant Floral Dress',
      category: 'Women',
      price: 1299,
      originalPrice: 2499,
      discount: 48,
      image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600',
      rating: 4.8,
      isWishlist: false
    },
    {
      id: 14,
      name: 'Classic Casual Shirt',
      category: 'Men',
      price: 899,
      originalPrice: 1599,
      discount: 44,
      image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600',
      rating: 4.5,
      isWishlist: false
    },
    {
      id: 15,
      name: 'Premium Summer Outfit',
      category: 'Women',
      price: 1599,
      originalPrice: 2999,
      discount: 47,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',
      rating: 4.9,
      isWishlist: false
    },
    {
      id: 16,
      name: 'Kids Fashion Set',
      category: 'Kids',
      price: 699,
      originalPrice: 1199,
      discount: 42,
      image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600',
      rating: 4.6,
      isWishlist: false
    },
    {
      id: 17,
      name: 'Men Premium Jacket',
      category: 'Men',
      price: 1899,
      originalPrice: 3499,
      discount: 46,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600',
      rating: 4.7,
      isWishlist: false
    },
    {
      id: 18,
      name: 'Luxury Gift Box',
      category: 'Gifts',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600',
      rating: 4.8,
      isWishlist: false
    }
  ];

  get filteredProducts(): Product[] {
    return this.products.filter(product => {
      const categoryMatch =
        this.selectedCategory === 'All' ||
        product.category === this.selectedCategory;

      const searchMatch =
        product.name.toLowerCase().includes(this.searchText.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  onSearch(event: any) {
    this.searchText = event.detail.value || '';
  }

  toggleWishlist(product: Product) {
    product.isWishlist = !product.isWishlist;
  }

  navigateToCart() {
    this.navCtrl.navigateForward(['/pages/cart-products']);
  }

  goToDetails() {
    this.navCtrl.navigateForward(['/pages/product-details']);
  }
  goToCart() {
    this.handleRouting.handleRouter("/pages/cart");
  }
}
