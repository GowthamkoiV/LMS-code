import { Injectable, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from 'src/app/services/auth.service';
import * as global from 'src/app/global'
import { map } from 'rxjs/operators';


export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  icon?: string;
  url?: string;
  classes?: string;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: Navigation[];
}

export interface Navigation extends NavigationItem {
  children?: NavigationItem[];

}

let NavigationItems = []

@Injectable({
  providedIn: 'root',
})

export class NavigationItem {
  navItems: any = [];
  private readonly dynamicSideMenuEndpoint = global.sideMenu.getDynamicSideMenu;
  newArray: any = [];
  constructor(private http: HttpClient, public auth: AuthService) {
    this.newArray = global.fetchDataFromLocalStore()
  }
  getMenuPageList(): Promise<any> {
    this.loginDetails = localStorage.getItem('LMSLOGGEDINUSERDATA');
    const data = JSON.parse(this.loginDetails);
    const temp = {
      userType: data['userTypeId'],
      userId: data['loginId'],
      organizationId: data['organizationId'],
      groupId: data['groupId'],
      institutionId: data['institutionId'],
      isSuperAdmin: data['isSuperAdmin'],
    };

    return new Promise((resolve, reject) => {
      this.http.post(this.dynamicSideMenuEndpoint, JSON.stringify(temp), { headers: global.HeaderValue1 })
        .pipe(
          map((data) => {
            if (data['error'] == false) {
              const menuList = data['result'];
              // let transformedMenuList
              // if (this.newArray.isSuperAdmin == 1) {
              const transformedMenuList = menuList.map(x => {
                return {
                  id: x.id,
                  title: x.menuName,
                  type: 'group',
                  icon: x.icon,
                  children: x['PageList'].map(page => {
                    return {
                      id: page.id,
                      title: page?.pageName ? page?.pageName : page?.getPages.pageName,
                      type: 'item',
                      url: page?.pageLink ? page?.pageLink : page?.getPages.pageLink,
                      classes: 'nav-item',
                      icon: 'ti ti-brand-chrome',
                      add: page.add,
                      delete: page.delete,
                      edit: page.edit,
                      view: page.view,
                      authorized: page.authorized,
                      print: page.print,
                    };
                  })
                };
              });
              // }else{
              // transformedMenuList = menuList[]
              // }

              return transformedMenuList;

            } else {
              // Handle error case
              reject(new Error('Error in getMenuPageList'));
            }
          })
        ).subscribe((data: any) => { resolve(data); });
    });
  }



  get() {
    return NavigationItems;
  }



  menuList: any = []
  loginDetails: any = {};
  menuPage: any = {};


}


