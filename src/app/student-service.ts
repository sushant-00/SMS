import { Injectable } from '@angular/core';
import {Student} from './student';


@Injectable({
    providedIn :'root'
})
export class StudentService {

    students : Student[] =[
    {
      id: 1,
      name: 'Rahul',
      email: 'rahul@gmail.com',
      course: 'Angular'
    },
    {
      id: 2,
      name: 'Priya',
      email: 'priya@gmail.com',
      course: 'Java'
    }

    ];

    //read
    getStudents():Student[] {
        return this.students

    }
    //create 
    addStudent(student:Student):void{
        this.students.push(student);
    }
    //delete

    deleteStudent(id:number):void{
        this.students = this.students.filter(x => x.id !== id);

    }

    //updateStudent 

    updateStudent(updatedStudent :Student):void{
        const index = this.students.findIndex( student => student.id === updatedStudent.id);
        if(index !== -1){
            this.students[index] = updatedStudent;
        }

    }
}
