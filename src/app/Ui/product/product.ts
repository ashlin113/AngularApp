import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Apiservice } from '../../apiservice';

@Component({
  selector: 'app-product',
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  products:any[ ]=[ ];
  constructor(private apiservice:Apiservice) { }
  ngOnInit(){
    this.apiservice.getProducts().subscribe((data:any)=> {
      this.products=data;
    }); 
  }
  //card = Array(6);
  //title = "Flower"
  //card = [
    //  { name: 'Tulip',
      // image: 'https://i.pinimg.com/736x/0a/2a/7a/0a2a7aa64f0a176709d8187ba787c6dd.jpg ',
       
   // },
    // { name: 'Jasmine',
    //   image: 'https://i.pinimg.com/736x/9d/b9/c8/9db9c89be292fcb6b238083dde492f9e.jpg ',
       
   // },
     //{ name: 'Rose',
       //image: 'https://i.pinimg.com/736x/e7/be/02/e7be02dce016eb06e11d754d10a65002.jpg ',
       
    //},
     //{ name: 'Sunflower',
       //image: 'https://i.pinimg.com/736x/50/d9/d6/50d9d68cd02b0ca316eab735292e81ef.jpg ',
       
    //},
     //{ name: 'Lily',
       //image: 'https://i.pinimg.com/736x/1f/70/f8/1f70f8fab698c0cb0b2e357d9a7d980e.jpg ',
       
    //},
     //{ name: 'Orchid',
       //image: 'https://i.pinimg.com/736x/14/1f/a4/141fa44ba06d73be7119c5ece7549f6e.jpg ',
       
    //},

  //]









}