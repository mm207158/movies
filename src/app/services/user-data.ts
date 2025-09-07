import { Injectable } from '@angular/core';
import { Alert } from '../components/alert/alert';

@Injectable({
  providedIn: 'root'
})
export class UserData {
  friends:string[]=['mariam','feby','fady','marwa','sobhy','elwazeer','yasmeem','abdelrahmman']
   sayHello():void{
    alert('hello');
   }
}
