import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Mainpageservce } from '../../services/mainpage';
import { weather } from '../../model/main.interface';
import { DatePipe } from '@angular/common';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, Subject, switchMap } from 'rxjs';

@Component({
  selector: 'app-mainpage',
  imports: [DatePipe,FormsModule,ReactiveFormsModule],
  templateUrl: './mainpage.html',
  styleUrl: './mainpage.css',
})
export class Mainpage {

weatherres:weather | null = null 

private mainservice = inject(Mainpageservce)
  private cdr = inject(ChangeDetectorRef)

 searchControl = new FormControl('london', { nonNullable: true });

private searchSubject = new Subject<string>();


gitweather(city:string){
  this.mainservice.getweather(city).subscribe({
    next:(res)=>{
      // console.log(res); 
      this.weatherres=res
      console.log('res',this.weatherres); 
        this.cdr.detectChanges()
    }
  })
}

onSearchChange(value: string) {
    this.searchSubject.next(value);
  }
ngOnInit(){

  this.searchControl.valueChanges
      .pipe(
        debounceTime(500),             
        distinctUntilChanged(),        
        filter(value => !!value ), 
        switchMap(city =>
          this.mainservice.getweather(city!)
        )
      )
      .subscribe(res => {
        this.weatherres = res;
      });

 this.gitweather(this.searchControl.value)
}
}
