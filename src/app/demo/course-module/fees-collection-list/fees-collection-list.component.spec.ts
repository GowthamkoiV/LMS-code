import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeesCollectionListComponent } from './fees-collection-list.component';

describe('FeesCollectionListComponent', () => {
  let component: FeesCollectionListComponent;
  let fixture: ComponentFixture<FeesCollectionListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeesCollectionListComponent]
    });
    fixture = TestBed.createComponent(FeesCollectionListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
