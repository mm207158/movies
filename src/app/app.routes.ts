import { Routes } from '@angular/router';





export const routes: Routes = [  
    {path:"",redirectTo:()=>{return"home"} ,pathMatch:"full"},
    {path:"home",loadComponent:()=>import('./components/home/home').then((c)=>c.Home),title:"home page"},
    {path:"about",loadComponent:()=>import('./components/about/about').then((c)=>c.About), title:"about page"},
    {path:"movie",loadComponent:()=>import('./components/movies/movies').then((c)=>c.Movies), title:"Movie page"},
    {path:"**",loadComponent:()=>import('./components/not-found/not-found').then((c)=>c.NotFound), title:"not found page"},
    
];
