import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageEmployeeMasterComponent } from './manage-employee-master.component';
import { RouterTestingModule } from '@angular/router/testing';
		import { FormsModule } from '@angular/forms'
		import { ReactiveFormsModule } from '@angular/forms';
		import { HttpClientModule, HttpClient } from '@angular/common/http';

describe('ManageEmployeeMasterComponent', () => {
  let component: ManageEmployeeMasterComponent;
  let fixture: ComponentFixture<ManageEmployeeMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        ReactiveFormsModule,
        FormsModule,
        HttpClientModule
        ],
      declarations: [ ManageEmployeeMasterComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageEmployeeMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
