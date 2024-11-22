// Angular import
import { Component, Input, Output, EventEmitter } from '@angular/core';
import * as global from '../../../../../global';

@Component({
  selector: 'app-nav-logo',
  templateUrl: './nav-logo.component.html',
  styleUrls: ['./nav-logo.component.scss']
})
export class NavLogoComponent {
  // public props
  @Input() navCollapsed: boolean;
  @Output() NavCollapse = new EventEmitter();
  windowWidth: number;
  localStorageData: any = [];

  // Constructor
  constructor() {
    this.windowWidth = window.innerWidth;
    this.localStorageData = global.fetchDataFromLocalStore();
  }

  // public import
  navCollapse() {
    if (this.windowWidth >= 1025) {
      this.navCollapsed = !this.navCollapsed;
      this.NavCollapse.emit();
    }
  }
}
