import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from "../../ui/card/card";
import { Api } from '../../api';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  product: any;
  constructor(private api: Api,private cdr: ChangeDetectorRef) { }

  ngOnInit(){
    this.api.getData().subscribe((res: any)=>{
    this.product= res;
    this.cdr.detectChanges()
  })
}

}

  