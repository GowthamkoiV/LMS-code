import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable, of } from "rxjs";
import Swal from "sweetalert2";
import * as globals from "../global";
import { map } from "rxjs/operators";
import { ActivatedRoute, Router } from '@angular/router';

const httpOptions = {
  headers: new HttpHeaders({ "Content-Type": "application/json" }),
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  navItems: any;

  constructor(private http: HttpClient, private Router: Router,) { }
  loginService(credentials: {
    userName: any;
    password: any;
    applicationCode: any;
    businessId: number;
    groupId: number;
    organizationId: number;
    firstTry: boolean;
    otp: boolean;
  }): Observable<any> {
    let otpValidation: any = {};
    if (credentials.password) {
      otpValidation = {}
      otpValidation = {
        userName: credentials.userName,
        password: credentials.password,
      }
    } else if (credentials.otp) {
      otpValidation = {}
      otpValidation = {
        userName: credentials.userName,
        otp: credentials.otp,
      }
    }
    return this.http
      .post(
        globals.login.submitLogin,
        otpValidation,
        httpOptions
      )
      .pipe(
        map(
          (user: {
            error: boolean | string;
            result: any;
            accessToken: any;
            refreshToken: any;
            savedRoutes: any;
            message?: string; // Add this line to make 'message' optional
          }) => {
            let previousToken = localStorage.getItem("TOKEN");
            if (user.error) {
              Swal.fire({
                text: 'userName or password incorrect',
                icon: 'warning'
              });
            }
            else {
              Swal.fire({
                text: 'Login successful',
                icon: 'success'
              });
              setTimeout(() => {
                Swal.close();
              }, 2000)
            }

            if (user.error === "false" || user.error === false) {
              localStorage.setItem("TOKEN", user.accessToken);
              localStorage.setItem("REFRESH_TOKEN", user.refreshToken);
              localStorage.setItem("LMSLOGGEDINUSERDATA", JSON.stringify(user.result));
              localStorage.setItem("MAILID", credentials.userName);

              // let temp = {
              //   add: 1,
              //   edit: 1,
              //   delete: 1,
              //   view: 1,
              //   update: 1
              // }
              // localStorage.setItem("userpermisson", JSON.stringify(temp));
              const loggedInUserData = localStorage.getItem('LMSLOGGEDINUSERDATA');
              const userDataObject = JSON.parse(loggedInUserData);
              const isSuperAdmin = userDataObject.isSuperAdmin;
              if (isSuperAdmin == '1') {
                this.Router.navigateByUrl('/course/course-list')
              } else {
                this.Router.navigateByUrl('/course-list')
              }
              this.getMenuPageList();
              return user; // Return the user object in the positive case
            } else {
              Swal.hideLoading();
              Swal.update({
                text: user.message || "Login failed",
                icon: "warning",
                titleText: "Failed Attempt",
              });
              return user; // Return the user object in the negative case as well
            }
          },
          (error) => {
            Swal.close();
            return error; // Return an error object if there's an error
          }
        )
      );
  }


  forgotPasswordService(credentials: {
    email: any;
    password: any;
    applicationCode: any;
    businessId: number;
    groupId: number;
    organizationId: number;
    firstTry: boolean;
    otp: boolean;
  }): Observable<any> {
    let forgotPassword: any = {};
    if (credentials.password) {
      forgotPassword = {
        email: credentials.email,
        password: credentials.password,
        otp: credentials.otp,
      };

      return this.http
        .post(globals.login.forgotPassword, forgotPassword, httpOptions)
        .pipe(
          map((data: any) => {
            if (data['error'] == true) {
              Swal.fire({
                icon: "warning",
                title: data['message']
              });
            } else {
              Swal.fire({
                icon: "success",
                title: data['message']
              });
            }
            return data;
          })
        );
    } else if (credentials.otp) {
      forgotPassword = {
        emailOrMobile: credentials.email,
        otp: credentials.otp,
      };

      return this.http
        .post(globals.login.validateOtp, forgotPassword, httpOptions)
        .pipe(
          map((data: any) => {
            if (data['error'] == false) {
              Swal.fire({
                text: data['message'],
                icon: 'success'
              });
              this.Router.navigate(['/login']);
            } else {
              Swal.fire({
                text: data['message'],
                icon: 'warning'
              });
            }
            return data;
          })
        );
    }

    // Add a default return statement here
    return of(null); // You can return any default value, or 'of(null)' to return an Observable with a null value
  }


  menuList: any = []
  loginDetails: any = {};
  getMenuPageList() {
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
    this.http.post(
      globals.sideMenu.getDynamicSideMenu,
      JSON.stringify(temp),
      { headers: globals.HeaderValue1 }
    )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.menuList = data['result'];
          const addedNavCaps = new Set(); // Keep track of added navCaps
          let NavigationItems = []
          NavigationItems = data['result'].map(x => {
            return {
              id: x.id,
              title: x.menuName2,
              type: 'group',
              icon: x.icon,
              children: x['PageList'].map(page => {
                return {
                  id: page.id,
                  title: page.pageName,
                  type: 'item',
                  url: page.pageLink,
                  classes: 'nav-item',
                  icon: 'ti ti-brand-chrome'
                };
              })
            }
          })



        }
      });
  }



  getOTPForLogin(credential: { emailOrMobile: any; }) {
    return this.http
      .post(
        globals.login.otpLogin,
        { emailOrMobile: credential.emailOrMobile },
        httpOptions
      )
      .pipe(
        map((data: { error: boolean; message: string }) => {
          if (data.error == false) {
            if (data['result'].isenableotp != 0) {
              Swal.fire({
                text: data.message,
                icon: "success",
              });
            }
            return data
          }
          else {
            // Swal.fire({
            //   text: data.message,
            //   icon: "error",
            // });
            return data
          }
        })
      );
  }

  reset(credentials: { password: any; uuid: any; otp: any }): Observable<any> {
    return this.http
      .post(
        globals.login.resetPassword,
        { password: credentials.password, uuidInput: credentials.uuid },
        httpOptions
      )
      .pipe(
        map((data: { error: boolean; message: string }) => {
          if (data.error == false) {
            Swal.fire({
              text: data.message,
              icon: "success",
            });
            this.logout();
            this.Router.navigate(["/login"]);
          } else {
            Swal.fire({
              text: data.message,
              icon: "error",
            });
          }
        })
      );
  }

  logout() {
    localStorage.removeItem("TOKEN");
    localStorage.removeItem("LMSLOGGEDINUSERDATA");
    localStorage.clear();
    this.Router.navigateByUrl("/login");
  }

}
