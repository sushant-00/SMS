import { Component , inject } from '@angular/core';
import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  standalone:true,
  selector: 'app-student-from',
  styleUrl: './student-from.css',
  templateUrl: './student-from.html',
})
export class StudentFrom {


  private fb: FormBuilder = inject(FormBuilder);

  studentFrom = this.fb.group({

    name : ['',Validators.required],
    email : ['',[Validators.required,Validators.email]],
    course : ['',Validators.required]
  });

  submitForm(){
    if(this.studentFrom.invalid){
      this.studentFrom.markAllAsTouched();
      return ;


    }

    console.log(this.studentFrom.value);
  }
}
