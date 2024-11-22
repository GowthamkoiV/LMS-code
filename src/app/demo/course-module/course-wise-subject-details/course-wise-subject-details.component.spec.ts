import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourseWiseSubjectDetailsComponent } from './course-wise-subject-details.component';

describe('CourseWiseSubjectDetailsComponent', () => {
  let component: CourseWiseSubjectDetailsComponent;
  let fixture: ComponentFixture<CourseWiseSubjectDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CourseWiseSubjectDetailsComponent]
    });
    fixture = TestBed.createComponent(CourseWiseSubjectDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
