import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TimeTableMasterComponent } from './time-table-master.component';

describe('TimeTableMasterComponent', () => {
  let component: TimeTableMasterComponent;
  let fixture: ComponentFixture<TimeTableMasterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimeTableMasterComponent]
    });
    fixture = TestBed.createComponent(TimeTableMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
