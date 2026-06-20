import {
  Component,
  inject,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ProductService
} from '../../../../shared/services/product.service';

import {
  Product
} from '../../../../models/product.model';

@Component({
  selector: 'app-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.css'
})
export class Dashboard
implements OnInit {

  private fb =
    inject(FormBuilder);

  private productService =
    inject(ProductService);

    private cdr =
  inject(ChangeDetectorRef);

  products: Product[] = [];

  loading = false;

  selectedFile:
  File | null = null;

  productForm =
    this.fb.group({

      name: [
        '',
        Validators.required
      ],

      description: [
        ''
      ],

      price: [
        '',
        Validators.required
      ],

      category: [
        '',
        Validators.required
      ]
    });

  // LOAD PRODUCTS WHEN PAGE OPENS

  ngOnInit(): void {

    this.getProducts();
  }

  // FETCH PRODUCTS FROM BACKEND

  getProducts(): void {

  this.productService
    .getProducts()
    .subscribe({

      next: (response: any) => {

        console.log(response);

        this.products =
          [...(response.products || response)];

        this.cdr.detectChanges();
      },

      error: (error) => {

        console.error(error);
      }
    });
}

  // IMAGE SELECTION

  onFileSelected(
    event: any
  ): void {

    this.selectedFile =
      event.target.files[0];
  }

  // CREATE PRODUCT

  onSubmit(): void {

    if (
      this.productForm.invalid
    ) {

      this.productForm
        .markAllAsTouched();

      return;
    }

    const formData =
      new FormData();

    formData.append(
      'name',
      this.productForm.value.name!
    );

    formData.append(
      'description',
      this.productForm.value.description!
    );

    formData.append(
      'price',
      this.productForm.value.price!
    );

    formData.append(
      'category',
      this.productForm.value.category!
    );

    if (this.selectedFile) {

      formData.append(
        'image',
        this.selectedFile
      );
    }

    this.loading = true;

    this.productService
      .createProduct(formData)

      .subscribe({

        next: (response) => {

          // INSTANT UI UPDATE

          this.products.unshift(
            response
          );

          this.productForm.reset();

          this.selectedFile = null;

          this.loading = false;
        },

        error: (error) => {

          console.error(error);

          this.loading = false;
        }
      });
  }

  // DELETE PRODUCT

  deleteProduct(
    id: string
  ): void {

    const confirmed =
      window.confirm(
        'Delete product?'
      );

    if (!confirmed) {

      return;
    }

    // OPTIMISTIC UI

    this.products =
      this.products.filter(

        product =>
          product._id !== id
      );

    this.productService
      .deleteProduct(id)

      .subscribe({

        error: (error) => {

          console.error(error);

          // REFETCH IF FAILED

          this.getProducts();
        }
      });
  }
}