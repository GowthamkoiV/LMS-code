import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuPermissionComponent } from './menu-permission.component';

describe('MenuPermissionComponent', () => {
  let component: MenuPermissionComponent;
  let fixture: ComponentFixture<MenuPermissionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MenuPermissionComponent]
    });
    fixture = TestBed.createComponent(MenuPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
