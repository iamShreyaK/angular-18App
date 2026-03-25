import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-master',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './master.component.html',
  styleUrl: './master.component.scss'
})
export class MasterComponent {
  constructor(){}
name= true;
check:boolean = false;
  roles: boolean = false;
designation=true;

checkData(data: any){
    this.check=true;
  if(data=='roles'){
this.roles = true;
  }
  else{
    this.roles = false;
  }
}
}
