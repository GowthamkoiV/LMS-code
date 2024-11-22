import { UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, ParamMap, Router } from '@angular/router';
import { event } from 'jquery';
import { filter } from 'rxjs/operators';
import { Navigation } from 'selenium-webdriver';
import Swal from 'sweetalert2';
import * as globals from "../global";
import { HttpClient } from "@angular/common/http";
import { AuthService } from '../services/auth.service';
@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  providers: [UpperCasePipe]
})
export class ResetPasswordComponent implements OnInit {
  resetForm: FormGroup; 
  password: any; 
  fieldTextTypeFirst: boolean; 
  fieldTextTypeSecond : boolean;
  conformpassword: any; 
  serviceId: any;
  currentRoute: any; 
  ResetForm: FormGroup;
  Router: any; 
  isError: boolean = false;
  route: any;
  valueRoute: any;
  disableSignIn: boolean = true;
  constructor(private fb: FormBuilder, private router: Router, private http: HttpClient, private uppercasePipe: UpperCasePipe, private activatedRouter: ActivatedRoute, private authS: AuthService) {
    // window.location.hash = "no-back-button";
    // window.location.hash = "Again-No-back-button";//again because google chrome don't insert first hash into history
    window.onhashchange = function () { window.location.hash = "no-back-button"; }
    // console.log("id");
    this.ResetForm = fb.group(
      {

        password: ['', Validators.required],
        conformpassword: ['',]
        // Validators.pattern('^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$')],

      });

    this.router.events
      .pipe(filter((event: any) => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.currentRoute = event.url;
        this.id = event.url.substr(22, 36);
      });
  }
  id: any;
  ngOnInit(): void {
    this.valueRoute = globals.OriginGlobal;
    // this.activatedRouter.paramMap.subscribe((params: ParamMap) => {
    //   this.id = +params.get('uuid')
    //   console.log(this.id)
    // })
  }
  errMsg: any;
  checkPasswordValiditys(e) {

    const value = e.target.value;
    const isNonWhiteSpace = /^\S*$/;
    const isContainsUppercase = /^(?=.*[A-Z]).*$/;
    const isContainsLowercase = /^(?=.*[a-z]).*$/;

    // console.log(value);
    if (value.toString().length < 8) {
      this.errMsg = "Password must be 8 Characters Long."
      this.disableSignIn = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
    }


    if (!isNonWhiteSpace.test(value)) {
      this.errMsg = "Password must not contain Whitespaces.";
      this.disableSignIn = true;
      return this.errMsg;
      // this.toastr.error("Please Enter Phone Number");
    } else {
      this.errMsg = ""
    }


    if (!isContainsUppercase.test(value)) {
      this.errMsg = "Password must have at least one Uppercase Character.";
      this.disableSignIn = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
    }


    if (!isContainsLowercase.test(value)) {
      this.errMsg = "Password must have at least one Lowercase Character.";
      this.disableSignIn = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
    }
    const isContainsNumber = /^(?=.*[0-9]).*$/;
    if (!isContainsNumber.test(value)) {
      this.errMsg = "Password must contain at least one Digit.";
      this.disableSignIn = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
    }
    const isContainsSymbol =
      /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹]).*$/;
    if (!isContainsSymbol.test(value)) {
      this.errMsg = "Password must contain at least one Special Symbol.";
      this.disableSignIn = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
    }
    this.disableSignIn = false;

    if(value == "" || value == null || value == undefined){
      this.disableSignIn = true;
    }

    return;
  }
  getChange(e) {
    if (this.uppercasePipe.transform(e.target.value) != this.uppercasePipe.transform(this.password)) {
      Swal.fire({
        text: "Confirm Password is not same as new password",
        icon: 'error'
      });
    } else {
    }
  }


    togglePasswordVisibility(field: string) {
        this[field] = !this[field];
    }
  toggleFieldTextType(field) {
    this[field] = !this[field];
    setTimeout(()=>{
      this[field] = !this[field];
    }, 1000)
  }
  reset: any = {}; ErrorMsg: any;
  // submitReset(value) {
  //   value.uuid = this.id;
  //   if(value.password !== value.conformpassword)
  //   {
  //     return Swal.fire(
  //       {
  //         icon : 'error',
  //         text : 'password and confirm password must be same.'
  //       }
  //     )
  //   }
  //   this.authS.reset(value).subscribe(data => {
  //     if (data['error'] == true) {
  //       this.ErrorMsg = "Password Wrong";
  //       this.isError = true;
  //     }
  //     else {

  //     }
  //   });
  // }

  submitReset(value) {
    value.uuid = this.id;
  
    if (value.password !== value.conformpassword) {
      return Swal.fire({
        icon: 'error',
        text: 'Password and confirm password must be the same.'
      });
    }
  
    return this.authS.reset(value).subscribe(data => {
      if (data['error'] == true) {
        this.ErrorMsg = "Password Wrong";
        this.isError = true;
      } else {
        // Handle the case where data['error'] is not true, or remove the else block if not needed
      }
    });
  }
  
  getserviceDetail(id) { }
}

