import { NgFor } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-templatedrivenform',
  templateUrl: './templatedrivenform.component.html',
  styleUrls: ['./templatedrivenform.component.scss']
})
export class TemplatedrivenformComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

   @ViewChild('form')form!:NgForm
   @ViewChild('username')username!:NgForm
   @ViewChild('Email')Email!:NgForm
  
   

    submit(){
      console.log(this.form.form);
      if(this.form.invalid){
         this.form.form.markAllAsTouched()
         }
        // console.log(this.form.form.controls['username'].value);
      // this.form.reset();

    }
}
