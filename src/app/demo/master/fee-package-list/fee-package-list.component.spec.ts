import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeePackageListComponent } from './fee-package-list.component';

describe('FeePackageListComponent', () => {
  let component: FeePackageListComponent;
  let fixture: ComponentFixture<FeePackageListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeePackageListComponent]
    });
    fixture = TestBed.createComponent(FeePackageListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
