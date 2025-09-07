import { Component, OnInit } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";

import { Products } from "../../services/products";
import { ProductsI } from "../../interfaces/products-i";

@Component({
  selector: "app-about",
  imports: [],

  templateUrl: "./about.html",
  styleUrl: "./about.css",
})
export class About implements OnInit {
  productList: ProductsI[] = [];
  constructor(private readonly products: Products) {}
  ngOnInit(): void {
   this.getProductsData()
  }
  getProductsData(): void {
this.products.getProducts().subscribe({
  next:(res)=>{
    this.productList=res
    console.log(this.productList);
    console.log(res);
    
    
    
  },
  error(err) {
    console.log(err);
    
  },
})
  }
}
