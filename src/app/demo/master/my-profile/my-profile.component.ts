import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import * as globals from '../../../global'
import Swal from 'sweetalert2';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss']
})
export class MyProfileComponent {
  
  displayName: any;
  userImage: any;
  constructor(private router: Router, private http: HttpClient,) {

  }

  ngOnInit() {
    this.logDetails = JSON.parse(localStorage.getItem("LMSLOGGEDINUSERDATA"));
    if ("LMSLOGGEDINUSERDATA" in localStorage) {
      this.logDetails = JSON.parse(localStorage.getItem("LMSLOGGEDINUSERDATA"));
      this.displayName = this.logDetails["displayName"];
      this.userImage = this.logDetails["image"];
      this.employeeId = this.logDetails["loginId"];
    }
  }

  logDetails: any
  employeeId: any;
  userLoginDetails: any = []
  getUserProfile() {
    let userDetails = {
      employeeId: this.employeeId,
    }
    this.http.post(globals.EmployeeMaster.getById, JSON.stringify(userDetails), { headers: globals.HeaderValue1 }).subscribe(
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
    localStorage.removeItem("chapterData");
    localStorage.removeItem("showChapter");
    localStorage.clear();
    this.router.navigateByUrl("/login");
  }

}

