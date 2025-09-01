import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit',
  imports: [FormsModule,HttpClientModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent implements OnInit {
  id = "";
  product = {
    name: '',
    description: '',
    price: 0
  }
  constructor(private http:HttpClient,private router:Router,private route:ActivatedRoute) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.params['id']; //-ouyuiyui
    this.http.get(`https://angularcrud-64019-default-rtdb.firebaseio.com/products/${this.id}.json`)
    .subscribe((res:any) => {
      this.product = res;
      console.log(this.product);
    });
  }

  UpdateProd(){
    this.http.put(`https://angularcrud-64019-default-rtdb.firebaseio.com/products/${this.id}.json`,this.product)
    .subscribe(() => {
      alert('Product updated successfully');
      this.router.navigate(['/Prodlist']);
    })
  }
}
