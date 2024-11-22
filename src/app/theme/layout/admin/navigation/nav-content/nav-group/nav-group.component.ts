// Angular import
import { Component, Input, NgZone, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as globals from "src/app/global";
// project import
import { NavigationItem } from '../../navigation';
import { Location, LocationStrategy } from '@angular/common';

@Component({
  selector: 'app-nav-group',
  templateUrl: './nav-group.component.html',
  styleUrls: ['./nav-group.component.scss']
})
export class NavGroupComponent implements OnInit {
  // public props
  @Input() item!: NavigationItem;
  navItems: any = [];

  // Constructor
  constructor(
    private zone: NgZone,
    private location: Location,
    private locationStrategy: LocationStrategy,
    private http: HttpClient,
  ) {}

  // Life cycle events
  ngOnInit() {
    // at reload time active and trigger link
    let current_url = this.location.path();
    const baseHref = this.locationStrategy.getBaseHref();
    if (baseHref) {
      current_url = baseHref + this.location.path();
    }
    const link = "a.nav-link[ href='" + current_url + "' ]";
    const ele = document.querySelector(link);
    if (ele !== null && ele !== undefined) {
      const parent = ele.parentElement;
      const up_parent = parent?.parentElement?.parentElement;
      const last_parent = up_parent?.parentElement;
      if (parent?.classList.contains('coded-hasmenu')) {
        parent.classList.add('coded-trigger');
        parent.classList.add('active');
      } else if (up_parent?.classList.contains('coded-hasmenu')) {
        up_parent.classList.add('coded-trigger');
        up_parent.classList.add('active');
      } else if (last_parent?.classList.contains('coded-hasmenu')) {
        last_parent.classList.add('coded-trigger');
        last_parent.classList.add('active');
      }
    }
    // this.getMenuPageList();
    
    this.menuList = this.item.children
  }

  menuList : any = []
loginDetails: any = {};
getMenuPageList() {
  this.loginDetails = localStorage.getItem('LMSLOGGEDINUSERDATA');
  const data = JSON.parse(this.loginDetails);
  const temp = {
    userType: data['userTypeId'],
    userId : data['loginId'],
    organizationId: data['organizationId'],
    groupId: data['groupId'],
    institutionId: data['institutionId'],
    isSuperAdmin: data['isSuperAdmin'],
  };

  this.http.post(
    globals.sideMenu.getDynamicSideMenu,
    JSON.stringify(temp),
    { headers: globals.HeaderValue1 }
  )
    .subscribe((data) => {
      if (data['error'] == false) {
        this.menuList = data['result'];
        const addedNavCaps = new Set(); // Keep track of added navCaps
        this.menuList.forEach((element: any) => {
        if (element.PageList && !addedNavCaps.has(element.PageList)) {
          // This is a new navCap, so set the navCap
          let value = {
            "navCap": element.PageList
          };
          this.navItems.push(value);
          addedNavCaps.add(element.PageList); // Add navCap to the set
        }
        
        let value={
          "displayName": element.PageList['pageName'],
          "iconName": element.PageList['icon'],
          "route": element.PageList['pageLink'],
          "formCode": element.PageList['formCode'],
          "add": element.add,
          "delete": element.delete,
          "view": element.view,
          "edit": element.edit,
          "authorized": element.authorized
        }
        this.navItems.push(value)
      })
    }
  });
}

}
