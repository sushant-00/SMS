import { Component ,inject , OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../student';
import {FormsModule} from '@angular/forms';
import { StudentService } from '../../student-service';
import {ReactiveFormsModule} from '@angular/forms' ;



@Component({
  imports: [FormsModule , ReactiveFormsModule],
  selector: 'app-students',
  styleUrl: './students.css',
  templateUrl: './students.html',
})
export class Students implements OnInit {

  private studentService = inject(StudentService);

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }



  students : Student[] =[];

  studentName :string = '';
  studentEmail : string ='';
  studentCourse: string ='';
  editMode: boolean = false;

 selectedStudentId: number | null = null;

  addStudent():void{
    const newStudent :Student = {
      id: this.students.length + 1,
      name: this.studentName,
      email:this.studentEmail,
      course:this.studentCourse
    }

    this.studentService.addStudent(newStudent);
    this.resetForm();
    this.loadStudents();

  }

  deleteStudent(id:number):void{
    this.studentService.deleteStudent(id);
    this.loadStudents();
    

  }


  editStudent(student:Student):void{

    this.editMode = true;
    this.selectedStudentId = student.id;
    this.studentName = student.name;
    this.studentEmail = student.email;
    this.studentCourse = student.course;

  }

  updateStudent():void {

  if (this.selectedStudentId === null) {
    return;
  }

  const updatedStudent: Student = {
      id: this.selectedStudentId,
      name: this.studentName,
      email: this.studentEmail,
      course: this.studentCourse
    };

    this.studentService.updateStudent(updatedStudent);

    this.resetForm();
    this.loadStudents();

}

resetForm() {

  this.studentName = '';

  this.studentEmail = '';

  this.studentCourse = '';

  this.editMode = false;

  this.selectedStudentId = null;

}

  
}
