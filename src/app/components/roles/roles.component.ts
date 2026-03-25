import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule} from '@angular/forms';
@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.scss'
})
export class RolesComponent {
title: string= "Angular 18 Project";

isActive: boolean = false;
loginDate = new Date();
selectedState: string = 'Selelct a state';
}
