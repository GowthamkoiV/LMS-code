import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganizationStructionListComponent } from './organization-struction-list.component';

describe('OrganizationStructionListComponent', () => {
  let component: OrganizationStructionListComponent;
  let fixture: ComponentFixture<OrganizationStructionListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [OrganizationStructionListComponent]
    });
    fixture = TestBed.createComponent(OrganizationStructionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
