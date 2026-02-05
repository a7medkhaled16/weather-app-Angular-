import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Mainpageservce {
  constructor(private http:HttpClient){}

  getweather(city:string):Observable<any>{
   return this.http.get(`https://api.weatherapi.com/v1/forecast.json?key=caa4de045e34432c9ea173737242001&q=${city}&days=3`)
  }
}
