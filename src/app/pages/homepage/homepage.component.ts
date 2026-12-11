
import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { HandleRouting } from '../../shared/services/haldle-routing-service';
interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
}

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.scss'],
  standalone: false
})
export class HomePage implements OnInit {
  private handleRouting = inject(HandleRouting);
  private navCtrl = inject(NavController);
  constructor() {

  }

  // All static products
  private products: Product[] = [
    {
      id: 1,
      title: 'Premium Gift Box',
      category: 'Gifts',
      price: 799,
      originalPrice: 1299,
      discount: 38,
      image: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&q=85'
    },
    {
      id: 2,
      title: 'Cute Teddy Bear Gift',
      category: 'Gifts',
      price: 599,
      originalPrice: 999,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=600&q=85'
    },
    {
      id: 3,
      title: 'Wireless Bluetooth Earbuds',
      category: 'Mobile Accessories',
      price: 1299,
      originalPrice: 1999,
      discount: 35,
      image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=85'
    },
    {
      id: 4,
      title: 'Premium Smartphone',
      category: 'Mobile Accessories',
      price: 899,
      originalPrice: 1499,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&q=85'
    },
    {
      id: 5,
      title: 'Stylish Red Sneakers',
      category: 'Shoes',
      price: 1499,
      originalPrice: 2499,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=85'
    },
    {
      id: 6,
      title: 'Casual White Sneakers',
      category: 'Shoes',
      price: 1199,
      originalPrice: 1999,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=85'
    },
    {
      id: 7,
      title: 'Elegant Women Dress',
      category: "Women's Dresses",
      price: 1599,
      originalPrice: 2999,
      discount: 47,
      image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=85'
    },
    {
      id: 8,
      title: 'Beautiful Party Wear',
      category: "Women's Dresses",
      price: 1899,
      originalPrice: 3499,
      discount: 46,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=85'
    },
    {
      id: 9,
      title: 'Special Birthday Gift',
      category: 'Gifts',
      price: 499,
      originalPrice: 899,
      discount: 44,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=85'
    },
    {
      id: 10,
      title: 'Premium Headphones',
      category: 'Mobile Accessories',
      price: 999,
      originalPrice: 1599,
      discount: 38,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=85'
    },
    {
      id: 11,
      title: 'Trendy Women Outfit',
      category: "Women's Dresses",
      price: 1399,
      originalPrice: 2499,
      discount: 44,
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=85'
    },
    {
      id: 12,
      title: 'Fashion Sneakers',
      category: 'Shoes',
      price: 1799,
      originalPrice: 2999,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&q=85'
    }
  ];

  // Product rows: 2 products per row
  Product: any[] = [];

  loading = false;

  page = 0;
  pageSize = 6;
  rows: any = []

  // Total rows, not total individual products
  get totalProducts(): number {
    return Math.ceil(this.products.length / 2);
  }

  // HTML template uses visibleRows
  get visibleRows(): Product[][] {
    return this.rows;
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  // Load products in batches
  async loadProducts(): Promise<void> {

    if (this.loading || this.rows.length >= this.totalProducts) {
      return;
    }

    this.loading = true;

    // Demo loading delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const start = this.page * this.pageSize;

    const newProducts = this.products.slice(
      start,
      start + this.pageSize
    );

    // Create rows with 2 products each
    for (let i = 0; i < newProducts.length; i += 2) {
      this.rows.push(newProducts.slice(i, i + 2));
    }

    this.page++;

    this.loading = false;
  }

  // Ionic Infinite Scroll
  async loadMore(event: any): Promise<void> {

    await this.loadProducts();

    // Stop infinite scroll when all products loaded
    if (this.rows.length >= this.totalProducts) {
      event.target.disabled = true;
    }

    await event.target.complete();
  }


  navigateToProduct() {
    this.handleRouting.handleRouter("/pages/product-details");
  }

  goToCart() {
    this.handleRouting.handleRouter("/pages/cart");
  }

}
