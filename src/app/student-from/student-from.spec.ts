import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentFrom } from './student-from';

describe('StudentFrom', () => {
  let component: StudentFrom;
  let fixture: ComponentFixture<StudentFrom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentFrom],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentFrom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
