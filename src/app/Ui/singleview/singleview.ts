import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../../apiservice';


@Component({
  selector: 'app-singleview',
  imports: [CommonModule],
  templateUrl: './singleview.html',
  styleUrl: './singleview.css',
})
export class Singleview {
  singleProducts:any;
  constructor(private router: ActivatedRoute,private api: Apiservice) { }
  ngOnInit(){
    const productid = this.router.snapshot.paramMap.get('titleid');
    if (productid) {
      this.api.getsingleProducts(productid).subscribe((data:any)=> {
        this.singleProducts = data;
      });
    }
  }
}
