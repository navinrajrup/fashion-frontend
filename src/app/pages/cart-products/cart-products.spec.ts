import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CartProducts } from './cart-products';

describe('CartProducts', () => {
  let component: CartProducts;
  let fixture: ComponentFixture<CartProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CartProducts]
    }).compileComponents();

    fixture = TestBed.createComponent(CartProducts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
