import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewCourseDetailsComponent } from './new-course-details.component';

describe('NewCourseDetailsComponent', () => {
  let component: NewCourseDetailsComponent;
  let fixture: ComponentFixture<NewCourseDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NewCourseDetailsComponent]
    });
    fixture = TestBed.createComponent(NewCourseDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
