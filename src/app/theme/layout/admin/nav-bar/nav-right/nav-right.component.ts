// Angular import
import { Component, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationEnd, ParamMap, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import * as global from 'src/app/global';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-nav-right',
  templateUrl: './nav-right.component.html',
  styleUrls: ['./nav-right.component.scss']
})
export class NavRightComponent {
  logDetails: any;
  displayName: any;
  userImage: any;
  userDetails: any
  ManageUser: any
  @ViewChild('closebutton') closebutton;
  employeeId: any;
  constructor(private Router: Router, private http: HttpClient) {

  }
  ngOnInit() {
    localStorage.getItem("LMSLOGGEDINUSERDATA");
    this.logDetails = JSON.parse(localStorage.getItem("LMSLOGGEDINUSERDATA"));
    if ("LMSLOGGEDINUSERDATA" in localStorage) {
      this.logDetails = JSON.parse(localStorage.getItem("LMSLOGGEDINUSERDATA"));
      this.displayName = this.logDetails["displayName"];
      this.userImage = this.logDetails["image"];
      this.employeeId = this.logDetails["loginId"];
    } else {
    }
  }

  userLoginDetails: any = []
  getUserProfile() {
    let userDetails = {
      employeeId : this.employeeId,
    }
    this.http.post(global.EmployeeMaster.getById, JSON.stringify(userDetails), { headers: global.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.userLoginDetails = data['result']
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  logout() {
    localStorage.removeItem("TOKEN");
    localStorage.removeItem("LMSLOGGEDINUSERDATA");
    localStorage.clear();
    this.Router.navigateByUrl("/login");
  }
}
