import { Routes } from '@angular/router';

import { Home } from './home/home';
import { Students } from './components/students/students';
import {About} from './about/about';
import { StudentFrom } from './student-from/student-from';
export const routes: Routes = [

  {
    path: '',
    component: Home
  },

  {
    path: 'students',
    component: Students
  },
  {
    path:'about',
    component:About
  },
  {
    path:'register',
    component:StudentFrom
  }

];