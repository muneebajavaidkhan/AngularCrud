import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-prodlist',
  imports: [CommonModule,HttpClientModule],
  templateUrl: './prodlist.component.html',
  styleUrl: './prodlist.component.css'
})
export class ProdlistComponent implements OnInit {
  ngOnInit(): void {
    this.fetchProd();
  }
  products:any[] =[]; //aray empty Intialize
  constructor(private http:HttpClient,private router:Router){}
  fetchProd(){
    this.http.get('https://angularcrud-64019-default-rtdb.firebaseio.com/products.json')
    .subscribe((res:any) => {
      // console.log(res);
      const Prod =[]; //empty
      for(const key in res){
        Prod.push({id:key,data:res[key]});

      }
      this.products = Prod;
      console.log(this.products);
    });
  }
  //Edit Work

  editProd(id:string){
    this.router.navigate(['/edit',id]);
  }


  //delete Work

  deleteProd(id:string){
    this.http.delete(`https://angularcrud-64019-default-rtdb.firebaseio.com/products/${id}.json`)
    .subscribe(() => {
      this.fetchProd();
    });
  }
}
