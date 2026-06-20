import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import { ProductService }
from '../../../../shared/services/product.service';

import { CartService }
from '../../../../shared/services/cart.service';

import { Product }
from '../../../../models/product.model';

@Component({
  selector: 'app-products',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './products.html',

  styleUrl: './products.css'
})
export class Products
implements OnInit {

  private productService =
    inject(ProductService);

  private cartService =
    inject(CartService);

    private cdr =
  inject(ChangeDetectorRef);

  products: Product[] = [];

  filteredProducts:
  Product[] = [];

  searchTerm = '';

  selectedCategory = 'All';

  categories = [

    'All',

    'Lifestyle',

    'Sports',

    'Kids',

    'Electronics',

    'Fashion'
  ];

  ngOnInit(): void {

  console.log(
    'Products Component Loaded'
  );

  this.getProducts();
}

getProducts(): void {

  this.productService
    .getProducts()
    .subscribe({

      next: (response) => {

        console.log(
          'Products Loaded:',
          response
        );

        this.products = response;

        this.filteredProducts = response;

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error(
          'Product Load Error:',
          error
        );
      }
    });
}

  filterProducts(): void {

    this.filteredProducts =
      this.products.filter(
        product => {

          const matchesSearch =

            product.name
              .toLowerCase()

              .includes(

                this.searchTerm
                  .toLowerCase()
              );

          const matchesCategory =

            this.selectedCategory ===
            'All'

            ||

            product.category ===
            this.selectedCategory;

          return (
            matchesSearch &&
            matchesCategory
          );
        }
      );
  }

 addToCart(
  product: Product
): void {

  if (!product._id) {
    return;
  }

  this.cartService
    .addToCart(product._id)
    .subscribe({

      next: () => {

        alert(
          'Product added to cart'
        );
      },

      error: (error) => {

        console.error(error);

        alert(
          'Failed to add product'
        );
      }
    });
}
}