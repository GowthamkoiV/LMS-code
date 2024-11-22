import { Component, OnInit, ViewChild } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import * as global from '../global';
import Swal from "sweetalert2";
import { FormBuilder, FormGroup, Validators, AbstractControl, UntypedFormGroup } from '@angular/forms';
import { AuthService } from "../services/auth.service";
import { ToastrService } from "ngx-toastr";
import { NgxSpinnerService } from 'ngx-spinner';
import { data } from 'jquery';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  providers: [UpperCasePipe],
})
export class LoginComponent implements OnInit {
  @ViewChild('closePasswordButton') closePasswordButton;
  userName: any;
  password: any;
  forgotPassword: any;
  fieldTextTypeFirst: boolean;
  fieldTextTypeSecond: boolean;
  confirmPassword: any;
  otp: any;
  loginForm: FormGroup;
  ErrorMsg: any;
  hideOtp: boolean = true;
  forgotSubmit: boolean = true;
  otpValidation: boolean = false;
  isError: boolean;
  forgotPasswordUserName: any;
  forgotForm: UntypedFormGroup
  email: any

  constructor(private http: HttpClient, private spinner: NgxSpinnerService, private toastr: ToastrService, private uppercasePipe: UpperCasePipe, private Router: Router, private fb: FormBuilder, private authS: AuthService,) { }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      userName: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required,]],
      otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    });
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
      otp: ['', [Validators.required]],
    })

    this.OTPButtonHideForgotVerify = false;

    setTimeout(() => {
      this.disableButton = true; // Enable button after 30 seconds
    }, 30000);
  }






  showPassword: boolean = false;
  fieldTextType: boolean = false;

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }


  togglePasswordVisibilityForgotPassword(field: string) {
    this[field] = !this[field];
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
      this.forgotSubmit = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
      this.forgotSubmit = false;
    }


    if (!isNonWhiteSpace.test(value)) {
      this.errMsg = "Password must not contain Whitespaces.";
      this.forgotSubmit = true;
      return this.errMsg;
      // this.toastr.error("Please Enter Phone Number");
    } else {
      this.errMsg = ""
      this.forgotSubmit = false;
    }


    if (!isContainsUppercase.test(value)) {
      this.errMsg = "Password must have at least one Uppercase Character.";
      this.forgotSubmit = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
      this.forgotSubmit = false;
    }


    if (!isContainsLowercase.test(value)) {
      this.errMsg = "Password must have at least one Lowercase Character.";
      this.forgotSubmit = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
      this.forgotSubmit = false;
    }
    const isContainsNumber = /^(?=.*[0-9]).*$/;
    if (!isContainsNumber.test(value)) {
      this.errMsg = "Password must contain at least one Digit.";
      this.forgotSubmit = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
      this.forgotSubmit = false;
    }
    const isContainsSymbol =
      /^(?=.*[~`!@#$%^&*()--+={}\[\]|\\:;"'<>,.?/_₹]).*$/;
    if (!isContainsSymbol.test(value)) {
      this.errMsg = "Password must contain at least one Special Symbol.";
      this.forgotSubmit = true;
      return this.errMsg;
    } else {
      this.errMsg = ""
      this.forgotSubmit = false;
    }

    if (value == "" || value == null || value == undefined) {
      this.forgotSubmit = true;
    }

    return;
  }
  getChange(e) {
    if (this.uppercasePipe.transform(e.target.value) != this.uppercasePipe.transform(this.password)) {
      Swal.fire({
        text: "Confirm Password is not same as new password",
        icon: 'error'
      });
      this.forgotSubmit = true;
    } else {
      this.forgotSubmit = false;
    }
  }

  onSubmitforgotPassword(value) {
    if (!this.OTPButtonHideForgot) {
      if (!value.email) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Mail Id..!"
        })
        return
      }
      if (!value.otp) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your OTP..!"
        })
        return
      }
      this.spinner.show();
      this.authS.forgotPasswordService(value).subscribe(
        (data) => {
          this.spinner.hide();
          if (data['error'] == true) {
            Swal.fire({
              icon: "warning",
              title: data['message']
            })
            this.forgotPasswordHide = true;
            this.OTPButtonHideForgot = false;
          } else {
            Swal.fire({
              icon: "success",
              title: data['message']
            })
            this.forgotPasswordHide = false;
            this.OTPButtonHideForgot = true;
          }
        })
    } else {
      if (!value.email) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Mail Id..!"
        })
        return
      }
      if (this.password) {
        if (!value.password) {
          Swal.fire({
            icon: "warning",
            title: "Please enter your Password..!"
          })
          return
        }
        else {
          this.forgotSubmit = false;
        }
        if (this.password.length < 8) {
          Swal.fire({
            icon: "warning",
            title: "Password must be 8 Characters Long."
          })
          this.forgotSubmit = true
          return
        }
      }
      this.spinner.show();
      this.authS.forgotPasswordService(value).subscribe(
        (data) => {
          this.spinner.hide();
          if (data['error'] == false) {
            // this.closePasswordButton.nativeElement.click();
            this.cancelforgotPassword();
            Swal.fire({
              text: data['message'],
              icon: 'success'
            })
            this.forgotForm.reset()
            this.errMsg = ''
            this.Router.navigate(['/login']);
          }
          else {
            Swal.fire({
              text: data['message'],
              icon: 'warning'
            })
          }
        }
      )
    }


  }

  cancelforgotPassword() {
    this.email = "";
    this.password = "";
    this.confirmPassword = "";
    this.forgotSubmit = true;
    this.closePasswordButton.nativeElement.click();
  }

  clickForgotPassword() {
    this.email = this.userName;
    this.password = "";
    this.confirmPassword = "";
    this.forgotSubmit = true;
    this.forgotPasswordHide = true;
    this.OTPButtonHideForgot = true;
    this.forgotPasswordOTPHide = false;
    this.checkForgotPassword = true;
    this.OTPButtonHideForgotVerify = false;
  }

  toggleFieldTextType(field) {
    this[field] = !this[field];
    setTimeout(() => {
      this[field] = !this[field];
    }, 1000)
  }
  reset: any = {};

  get f(): { [key: string]: AbstractControl } {
    return this.loginForm.controls;
  }

  clickOtpValidation(e) {
    if (e.target.checked == true) {
      this.otpValidation = true;
      this.checkForgotPassword = false;
      this.loginForm.get('password').setValue('');
      this.signInButtonHide = true;
      this.hideOtp = false;
    }
    else {
      // this.checkForgotPassword = true;
      this.otpValidation = false;
      this.signInButtonHide = false;
      this.hideOtp = true;
      this.OTPButtonHide = true;
      this.loginForm.get('otp').setValue('');

    }
  }

  forgotPasswordShouldDisplayError(controlName: string): boolean {
    const control = this.loginForm.get(controlName);
    return control.invalid && (control.dirty || control.touched);
  }

  forgotPasswordGetErrorMessage(controlName: string): string {
    const control = this.loginForm.get(controlName);

    if (control.hasError('required')) {
      return 'Field is required';
    } else if (control.hasError('userName')) {
      return 'Please Enter valid Email';
    } else if (control.hasError('minlength')) {
      return 'Password must be at least 6 characters';
    }

    // if (control.hasError('required')) {
    //   return 'Field is required';
    // } else if (control.hasError('pattern')) {
    //   return 'Please enter a valid OTP';
    // }
    return '';
  }
  shouldDisplayError(controlName: string): boolean {
    const control = this.loginForm.get(controlName);
    return control.invalid && (control.dirty || control.touched);
  }

  getErrorMessage(controlName: string): string {
    const control = this.loginForm.get(controlName);

    if (control.hasError('required')) {
      return 'Field is required';
    } else if (control.hasError('userName')) {
      return 'Please Enter valid Email';
    } else if (control.hasError('minlength')) {
      return 'Password must be at least 6 characters';
    }

    // if (control.hasError('required')) {
    //   return 'Field is required';
    // } else if (control.hasError('pattern')) {
    //   return 'Please enter a valid OTP';
    // }
    return '';
  }

  transformPhoneNumber(phoneNumber: string): string {
    if (typeof phoneNumber !== 'string') {
      // Handle cases where phoneNumber is not a string (e.g., null, undefined)
      return '';
    }
    // Replace characters at positions 2 to 6 (assuming format xxx-xxxx-xxxx)
    const replacedPhoneNumber = phoneNumber.replace(/(\d{2})(\d{4})(\d{4})/, '$1******$3');
    return replacedPhoneNumber
  }

  transformEmail(email: string): string {
    if (typeof email !== 'string') {
      return '';
    }

    const parts = email.split('@');
    if (parts.length !== 2) {
      return email; // Not a valid email format, return as is
    }

    const username = parts[0];
    const domain = parts[1];

    const obfuscatedUsername = username.substring(0, 2) + '**'; // Replace the first two characters
    const obfuscatedEmail = obfuscatedUsername + '@' + domain;
    return obfuscatedEmail;
  }


  otpForgotPassword: any;
  submitOtpForgot() {
    let otpForgotValidate = {
      'emailOrMobile': this.email,
      'otp': this.otpForgotPassword,
    }
    this.spinner.show();
    this.http
      .post(
        global.login.validateOtp,
        JSON.stringify(otpForgotValidate),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        this.spinner.hide();
        if (data['error'] == true) {
          Swal.fire({
            icon: "warning",
            title: data['message']
          })
          this.forgotPasswordHide = true;
          this.OTPButtonHideForgot = false;
        } else {
          Swal.fire({
            icon: "success",
            title: data['message']
          })
          this.forgotPasswordHide = false;
          this.OTPButtonHideForgot = true;
        }
      })
  }



  disableButton: boolean = true;
  showTimer: boolean = false;
  timer: number = 30;

  disableButtons() {
    this.disableButton = true;
    this.showTimer = true;
    let interval = setInterval(() => {
      if (this.timer === 0) {
        clearInterval(interval);
        this.disableButton = false;
        this.showTimer = false;
        this.timer = 30;
      } else {
        this.timer--;
      }
    }, 1000);
  }

  OTPButtonHide: boolean = true; styleCard: number = 300; fontSize: number = 30; loading: boolean; checkForgotPassword: boolean = false;
  signInButtonHide: boolean = false; forgotPasswordHide: boolean = true; forgotPasswordOTPHide: boolean = false; OTPButtonHideForgot: boolean = true;
  OTPButtonHideForgotVerify: boolean = false;
  OnClickGetOTP() {
    this.disableButtons();
    if (!this.checkForgotPassword) {
      if (!this.userName) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Mail Id..!"
        })
        return
      }
    }
    if (this.checkForgotPassword) {
      if (!this.email) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Mail Id..!"
        })
        return
      }
    }
    this.loading = true;
    let otpValue = { emailOrMobile: '' }; // Initialize otpValue with an empty string

    if (!this.checkForgotPassword) {
      otpValue = { emailOrMobile: this.userName }; // Assign userName if checkForgotPassword is false
    }

    if (this.checkForgotPassword) {
      otpValue = { emailOrMobile: this.email }; // Assign email if checkForgotPassword is false
    }

    this.spinner.show();
    this.authS.getOTPForLogin(otpValue).subscribe((data) => {
      this.spinner.hide();
      if (data?.["error"] == false) {
        this.OTPButtonHideForgotVerify = true;
        this.showTimer = true;
        this.hideOtp = true;
        this.signInButtonHide = false;
        let mobileNumvalidation = this.transformPhoneNumber((data?.["result"].mobileNumber).toString());
        let emailValidation: any;
        emailValidation = this.transformEmail((data?.["result"].email).toString());
        this.loading = false;
        if (!this.checkForgotPassword) {
          this.OTPButtonHide = false;
          this.OTPButtonHideForgot = true;
        }
        this.styleCard = 500;
        if (data?.["result"].isenableotp == 0) {
          this.styleCard = 425;
        } else {
          Swal.fire({
            text: "OTP (One-Time Password) has been sent to '" + emailValidation + "'.",
            icon: "success",
          });
          this.styleCard = 500;
          if (this.checkForgotPassword) {
            this.forgotPasswordHide = true;
            this.forgotPasswordOTPHide = true;
            this.OTPButtonHide = true;
            this.OTPButtonHideForgot = false;
          }
        }
      } else {
        Swal.fire({
          text: data['message'],
          icon: 'error'
        });
        this.loading = false;
        this.hideOtp = false;
        this.OTPButtonHide = true;
        this.styleCard = 300;
      }
    });
  }

  onSubmit(value) {
    if (!this.otpValidation) {
      if (!value.userName) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Mail Id..!"
        })
        return
      }
      if (!value.password) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Password..!"
        })
        return
      }
    }

    if (this.otpValidation) {
      if (!value.userName) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your Mail Id..!"
        })
        return
      }
      if (!value.otp) {
        Swal.fire({
          icon: "warning",
          title: "Please enter your OTP..!"
        })
        return
      }
    }
    this.spinner.show();
    this.authS.loginService(value).subscribe(
      (data) => {
        this.spinner.hide();
        if (data?.otherLogin === true) {
          Swal.fire({
            text: data?.message || "Loggin to other device , did you ?",
            iconHtml: '<img src="assets/images/loading/thinking.png">',
            allowOutsideClick: false,
            showCancelButton: true,
            cancelButtonText: "Login Anyway",
            confirmButtonText: "Cancel Login",
            confirmButtonColor: "#FF5733",//Cancel Login Button
            cancelButtonColor: '#2E8B57', //Login anyway button
            footer: 'You will be logged out of other devices.'
          })
            .then((buttonResult) => {
              /**
               * Object recived in @buttonResult {"isConfirmed":false,"isDenied":false,"isDismissed":true,"dismiss":"cancel"}
               * 
               *  */
              //user clicking on Cancel Login
              if (buttonResult.isConfirmed === true) {
                Swal.close()
              }
              // user clicking on Login anway
              else if (buttonResult.isDismissed == true) {
                value.firstTry = false;
                this.spinner.show();
                this.authS.loginService(value).subscribe((data) => {
                  this.spinner.hide();
                  if (data?.["error"] == true) {
                    // this.ErrorMsg = "Username / Password Wrong";
                    // this.isError = true;
                  }
                },
                );
              }
              else {
                Swal.close()
              }

            })
            .catch((error) => {
              console.log(error)
              this.toastr.error(JSON.stringify(error))
            });
        } else if (data?.["error"] == true) {
          this.ErrorMsg = "Username / Password Wrong";
          this.isError = true;
        }
      },
    );
  }
}


