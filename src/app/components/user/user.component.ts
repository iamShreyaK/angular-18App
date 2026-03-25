import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent implements OnInit{
constructor(){}
http = inject(HttpClient);
  ngOnInit(): void {
    this.getAllUsers();
  }
  getAllUsers(){
    this.http.get('https://jsonplaceholder.typicode.com/users').subscribe(res => {
      console.log(res)
    })
  }

}
