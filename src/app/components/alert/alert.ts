import { Component, Input, input } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'alert',
  imports: [FormsModule],
  templateUrl: './alert.html',
  styleUrl: './alert.css'
})
export class Alert {
@Input() mariam!:string;
@Input() age!:number;


}
