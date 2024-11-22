import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemCodesComponent } from './system-codes.component';

describe('SystemCodesComponent', () => {
  let component: SystemCodesComponent;
  let fixture: ComponentFixture<SystemCodesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SystemCodesComponent]
    });
    fixture = TestBed.createComponent(SystemCodesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
