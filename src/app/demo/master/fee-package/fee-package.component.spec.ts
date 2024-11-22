import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeePackageComponent } from './fee-package.component';

describe('FeePackageComponent', () => {
  let component: FeePackageComponent;
  let fixture: ComponentFixture<FeePackageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeePackageComponent]
    });
    fixture = TestBed.createComponent(FeePackageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
