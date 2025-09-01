import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-prod',
  standalone: true,
  imports: [FormsModule,HttpClientModule],
  templateUrl: './add-prod.component.html',
  styleUrls: ['./add-prod.component.css']
})
export class AddProdComponent {
  product = {
    name: '',
    description: '',
    price: 0
  };
  
  constructor(private http:HttpClient,private router:Router) {}
  addProd(){
    this.http.post('https://angularcrud-64019-default-rtdb.firebaseio.com/products.json',this.product)
    .subscribe(() => {
        alert('Product added successfully');
        this.router.navigate(['/Prodlist']);
        console.log(this.product);
        this.product = {
            name: '',
            description: '',
            price: 0
        }
      
    });
  }
}
