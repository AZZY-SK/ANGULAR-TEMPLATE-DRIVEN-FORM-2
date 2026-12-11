import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-templatedrivenform2',
  templateUrl: './templatedrivenform2.component.html',
  styleUrls: ['./templatedrivenform2.component.scss']
})
export class Templatedrivenform2Component implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

     mocarr=[
            {contact:'phone'},
            {contact:'email'},              
            {contact:'sms'}              
]


  @ViewChild('form')form!:NgForm;

   onsubmit(){
      console.log( this.form.form)
      if(this.form.invalid){
           this.form.form.markAllAsTouched();
      }
   } 

}
