import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, FormGroup, FormBuilder, FormControl } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as globals from '../../../global';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalOptions } from '@ng-bootstrap/ng-bootstrap';
import * as $ from 'jquery';
import { ChangeDetectorRef } from '@angular/core';
import { element } from 'protractor';
import Swal from 'sweetalert2';
import { WebcamImage } from "ngx-webcam";
import { CompressImageService } from 'src/app/compress-image.service';
import { DatePipe } from '@angular/common';
import { getYear, getDate } from "date-fns";
import { DatepickerOptions } from "ng2-datepicker";
import { ToastrService } from "ngx-toastr";

import { ActivatedRoute, Router } from '@angular/router';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
// import { MomentDateAdapter } from '@angular/material-moment-adapter';
// import { MomentFormatSpecification } from 'moment';
import * as moment from 'moment';
import { el } from 'date-fns/locale';
// import { ngxsErrorHandler } from '@ngxs/store/src/internal/error-handler';
@Component({
  selector: 'app-manage-employee-master',
  templateUrl: './manage-employee-master.component.html',
  styleUrls: ['./manage-employee-master.component.sass']
})
export class ManageEmployeeMasterComponent implements OnInit {
  suspensionDateSelected: boolean = false;

  suspensionDate: Date;
  maxRevokeDate: any;
  noOfDays: null;
  KMC: any;
  listArray: any;
  minToDate: string;
  fileClear: string;
  packageName: any;
  feeacademicYear: any;
  totalfeeAmount: any;
  feeCollectionPeriod: any;
  FeepaymentMode: string;
  feeDetailsArray: any = []
  inactivestuFeelink: any = true
  stuPackageCode: any;
  stustudentId: any;
  hideFeelink: boolean = false
  hideEditFeelink: boolean = true
  onInputChange(panNumber) {
    if (!globals.panValidation(panNumber)) {
      this.toastr.error("Enter Valid PAN Card Number");
      $("html,body").animate(
        {
          scrollTop: $(".panNumber").offset().top - 70,
        },
        "slow"
      );
      this.renderer.selectRootElement(".panNumber").focus();
      return;
    }
  }

  onInput(panNumber) {
    this.panNumber = panNumber.toUpperCase();
  }

  public triggerObservable: Subject<void> = new Subject<void>();
  webcamImage: any; hosNum: any;
  @ViewChild('closebutton') closebutton;
  @ViewChild('closebuttonUpload') closebuttonUpload;
  @ViewChild('closebuttonDocUpload') closebuttonDocUpload;
  @ViewChild('closebuttonVerify') closebuttonVerify;
  @ViewChild('closebuttonVerifyDoc') closebuttonVerifyDoc;
  @ViewChild('closebuttonSelect') closebuttonSelect;
  adharMask = [
    /\d/, /\d/,
    /\d/,
    /\d/,
    "-",
    /\d/,
    /\d/,
    /\d/,
    /\d/,
    "-",
    /\d/,
    /\d/,
    /\d/,
    /\d/,
  ];
  EmployeeForm: UntypedFormGroup; employeeid: any; employeeCode: any = 0; previousEmpCode: any; employeeName: any; gender: any; locationPosted: any;
  biometricCode: any; childrenBankArray: any = []; BankDetails: any = {};
  childrenErArray: any = []; ERDetails: any = {}; childrenAllowanceArray: any = []; AllowanceDetails: any = {};
  childFixedDedArray: any = []; fixedDeduction: any = {};
  childFamilyArray: any = []; familyDetails: any = {}; active: any
  childEduArray: any = []; EducationDetails: any = {};
  childJobArray: any = []; JobInfo: any = {}; bloodGroup: any;
  childSuspArray: any = []; SuspensionDetails: any = {}; contactNumber: any;
  religion: any; caste: any; employeeType: any = 0;
  employeeGroup: any; noticeperiod: any
  payCategory: any; newArray: any = []
  leaveCategory: any; totalCtc: any; childauthArray: any = [];
  dateOfJoining: any; probationaryExpiryDate: any;
  contractPeriod: any; probationPeriod: any
  contractExpiryDate: any; e: any;
  type: any; respostofficeName: any
  name: any; ApplicationCodeForm: UntypedFormGroup
  files: any; docName: any
  HideUpload: boolean = false;
  actualConfirmation: any;
  noticePeriod: any; disableState: boolean = true;
  dateOfResignation: any; authorType: any
  dateOfLeaving: any; authObj: any = {}
  addressDiv: boolean = true; userEmpName: any
  currentDepartment: any; Role: any
  currentDesignation: any; address: any; idProofType: any;
  medicalCheckCategory: any;
  medicalCheckStatus: any; employeeIDHide: boolean;
  idProofeNum: any;
  idProofNo: any; permanentAddress: any; parmanentPincodeValue: any;
  checkaddress: any;
  documentVerified: any = 0;
  idProofeAdhar: boolean;
  idProofeForOther: boolean;
  emergencyContactPerson: any;
  emergencyContactNumber: number;
  Relation: any;
  passportNumber: any; issueDate: any; expiryDate: any; placeOfIssue: any;
  pinCodeValue: any
  postOfficeValue: string;
  postofficeName: any
  talukValue: number;
  permanentTaluk: any;
  permanentPostOffice: any;
  countryNameValue: any;
  stateValueName: any;
  district: any;
  districtValueName: any;
  talukValueName: any;
  country: any;
  state: any;
  pinCode: any;
  parmanentCountryDetails: any;
  parmanentStateDetails: any;
  permanentDistrictValueDetail: any;
  parmanentCountry: any;
  parmanentState: any;
  permanentPincodeValidate: string;
  taluk: any;
  salaryObj: any = {};
  employeeId: any;
  displayName: any;
  firstName: any;
  middleName: any = "";
  lastName: any = "";
  isMobileVerified: number;
  isEmailVerified: number;
  firstNameValidate: any;
  employeeGeneralDetails: any = [];
  uplaodDocumentForm: UntypedFormGroup;
  userType: any
  isReadOnly: boolean;
  physicallyHandicapped: any; pfApplicable: any = 0; attendanceApplicable: any; lwfApplicable: any; esiApplicable: any; age: any;
  //bankdetails
  bankCode: any; bankAccountNo: any; ifscCode: any; effectiveFromDate: any; effectivetillDate: any; accountStatus: any; accountStatusList: any;
  //erdetails
  erCode: any; erDescription: any; fromDate: any; toDate: any; amount: any; erdObj: any = {}; erdArray: any = [];
  //market allowance
  allowancePerDay: any; matAllowObj: any = {}; matAllowArray: any = []; fixDeductionObj: any = {}; fixDeductionArray: any = [];
  familyDetailsObj: any = {}; educationDetailsObj: any = {}; jodDetailsInfoObj: any = {}; suspensionDetObj: any = {}; effectiveTillDate: any;
  //documents
  documentType: any; documentDetails: any = {}; documentDescription: any;
  arrayValue: string; decryptedArray: any;
  params: any;
  id: any; emplImageFileArray: any = [];
  personalId: any;
  bankId: any;
  erId: any;
  markettingId: any;
  fixedId: any;
  familyId: any;
  educationalId: any; HODItemForm: UntypedFormGroup;
  jobDetailsId: any;
  suspentionDetailId: any;
  feeDetailId: any;
  AuthorDetailId: any;
  CourseDetailId: any
  empGeneralId: any;
  webImageTototal: any;
  hideImageReciept: boolean = true;
  imageHide: boolean = true;
  cameraHide: boolean = false;
  imageCaptured: boolean = false;
  uplaodArray: any = [];
  permanentdistrictNameValue: any;
  postOffice: any;
  parmanentPincode: string | number;
  parmanentstate: any; currentPageNumber: number = 1
  relation: any; codeTypeToGenSC: any;
  modeOfPay: any;
  previousDepartment: any
  previousDesignation: any
  employCategory: any
  stdRegnId: any
  @ViewChild('leaveCategoryModalButton') leaveCategoryModalButton: ElementRef;
  @ViewChild('otpVerificationbutton') otpVerificationbutton: ElementRef;
  @ViewChild('otpVerificationbuttonDoc') otpVerificationbuttonDoc: ElementRef;
  constructor(private toastr: ToastrService, private datePipe: DatePipe, private modalService: NgbModal, private cdr: ChangeDetectorRef, private fb: UntypedFormBuilder, private renderer: Renderer2, private router: Router, private http: HttpClient, private activatedRouter: ActivatedRoute, private EncrDecr: EncrDecrService, private compressImage: CompressImageService,) {
    //constructor(private fb: FormBuilder, private router: Router, private http: HttpClient, private toastr: ToastrService,) {
    this.EmployeeForm = fb.group({
      idProofType: [''],
      firstName: ['', Validators.required],
      middleName: [''],
      lastName: ['', Validators.required],
      displayName: [''],
      employeeid: [''],
      employeeCode: [''],
      permanentTaluk: [''],
      employeeName: [''],
      previousEmpCode: [''],
      locationPosted: ['', Validators.required],
      gender: [''],
      biometricCode: [''],
      previousDepartment: [''],
      role: [''],
      employCategory: [''],
      stdRegnId: [''],
      previousDesignation: [''],
      bloodGroup: [''],
      dateOfBirth: [''],
      age: [''],
      maritalStatus: [''],
      motherTongue: [''],
      religion: [''],
      caste: [''],
      emergencyContactPerson: [''],
      emergencyContactNumber: [''],
      relation: [''],
      Relation: [''],
      contactNumber: ['', Validators.required],
      modeOfPay: ['', Validators.required],
      passportNumber: [''],
      issueDate: [''],
      expiryDate: [''],
      placeOfIssue: [''],
      employeeType: ['', null],
      userType: ['', null],
      createUser: ['', 0],
      permanentdistrict: [""],
      parmanentstate: [""],
      parmanentCountry: [""],
      pinCode: ["",],
      taluk: [""],
      district: [""],
      state: [""],
      country: [""],
      address: ["",],
      checkaddress: ["",],
      permanentAddress: [""],
      parmanentPincodeValue: [""],
      permanentPostOffice: [""],
      permanentTalukNameValue: [""],
      permanentdistrictNameValue: [""],
      parmanentstateNameValue: [""],
      parmanentCountryNameValue: [""],
      postOffice: [''],
      employeeGroup: ['', null],
      payCategory: ['', null],
      leaveCategory: [''],
      dateOfJoining: [new Date(), Validators.required],
      contractPeriod: ['', 0],
      contractExpiryDate: ['', null],
      probationaryExpiryDate: ['', null],
      probationPeriod: ['', null],
      actuallyConfirmation: ['', null],
      noticePeriod: ['', null],
      dateOfResignation: ['', null],
      dateOfLeaving: ['', null],
      noticeperiod: ['', null],
      currentDepartment: ['', null],
      currentDesignation: ['', null],
      totalCtc: [''],
      medicalCheckCategory: ['', null],
      medicalCheckStatus: ['', null],
      emailId: ['', Validators.email],
      panNumber: ['', null],
      exemptId: ['', null],
      uidNumber: ['', null],
      restrictedTo: ['', null],
      esiNumber: ['', null],
      pfNumber: ['', null],
      uanNumber: ['', null],
      idProofNo: [''],
    })
    this.ApplicationCodeForm = fb.group({
      names: ['', null],
      codes: ['', null],
    });






    // Replace this with your actual API endpoint
    const apiUrl = 'https://example.com/api';
    // const currentUrl = window.location.hostname;
    // console.log(currentUrl);

    // const payload = { url: currentUrl };
    window.onpopstate = function (event) {
      ($('#otpVerification') as any).modal('hide');
    };
    this.HODItemForm = fb.group({});

    this.uplaodDocumentForm = fb.group({
      documentType: [''],
      documentDescription: [''],
      file: new FormControl('', [Validators.required]),
      // fileSource: new FormControl('', [Validators.required])
    })

    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.employeeIDHide = false;
        this.getEmpDetails(this.id);
      }
      else {
        this.employeeIDHide = true;
      }
    })
    this.arrayValue = localStorage.getItem("employeeDetails");
    if (this.arrayValue) {
      this.decryptedArray = this.EncrDecr.get('123456$#@$^@1ERF', this.arrayValue);
      this.params = JSON.parse(this.decryptedArray);

      this.employeeCode = this.params['employeeCode']
      this.id = this.params['id']
      if (this.id) {

        this.getEmpDetails(this.id)
      }

    }
    else {
      this.leaveCategoryFlag = true;
    }
  }

  ngOnDestroy() {
    localStorage.removeItem('employeeDetails');
  }
  UserNameList = [];
  UserNameL = [];
  userObj = {};
  checkUserName(value) {
    // this.userObj['userName'] = this.userName;
    // this.userObj['mobileNumber'] = this.contactNumber;
    this.userObj['email'] = this.emailId;
    let temp = [];
    this.http.post(globals.EmployeeMaster.checkUserName, JSON.stringify(this.userObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
          this.emailId = ""

        }
      });
  }

  handlePageChange(e) {
    this.page = e
    this.currentPageNumber = e
    this.getdocList()
  }

  location: any
  reloadPage() {
    this.location.reload();
  }

  validateInput(event: any) {
    const allowedCharacters = /[0-9-]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (!allowedCharacters.test(inputChar)) {
      event.preventDefault();
    }
  }

  contractinvalid() {
    if (this.contractPeriod > 1100) {
      this.contractPeriod = "",
        Swal.fire({
          text: 'Maximum Contract Period Is 3 Years..!',
          icon: 'warning',
        });
    } else {
      return null
    }
  }

  probationinvalid() {
    if (this.probationPeriod > 190) {
      this.probationPeriod = "",
        Swal.fire({
          text: 'Maximum Probationary Period Is 6 Months..!',
          icon: 'warning',
        });
    } else {
      return null
    }
  }

  minCloseDate: any
  updateMinCloseDate() {
    if (this.BankDetails.effectiveFromDate) {
      const openDate = new Date(this.BankDetails.effectiveFromDate);
      openDate.setDate(openDate.getDate() + 1);
      this.minCloseDate = openDate.toISOString().split('T')[0];
    } else {
      this.minCloseDate = null;
    }
  }

  minchildCloseDate: any
  updateMinchildCloseDate() {
    if (this.childrenBankArray.effectiveFromDate) {
      const openDate = new Date(this.childrenBankArray.effectiveFromDate);
      openDate.setDate(openDate.getDate() + 1);
      this.minchildCloseDate = openDate.toISOString().split('T')[0];
    } else {
      this.minchildCloseDate = null;
    }
  }

  // validate input fields to get only number
  validateInputs(event: any) {
    const allowedCharacters = /[0-9.]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (!allowedCharacters.test(inputChar)) {
      event.preventDefault();
    }
  }


  clearFamDetails() {
    this.familyDetails = []
    this.childFamilyArray = []
    this.familyDetails.relationshipCode = ""
    this.familyDetails.maritalStatus = ""
    this.familyDetails.sex = ""
  }

  names: any
  codes: any
  resetSelect() {
    this.names = ""
    this.codes = ""
  }

  brandCodeObj: any = {}; totalCount: any;

  updateObject: any = {}; valueobj: any = {}
  submitCode(value) {

    if (!this.codeTypeToGenSC) {
      Swal.fire({
        text: "Please Select Relevant Field For Code Creation!",
        icon: "warning",
      });
      return;
    }

    this.valueobj = {}
    var status = $('#defalutStateId').prop('checked');
    if (status == true) {
      status = 1;
    } else {
      status = 0;
    }

    let codeType = "";

    if (this.codeTypeToGenSC === "G") {
      codeType = "gender"
    }
    else if (this.codeTypeToGenSC === "ET") {
      codeType = "employee_type"
    }
    else if (this.codeTypeToGenSC === "EG") {
      codeType = "employee_group"
    }
    else if (this.codeTypeToGenSC === "PG") {
      codeType = "pay_category"
    }
    else if (this.codeTypeToGenSC === "ED") {
      codeType = "employee_designation"
    }
    else if (this.codeTypeToGenSC === "samp") {
      codeType = "sample_recieved"
    }

    this.valueobj['organizationId'] = this.newArray.organizationId
    this.valueobj['institutionId'] = this.newArray.institutionId
    this.valueobj['groupId'] = this.newArray.groupId
    this.valueobj['defaultStatus'] = status;
    // this.valueobj['applicationCode'] = this.codes;
    this.valueobj['applicationCodeDesc'] = this.names;
    this.valueobj['codeType'] = codeType;
    this.valueobj['formCode'] = 'system-code';
    this.valueobj['userId'] = this.newArray.loginId;
    // this.valueobj['terminalId'] = 'R-07770';
    this.valueobj['codeId'] = this.codeTypeToGenSC;

    this.http.post(globals.EmployeeMaster.addApplicationCode, JSON.stringify(this.valueobj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == true) {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
          this.codes = "";
          this.names = "";
          status = ""
          return;
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
        }

        if (this.codeTypeToGenSC === "G") {
          this.getGenderList();
        }
        else if (this.codeTypeToGenSC === "ET") {
          this.getEmployeeType();
        }
        else if (this.codeTypeToGenSC === "EG") {
          this.getEmployeeGroup();
        }
        else if (this.codeTypeToGenSC === "PG") {
          // this.getPay();
        }
        else if (this.codeTypeToGenSC === "ED") {
          this.getDesignation();
        }
        else if (this.codeTypeToGenSC === "samp") {
          this.getYesNo();
        }


        this.closebutton.nativeElement.click();
        this.codes = "";
        this.names = "";

      }
    )

  }

  codeObj: any = {};
  checkAppCode(e) {

    this.codeObj['codeId'] = "G";
    this.codeObj['applicationCode'] = e.target.value;
    this.http.post(globals.EmployeeMaster.checkApplicationCode, JSON.stringify(this.codeObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == true) {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
          this.codes = "";
        } else {
          // Swal.fire({
          //   text: data['message'],
          //   icon: 'success'
          // });
        }

      }
    )
  }

  handleImageCapture(imageData: string): void {
    // Handle the captured image data
  }
  captureImage(): void {
    this.triggerObservable.next();
    this.imageCaptured = true;
  }
  retakeImage(): void {
    this.imageCaptured = false;
  }
  DocFileArray: any = []; fileDetails: any = {}; fileData: any;
  uploadPhoto(event: any): void {
    if (event.target.files && event.target.files[0]) {
      const fileData = event.target.files;
      if (fileData[0].size > 1000000) {
        Swal.fire({
          text: 'Image Size should not exceed 1Mb',
          icon: 'error'
        });
      } else {
        const loadFilePromises = [];
        for (let i = 0; i < fileData.length; i++) {
          let fileDetails: any = {};
          let TemFiles: any = [];
          const loadFilePromise = new Promise<void>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event: any) => {
              TemFiles.push(event.target.result);
              resolve();
            };
            reader.onerror = (error) => {
              reject(error);
            };
            reader.readAsDataURL(fileData[i]);
          });
          loadFilePromises.push(loadFilePromise);
          fileDetails['name'] = fileData[i].name;
          this.documentDescription = fileData[i].name;
          this.documentType = fileData[i].type;
          fileDetails['size'] = fileData[i].size;
          fileDetails['type'] = fileData[i].type;
          fileDetails['files'] = TemFiles;
          this.DocFileArray.push(fileDetails);
        }
        Promise.all(loadFilePromises).then(() => {
          this.uplaodArray = [
            ...this.DocFileArray,
            ...this.uplaodArray
          ];
          this.imageHide = false
          this.cameraHide = true
          this.webcamImage = this.DocFileArray[0].files[0];
          this.onClickUploadSubmit();
        }).catch((error) => {
        });
      }
    }
  }

  clearpic() {
    this.webcamImage = ['./assets/images/test.png']
    this.documentDesc = ""
    this.docType = ""
    this.fileClear = ""
  }

  uploadObj: any = {};
  documentDesc: any; docType: any
  onClickSubmitUpload() {
    if (this.documentDesc && this.docType) {
      let temp = {
        documentDesc: this.documentDesc,
        docType: this.docType,
      };
      Object.assign(this.uploadObj, temp);
      this.closebuttonDocUpload.nativeElement.click();
      this.documentDesc = "";
      this.docType = ""
    }
    else {
      Swal.fire({
        text: 'Please Choose the File..!',
        icon: 'error'
      });
    }
  }
  OTPVerifyDoc: any;
  checkDataValue: any;
  onclickVerify() {
    this.showCheck = 0
    this.documentVerified = 0;
    let list = {
      'organizationId': this.organisationId,
      'groupId': this.groupId,
      'institutionId': this.institutionId,
      'employeeCode': this.employeeCode
    }
    this.http.post(globals.EmployeeMaster.verifyDoc, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          this.otpVerificationbuttonDoc.nativeElement.click()
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
        this.documentVerified = 0;
      }
    )
  }

  onDateOfBirthChange(e) {
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    const ageTime = today.getTime() - birthDate.getTime();
    const ageDate = new Date(ageTime);
    this.age = Math.abs(ageDate.getUTCFullYear() - 1970);

    // Clear age and dateOfBirth together
    this.EmployeeForm.patchValue({
      age: this.age,
      dateOfBirth: this.dateOfBirth
    });

    if (birthDate.getFullYear().toString().length === 4) {
      if (this.age > 123) {
        Swal.fire({
          text: 'Please Check The Age',
          icon: 'warning'
        });
        // Clear age and dateOfBirth together
        this.EmployeeForm.patchValue({
          age: '',
          dateOfBirth: ''
        });
        return;
      }
    }

    if (this.userType === 'R0002') {
      if (this.age < 18) {
        // Clear age and dateOfBirth together
        this.EmployeeForm.patchValue({
          age: '',
          dateOfBirth: ''
        });
        this.toastr.error("Please Check Age");
        return;
      }
    }
  }



  onChangeDateOfJoining(e) {
    if (e) {
      const birthDate = new Date(this.dateOfJoining);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        Swal.fire({
          text: 'Please Check Date Of Joining',
          icon: 'warning'
        });
        this.dateOfJoining = '';
        return;
      }
    }
  }

  onChangeActualConfirmation(e) {
    if (e) {
      const birthDate = new Date(this.actuallyConfirmation);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        Swal.fire({
          text: 'Please Check Date Actual Confirmation',
          icon: 'warning'
        });
        this.actuallyConfirmation = '';
        return;
      }
    }
  }

  onChangeDateOfResignation(e) {
    if (e) {
      const birthDate = new Date(this.dateOfResignation);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        Swal.fire({
          text: 'Please Check Date Of Resignation',
          icon: 'warning'
        });
        this.dateOfResignation = '';
        return;
      }
    }
  }

  onChangeDateOfLeaving(e) {
    if (e) {
      const birthDate = new Date(this.dateOfLeaving);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        Swal.fire({
          text: 'Please Check Date Of Leaving',
          icon: 'warning'
        });
        this.dateOfLeaving = '';
        return;
      }
    }
  }

  onChangeExpiryDate(e) {
    if (e) {
      const birthDate = new Date(this.expiryDate);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        Swal.fire({
          text: 'Please Check Expiry Date',
          icon: 'warning'
        });
        this.expiryDate = '';
        return;
      }
    }
  }

  onChangeSuspensionDate(e) {
    if (e) {
      const birthDate = new Date(this.SuspensionDetails.suspensionDate);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        this.SuspensionDetails.noOfDays = null
        Swal.fire({
          text: 'Please Check Suspension Date',
          icon: 'warning'
        });
        this.SuspensionDetails.suspensionDate = '';
        return;
      }
    }
  }

  onChangeRevokeDate(e) {
    if (e) {
      const birthDate = new Date(this.SuspensionDetails.revokeDate);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        this.SuspensionDetails.noOfDays = null
        Swal.fire({
          text: 'Please Check Revoke Date',
          icon: 'warning'
        });
        this.SuspensionDetails.revokeDate = '';
        return;
      }
    }
  }

  invalidAge() {
    if (this.userType == "R0001") {
      return null
    }
    else if (this.age < 18) {
      this.dateOfBirth = ""
      this.age = ""
      Swal.fire({
        text: 'Minimum Age is 18',
        icon: 'warning'
      });
      return true
    }
    else {
      return null
    }
  }


  onclickVerifyClose() {
    this.showCheck = 0;
    this.checkDataValue = "";
  }

  showCheck: any = 0;
  checkStatus(e) {
    if (e.target.checked == true) {
      this.showCheck = 1
    } else {
      this.showCheck = 0
    }
  }

  onClickVerifyDocSubmit() {
    if (!this.OTPVerifyDoc) {
      Swal.fire({
        text: "Please Enter OTP sent to your registered Email Id",
        icon: 'warning'
      })
    } else {
      let list = {
        'organizationId': this.organisationId,
        'groupId': this.groupId,
        'institutionId': this.institutionId,
        'employeeCode': this.employeeCode,
        'verificationOtp': this.OTPVerifyDoc
      }
      this.http.post(globals.EmployeeMaster.submitDocOTP, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            })
            this.documentVerified = 1;
            this.closebuttonVerifyDoc.nativeElement.click()
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            })
          }
        }
      )
    }


  }

  loading: boolean
  deleteObj: any = {}
  deletedocument(data, i) {
    this.deleteObj['id'] = data.id
    this.deleteObj['employeeId'] = this.employeeid
    this.deleteObj['userId'] = this.newArray.loginId
    // this.deleteObj['page'] = this.page
    this.loading = true
    this.http.post(globals.EmployeeMaster.DeleteDocs, JSON.stringify(this.deleteObj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
          this.employeelistArray.splice(i, 1)
          this.getdocList()
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
            // iconHtml: '<img src="./../../../assets/images/loading/browser.png"></img>',
          })
        }
      }, (error) => {
        this.loading = false;
        Swal.fire(
          {
            text: 'something went wrong',
            iconHtml: '<img src="./../../../assets/images/loading/browser.png"></img>',
          }
        );
      }
    );

  }

  // getPacakgetab() {
  //   this.hideFeelink = false
  //   this.hideEditFeelink = true
  // }

  // viewPackage() {
  //   this.hideFeelink = true
  //   this.hideEditFeelink = false
  // }

  stuIsActive: any
  isDeleted: any
  isActive: any
  inactiveFeelink() {
    // if (e.target.checked == true) {
    //   this.isActive = 1
    //   this.isDeleted = 0
    // } else {
    //   this.isActive = 0
    //   this.isDeleted = 1
    // }
    let unlinkFee = {
      isActive: 0,
      isDeleted: 1,
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      packageCode: this.stuPackageCode,
      studentId: this.stustudentId
    }
    this.http.post(globals.EmployeeMaster.feePackageUnlink, JSON.stringify(unlinkFee), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data["error"] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          this.getEmpDetails(this.id)
          this.packageCode = null
          this.stufeeacademicYear = null
          this.startMonth = null
          this.totalOfLinkedPackage = 0
          this.paymentOption = null
          this.linkedPackageDetailArray = []
          this.hideFeelink = false
          this.hideEditFeelink = true
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
          this.hideFeelink = true
          this.hideEditFeelink = false
        }
      }
    )
  }

  // document type
  document: any = []; documentTypeArray: any = [];
  documObj: any = {}
  getDocumentType() {
    let temp = [];
    this.documObj['organizationId'] = this.newArray.organizationId
    this.documObj['groupId'] = this.newArray.groupId
    this.documObj['institutionId'] = this.newArray.institutionId
    this.documObj['codeId'] = "DOC"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.documObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.document = data['result'];

        this.document.forEach(element => {
          if (element.applicationCode != null && element.applicationCodeDesc != null) {
            temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
          }
        });
        this.documentTypeArray = temp;

      })
  }

  docObj: any = {}; size: any
  onClickUploadDocSubmit() {
    this.uplaodArray = [];
    let temp = {
      documentDesc: this.documentDescription,
      flieType: this.documentType,
      // size: this.size
    }
    this.uplaodArray = [
      ...this.DocFileArray,
      ...this.uplaodArray
    ]

    // if (!this.docName) {
    //   Swal.fire({
    //     text: 'Please Select Document Name..!',
    //     icon: 'error'
    //   });
    // }
    if (this.uplaodArray.length == null || this.uplaodArray.length == undefined || this.uplaodArray.length == 0) {
      Swal.fire({
        text: 'Please Upload Document..!',
        icon: 'error'
      });
      return;
    }
    else {
      if (this.uploadNew == 1) {
        this.docObj['uploadNew'] = this.uploadNew;
      }
      this.docObj['organizationId'] = this.newArray.organizationId
      this.docObj['institutionId'] = this.newArray.institutionId
      this.docObj['groupId'] = this.newArray.groupId
      this.docObj['userId'] = this.newArray.loginId;
      this.docObj['employeeCode'] = this.employeeid;
      this.docObj['documentName'] = this.docName;
      this.docObj['childrens'] = this.uplaodArray;
      this.docObj['formCode'] = "PG0001";
      this.http.post(globals.EmployeeMaster.createDoc, JSON.stringify(this.docObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.documentType = "";
            this.documentDescription = "";
            this.fileData = "";
            this.docObj = {};
            this.uploadNew = 0;
            this.DocFileArray = [];
            this.fileDetails = {};
            // Reset the file input element
            const fileInput: HTMLInputElement = document.getElementById('file') as HTMLInputElement;
            fileInput.value = '';
            this.documentType = ""
            this.documentDescription = ""
            this.uplaodArray = ""
            this.docName = null;
            this.closebuttonDocUpload.nativeElement.click();
            this.getdocList()
          }
          else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        });
    }
  }
  file: any;
  clickUpload() {
    this.checkExistingDoc();
    this.uploadNew = 0;
    this.file = ''
    this.documentType = ""
    this.documentDescription = ""
    this.uplaodArray = ""
    this.documentDesc = ""
    this.fileData = "";
    this.DocFileArray = [];
    this.fileDetails = {};
    this.uplaodDocumentForm.get('file').setValue('');
    this.fileDetails['documentDesc'] = "";
    this.documentDescription = "";
    // this.fileDetails['size'] = "";
    this.fileDetails['fileType'] = "";
    this.documentType = "";
    this.fileDetails['filePath'] = "";
    // Reset the file input element
    const fileInput: HTMLInputElement = document.getElementById('file') as HTMLInputElement;
    fileInput.value = '';
  }

  emplistObj = {}; page: number = 1
  employeelistArray: any = {};
  getdocList() {
    this.emplistObj["institutionId"] = this.newArray.institutionId
    this.emplistObj["organizationId"] = this.newArray.organizationId
    this.emplistObj["groupId"] = this.newArray.groupId
    this.emplistObj["employeeId"] = this.employeeid
    this.emplistObj["userId"] = this.newArray.loginId
    this.emplistObj["page"] = this.page
    if (this.employeeid && this.institutionId) {
      this.http.post(globals.EmployeeMaster.listDoc, JSON.stringify(this.emplistObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            this.employeelistArray = data['result'];
            this.totalCount = data['pageCount'];
            let limit = 10;
            for (let j = 0; j < this.employeelistArray.length; j++) {
              let offSet = (this.page - 1) * limit;
              this.employeelistArray[j].slNo = offSet + 1 + j;
            }
            this.loading = false;
          }
          else if (data['error'] == true) {
            Swal.fire({
              text: data['message'],
              icon: 'error'
              // iconHtml: '<img src="./../../../assets/images/loading/browser.png"></img>',
            })
          }
        });
    }
  }

  DocArray: any = [];
  uploadPic(event: any): void {
    if (event.target.files && event.target.files[0]) {
      const fileData = event.target.files;
      if (fileData[0].size > 1000000) {
        Swal.fire({
          text: 'Image Size should not exceed 1Mb',
          icon: 'error'
        });
      } else {
        const loadFilePromises = [];
        for (let i = 0; i < fileData.length; i++) {
          let fileDetails: any = {};
          let TemFiles: any = [];
          const loadFilePromise = new Promise<void>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event: any) => {
              TemFiles.push(event.target.result);
              resolve();
            };
            reader.onerror = (error) => {
              reject(error);
            };
            reader.readAsDataURL(fileData[i]);
          });
          loadFilePromises.push(loadFilePromise);
          fileDetails['name'] = fileData[i].name;
          this.documentDescription = fileData[i].name;
          this.documentType = fileData[i].type;
          this.docType = this.documentType
          this.documentDesc = this.documentDescription
          fileDetails['size'] = fileData[i].size;
          fileDetails['type'] = fileData[i].type;
          fileDetails['files'] = TemFiles;
          this.DocArray = []
          this.DocArray.push(fileDetails);
        }
        Promise.all(loadFilePromises).then(() => {
          this.uplaodArray = [
            ...this.DocArray,
            ...this.uplaodArray
          ];
          this.imageHide = false;
          this.cameraHide = true;
          this.webcamImage = this.DocArray[0].files[0];
          //this.onClickSubmitUpload();
        }).catch((error) => {
        });
      }
    }
  }

  onClickUplaod() {
    this.DocFileArray = [];
    this.documentType = '';
    this.documentDescription = '';

    this.fileDetails = {
      name: '',
      size: '',
      type: '',
      files: ''
    };
  }






  capturePicture(): void {

    // WebcamUtil.getAvailableVideoInputs()
    // .then((mediaDevices: MediaDeviceInfo[]) => {
    // Use the first available video input device
    // const deviceId = mediaDevices[0].deviceId;

    // this.webcam.changeDevice(deviceId);
    // this.webcam.capture()
    // .then((webcamImage: WebcamImage) => {
    // The captured image will be available here
    // this.webcamImage = webcamImage;
    // })
    // .catch((error: any) => {
    // Handle error if capturing the image fails
    // console.error('Error capturing webcam image:', error);
    // });
    // })
    // .catch((error: any) => {
    // Handle error if getting available video inputs fails
    // console.error('Error getting available video inputs:', error);
    // });
  }

  employeeGroupList: any = []; CompleteSideDetails: any = []; formCodeDetails: any;
  ngOnInit(): void {
    this.newArray = globals.fetchDataFromLocalStore();
    this.onSuspensionDateChange()
    this.setminRevokeDate()
    this.getAcademicYear()
    this.employeeType = null;
    this.getEmployeeCategory()
    this.sectionlist()
    this.subjectlist()
    this.semesterlist()
    this.classlist()
    this.courselist()
    this.departList()
    this.oldEmployeeHide = true;
    this.getRoleType()
    this.oldDesignationHide = true;
    this.oldDepartmentHide = true;
    this.getBloodGroupList();
    this.getReligionList();
    this.getGenderList();
    this.getCasteList();
    this.getRelationList();
    this.BankDetails = {};
    this.childrenBankArray = [];
    this.childrenErArray = [];
    this.ERDetails = {};
    this.childrenAllowanceArray = [];
    this.AllowanceDetails = {};
    this.familyDetails = {};
    this.childFamilyArray = [];
    this.EducationDetails = {};
    this.childEduArray = [];
    this.childJobArray = [];
    this.JobInfo = {};
    this.childSuspArray = [];
    this.childauthArray = [];
    this.SuspensionDetails = {};
    this.getMaritalStatusList();
    this.getIDProofNumberList();
    this.getDesignation();
    // this.getPay();
    this.getEmployeeGroup();
    this.getEmployeeType();
    this.getBankCode();
    // this.getERCode();
    //this.getEmployeeDetails();
    this.getEduCode();
    this.getDisciplineCode();
    this.getMotherTongueList();
    this.getLocationDetails();
    this.getAuthorTypeList();
    this.levelGetAuthorTypeList();
    this.getRolesList();
    this.getdocList();
    this.getDocumentType();
    this.getusername("");
    this.getYesNo();
    this.getModeOfPay();
    this.getGraduationFromSystemCode();
    this.getDepatmentFromSystemCode();
    this.getCourseFromSystemCode();
    this.getStreamFromSystemCode();
    this.getClassFromSystemCode();
    this.getSemesterfromSystemCode();
    this.getSectionFromSYstemCode();
    this.getSubjectFromSystemCode();


    // this.CompleteSideDetails = JSON.parse(localStorage.getItem("formCodePage"));
    // for (let i = 0; i < this.CompleteSideDetails.length; i++) {
    //   for (let j = 0; j < this.CompleteSideDetails[i].PageList.length; j++) {
    //     if (this.CompleteSideDetails[i].PageList[j].pageLink == "/hr-and-payroll-management/add-employee") {
    //       "PG0001" = this.CompleteSideDetails[i].PageList[j].formCode;

    //     }
    //   }
    // }
    this.gettestList();
    this.employeeGroupList = [
      {
        id: 100,
        text: "employee Group"
      },
      {
        id: 200,
        text: "employee Group2"
      }
    ]

  }

  options: DatepickerOptions = {
    minYear: getYear(new Date()) - 121, // minimum available and selectable year
    maxYear: getYear(new Date()),
    // maxDate: getDate(new Date()), // maximum available and selectable year
    placeholder: "Select Date Of Birth", // placeholder in case date model is null | undefined, example: 'Please pick a date'
    format: "LLLL do yyyy", // date format to display in input
    formatTitle: "LLLL yyyy",
    formatDays: "EEEEE",
    firstCalendarDay: 0, // 0 - Sunday, 1 - Monday
    // locale: locale, // date-fns locale
    position: "bottom",
    inputClass: "", // custom input CSS class to be applied
    calendarClass: "datepicker-default", // custom datepicker calendar CSS class to be applied
    scrollBarColor: "#dfe3e9", // in case you customize you theme, here you define scroll bar color
    // keyboardEvents: true // enable keyboard events
  };

  activeEmplolyeeRejoining: boolean;
  InactiveStuFeeLink: boolean = true;
  oldEmployeeHide: boolean;
  oldDepartmentHide: boolean;
  oldDesignationHide: boolean;
  createUser: any

  UploadEmplPh() {
    var formData = new FormData();
    var file = $("#RateCardFile").prop("files");

    this.http.post(globals.EmployeeMaster.uploadratecard, formData).subscribe(
      data => {
        if (data['status'] == "false") {
          $("#RateCardFile").val('');
          $(".noFile").text('');
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
        }
      })


  }
  uploadObject: any = {};

  onClickUploadSubmit() {
    if (this.documentDescription && this.documentType) {
      let temp = {
        documentDescription: this.documentDescription,
        documentType: this.documentType,
      };
      Object.assign(this.uploadObject, temp);
      this.closebuttonUpload.nativeElement.click();
    }
    else {
      Swal.fire({
        text: 'Please Choose the File..!',
        icon: 'error'
      });
    }
  }

  employeeReJoining: any
  editemployeeReJoining(e) {
    this.employeeReJoining = e.target.checked
    if (e.target.checked) {
      this.oldEmployeeHide = false;
      this.oldDepartmentHide = false;
      this.oldDesignationHide = false
      this.employeeReJoining = 1;
    } else {
      this.oldEmployeeHide = true;
      this.oldDepartmentHide = true;
      this.oldDesignationHide = true;
      this.employeeReJoining = 0;
    }
  }

  /**
   * clearing course details
   */
  clearCourse() {
    this.tutorDetails = []
    this.tutorchildArray = []
  }

  /**
   * adding tutor link line items
   */
  tutorDetails: any = {}
  tutorchildArray: any = []
  addtutorItems() {
    if (this.tutorDetails.courseCode && this.tutorDetails.year && this.tutorDetails.academicYear && this.tutorDetails.graduationType && this.tutorDetails.streamCode
      && this.tutorDetails.semester && this.tutorDetails.subjectCode && this.tutorDetails.departmentCode && this.tutorDetails.section) {
      for (let i = 0; i < this.tutorchildArray.length; i++) {
        if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear &&
          this.tutorchildArray[i].graduationType == this.tutorDetails.graduationType &&
          this.tutorchildArray[i].departmentCode == this.tutorDetails.departmentCode &&
          this.tutorchildArray[i].courseCode == this.tutorDetails.courseCode &&
          this.tutorchildArray[i].streamCode == this.tutorDetails.streamCode &&
          this.tutorchildArray[i].year == this.tutorDetails.year &&
          this.tutorchildArray[i].semester == this.tutorDetails.semester &&
          this.tutorchildArray[i].section == this.tutorDetails.section &&
          this.tutorchildArray[i].subjectCode == this.tutorDetails.subjectCode) {
          Swal.fire({
            text: 'Same combinations not allowed..!',
            icon: 'warning'
          });
          return;
          Swal.fire({
            text: 'Same combinations not allowed..!',
            icon: 'warning'
          });
          return;
        }
      }
      if (this.userType == "R0001") {
        this.tutorDetails = {
          courseCode: this.tutorDetails.courseCode,
          year: this.tutorDetails.year,
          graduationType: this.tutorDetails.graduationType,
          academicYear: this.tutorDetails.academicYear,
          streamCode: this.tutorDetails.streamCode,
          semester: this.tutorDetails.semester,
          subjectCode: this.tutorDetails.subjectCode,
          departmentCode: this.tutorDetails.departmentCode,
          section: this.tutorDetails.section,
          studentId: this.stdRegnId,
        }
      }
      this.tutorchildArray.push(this.tutorDetails);
      this.tutorDetails = {};
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Fields..!',
        icon: 'warning'
      });
    }
  }

  /**
   * removing tutour link line items
   * @param i 
   */

  removetutorItems(i, data) {
    Swal.fire({
      title: "Are you sure you want to delete",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ok",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        if (!data.id) {
          this.tutorchildArray.splice(i, 1);
        } else {
          let tempFamily
          if (this.userType == "R0001") {
            tempFamily = {
              organizationId: this.newArray.organizationId,
              groupId: this.newArray.groupId,
              institutionId: this.newArray.institutionId,
              studentId: this.stdRegnId,
              userType: this.userType,
              id: data.id,
              isActive: 0,
              isDeleted: 1,
              serialNumber: data.serialNumber
            }
          }
          if (this.userType == "R0002") {
            tempFamily = {
              organizationId: this.newArray.organizationId,
              groupId: this.newArray.groupId,
              institutionId: this.newArray.institutionId,
              employeeId: this.employeeid,
              userType: this.userType,
              id: data.id,
              isActive: 0,
              isDeleted: 1,
              serialNumber: data.serialNumber
            }
          }

          this.http.post(globals.EmployeeMaster.deactiveLinkedCourse, JSON.stringify(tempFamily), { headers: globals.HeaderValue1 }).subscribe(
            data => {
              if (data['error'] == false) {
                Swal.fire({
                  text: data['message'],
                  icon: 'success'
                });
                this.tutorchildArray.splice(i, 1);
              }
            })
        }
      }
      if (result.dismiss === Swal.DismissReason.cancel) {

      }
    })

  }

  /**
 * getting course list from system codes
 */

  courseValue: any = []; courseList: any = [];
  courseObj: any = {}
  courselist() {
    let temp = [];
    this.courseObj['organizationId'] = this.newArray.organizationId
    this.courseObj['groupId'] = this.newArray.groupId
    this.courseObj['institutionId'] = this.newArray.institutionId
    this.courseObj['codeId'] = "CR"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.courseObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.courseValue = data['result'];
          if (this.courseValue.length > 0) {
            this.courseValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.courseList = temp;
          }
        }
      }
    )
  }

  checkExistingDocObj: any = {}
  uploadNew: number = 0;
  checkExistingDoc() {
    this.checkExistingDocObj['organizationId'] = this.newArray.organizationId,
      this.checkExistingDocObj['groupId'] = this.newArray.groupId,
      this.checkExistingDocObj['institutionId'] = this.newArray.institutionId,
      this.checkExistingDocObj['employeeCode'] = this.employeeid,
      this.checkExistingDocObj['docName'] = this.docName,
      this.http.post(globals.EmployeeMaster.checkExistingDoc, JSON.stringify(this.checkExistingDocObj), { headers: globals.HeaderValue1 }).subscribe(
        (data: { result: any }) => {
          if (data['error'] == false) {
            this.openModal();
          }
          else if (data['error'] == true) {
            Swal.fire({
              title: data['message'],
              icon: 'warning',
              text: "Do You Want To Upload again?",
              showCancelButton: true,
              confirmButtonText: "Yes",
              cancelButtonText: "Cancel",
              allowOutsideClick: false,
            }).then((result) => {
              if (result.isConfirmed) {
                // User pressed 'Yes'
                this.uploadNew = 1;
              }
              else if (result.dismiss === Swal.DismissReason.cancel) {
                this.uploadNew = 0;
                this.closebuttonDocUpload.nativeElement.click();
                // User pressed 'Cancel' or closed the modal
                // You can handle this case if needed
              }
            });
          }
        }
      )
  }

  openModal() {
    // Specify modal options if needed
    const modalOptions: NgbModalOptions = {
      backdrop: 'static', // Prevent closing the modal by clicking outside
      keyboard: false // Prevent closing the modal with the keyboard
    };

    // Open the modal using NgbModal service
    this.modalService.open(modalOptions);
  }


  /**
 * getting class list from system codes
 */

  classValue: any = []; classList: any = [];
  classObj: any = {}
  classlist() {
    let temp = [];
    this.classObj['organizationId'] = this.newArray.organizationId
    this.classObj['groupId'] = this.newArray.groupId
    this.classObj['institutionId'] = this.newArray.institutionId
    this.classObj['codeId'] = "CLS"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.classObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.classValue = data['result'];
          if (this.classValue.length > 0) {
            this.classValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.classList = temp;
          }
        }
      }
    )
  }

  /**
* getting semester list from system codes
*/

  semesterValue: any = []; semesterList: any = [];
  semesterObj: any = {}
  semesterlist() {
    let temp = [];
    this.semesterObj['organizationId'] = this.newArray.organizationId
    this.semesterObj['groupId'] = this.newArray.groupId
    this.semesterObj['institutionId'] = this.newArray.institutionId
    this.semesterObj['codeId'] = "SEM"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.semesterObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.semesterValue = data['result'];
          if (this.semesterValue.length > 0) {
            this.semesterValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.semesterList = temp;
          }
        }
      }
    )
  }

  /**
  * getting subject list from system codes
  */

  subjectValue: any = []; subjectList: any = [];
  subjectObj: any = {}
  subjectlist() {
    let temp = [];
    this.subjectObj['organizationId'] = this.newArray.organizationId
    this.subjectObj['groupId'] = this.newArray.groupId
    this.subjectObj['institutionId'] = this.newArray.institutionId
    this.subjectObj['codeId'] = "SUB"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.subjectObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.subjectValue = data['result'];
          if (this.subjectValue.length > 0) {
            this.subjectValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.subjectList = temp;
          }
        }
      }
    )
  }


  /**
  * getting section list from system codes
  */

  sectionValue: any = []; sectionList: any = [];
  sectionObj: any = {}
  sectionlist() {
    let temp = [];
    this.sectionObj['organizationId'] = this.newArray.organizationId
    this.sectionObj['groupId'] = this.newArray.groupId
    this.sectionObj['institutionId'] = this.newArray.institutionId
    this.sectionObj['codeId'] = "SC"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.sectionObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.sectionValue = data['result'];
          if (this.sectionValue.length > 0) {
            this.sectionValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.sectionList = temp;
          }
        }
      }
    )
  }


  // get probation expiry date 

  onNumberOfDaysChange() {
    const dateOfJoining = new Date(this.dateOfJoining);
    const numberOfMilliseconds = this.probationPeriod * 24 * 60 * 60 * 1000;
    const date = new Date(dateOfJoining.getTime() + numberOfMilliseconds);
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    this.probationaryExpiryDate = this.datePipe.transform(date, 'dd-MM-yyyy', 'en-US');
    const probationExpiryDate = new Date(this.probationaryExpiryDate);

    // Calculate the Actual Confirmation Date as one day after Probationary Expiry Date
    const actualConfirmationDate = new Date(probationExpiryDate.getTime() + 24 * 60 * 60 * 1000);

    // Use a date pipe to format the date as 'yyyy-MM-dd'
    this.actuallyConfirmation = this.datePipe.transform(actualConfirmationDate, 'dd-MM-yyyy', 'en-US');
  }

  // get contract expiry date 

  onNoOfDaysChange() {
    if (this.SuspensionDetails.noOfDays && this.SuspensionDetails.noOfDays.length === 1) {
      // If only the second digit is cleared, update revoke date to suspension date
      this.SuspensionDetails.revokeDate = this.SuspensionDetails.suspensionDate;
    }
    const dateOfJoining = new Date(this.dateOfJoining);
    const numberOfMilliseconds = this.contractPeriod * 24 * 60 * 60 * 1000;
    const date = new Date(dateOfJoining.getTime() + numberOfMilliseconds);
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    this.contractExpiryDate = this.datePipe.transform(date, 'dd-MM-yyyy', 'en-US');

    const contractExpiryDate = new Date(this.contractExpiryDate);

    // Calculate the Actual Confirmation Date as one day after Probationary Expiry Date
    const actualConfirmationDate = new Date(contractExpiryDate.getTime() + 24 * 60 * 60 * 1000);

    // Use a date pipe to format the date as 'yyyy-MM-dd'
    this.actuallyConfirmation = this.datePipe.transform(actualConfirmationDate, 'dd-MM-yyyy', 'en-US');
  }


  // location API 
  locationList: any = []
  locationObj: any = {}
  locationBusiness: any
  getLocationDetails() {
    let temp1 = []
    this.locationObj['organizationId'] = this.newArray.organizationId
    this.locationObj['groupId'] = this.newArray.groupId
    this.http.post(globals.InstitutionStructure.listOfAllInstitution, JSON.stringify(this.locationObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        data['result'].forEach(element => {
          temp1.push({ id: element.institutionCode, text: element.institutionName })
        });
        this.locationList = temp1;
      }
    )
  }

  validateEmergencyNumber() {
    if (this.emergencyContactNumber < 10) {
      this.emergencyContactNumber = null
      this.toastr.error("Please enter valid emergency contact number")
    }
  }

  locationChange(ev) {
    this.locationList.forEach(el => {
      if (el.text == ev) {
        this.locationBusiness = el.locationBusiness
      }
    });
    this.getdocList()

  }
  // Get by id details API Integration
  userActiveStatus: any
  organisationId: any;
  groupId: any;
  institutionId: any;
  getDetailsList: any = [];
  detailOBj: any = {}
  getEmpDetails(id) {
    this.detailOBj['id'] = id
    this.http.post(globals.EmployeeMaster.getById, JSON.stringify(this.detailOBj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.getDetailsList = data['result'];
        this.isReadOnly = true
        this.employeeCode = this.getDetailsList['employeeCode']
        this.employeeid = this.getDetailsList['employeeId']
        this.stdRegnId = this.getDetailsList['stdRegnId']
        this.employCategory = this.getDetailsList['employCategory']
        this.userType = this.getDetailsList['userType']
        this.employeeName = this.getDetailsList['displayName']
        this.displayName = this.getDetailsList['displayName']
        this.firstName = this.getDetailsList['firstName']
        this.middleName = this.getDetailsList['middleName']
        this.lastName = this.getDetailsList['lastName']
        this.emailId = this.getDetailsList['emailId']
        this.contactNumber = this.getDetailsList['mobileNumber']
        this.locationPosted = this.getDetailsList['locationPosted']
        this.createUser = this.getDetailsList['userActiveStaus']
        this.userActiveStatus = this.getDetailsList['createUser']
        this.getLocationDetails();
        this.locationChange(this.locationPosted);
        this.biometricCode = this.getDetailsList['biometricCode']
        if (this.getDetailsList['previousEmpCode']) {
          this.employeeReJoining = true
          this.activeEmplolyeeRejoining = true
          this.oldEmployeeHide = false;
          this.oldDepartmentHide = false;
          this.oldDesignationHide = false
        }
        else {
          this.employeeReJoining = false
          this.activeEmplolyeeRejoining = false
          this.oldEmployeeHide = true;
          this.oldDepartmentHide = true;
          this.oldDesignationHide = true
        }
        this.previousEmpCode = this.getDetailsList['previousEmpCode']
        this.previousDesignation = this.getDetailsList['previousDesignation']
        this.previousDepartment = this.getDetailsList['previousDepartment']
        this.totalCtc = this.getDetailsList['totalCtc']
        this.employeeType = this.getDetailsList['employmentType']
        this.employeeGroup = this.getDetailsList['employeeGroup']
        this.organisationId = this.getDetailsList['organizationId']
        this.groupId = this.getDetailsList['groupId']
        this.institutionId = this.getDetailsList['institutionId']
        this.documentVerified = this.getDetailsList['documentVerified']
        this.payCategory = this.getDetailsList['payCategory']
        this.isMobileVerified = this.getDetailsList['isMobileVerified']
        this.isEmailVerified = this.getDetailsList['isEmailVerified']
        this.webcamImage = this.getDetailsList["employeeImage"];
        //this.webcamImage = this.getDetailsList?.fileDetails[0]?.files ?? "";
        this.webImageTototal = this.webcamImage ? this.webcamImage : "";
        if (this.webImageTototal == null) {

          this.hideImageReciept = true;
        } else {
          this.hideImageReciept = false;
        }
        if (this.webcamImage) {

          this.imageHide = false;
          this.cameraHide = true;
        } else {
          this.imageHide = true;
          this.cameraHide = false;
        }

        this.leaveCategory = this.getDetailsList['leaveCategory']
        setTimeout(() => {
          this.leaveCategoryFlag = true;
        }, 1)
        this.dateOfJoining = moment(this.getDetailsList['dateOfJoining']).format('YYYY-MM-DD')
        this.gender = this.getDetailsList['sex']
        this.empGeneralId = this.getDetailsList['id']
        this.contractPeriod = Number(this.getDetailsList['contractPeriod'])
        this.probationPeriod = this.getDetailsList['probationPeriod']
        this.contractExpiryDate = (moment(this.getDetailsList['contractExpiryDate']).format('YYYY-MM-DD')) ? this.getDetailsList['contractExpiryDate'] : ""
        this.probationaryExpiryDate = (moment(this.getDetailsList['probationaryExpiryDate']).format('YYYY-MM-DD')) ? this.getDetailsList['probationaryExpiryDate'] : ""
        this.actuallyConfirmation = moment(this.getDetailsList['actuallyConfirmation']).format('YYYY-MM-DD')
        this.noticePeriod = this.getDetailsList['noticePeriod']
        this.dateOfResignation = moment(this.getDetailsList['dateOfResignation']).format('YYYY-MM-DD')
        this.dateOfLeaving = moment(this.getDetailsList['dateOfLeaving']).format('YYYY-MM-DD')
        this.noticeperiod = this.getDetailsList['noticeperiod']
        this.currentDepartment = this.getDetailsList['currentDepartment']
        this.currentDesignation = this.getDetailsList['currentDesignation']
        this.medicalCheckCategory = this.getDetailsList['medicalCheckCategory']
        this.medicalCheckStatus = this.getDetailsList['medicalCheckStatus']
        this.physicallyHandicapped = this.getDetailsList['physicallyHandicapped']
        this.attendanceApplicable = this.getDetailsList['attendanceApplicable']
        this.esiApplicable = this.getDetailsList['esiApplicable']
        this.lwfApplicable = this.getDetailsList['lwfApplicable']
        this.pfApplicable = this.getDetailsList['pfApplicable']
        if (this.pfApplicable == 1) {
          this.activepfApplicable = true
        } else {
          this.activepfApplicable = false
        }
        if (this.physicallyHandicapped == 1) {
          this.activephysicallyHandicapped = true
        } else {
          this.activephysicallyHandicapped = false
        }
        if (this.attendanceApplicable == 1) {
          this.activeattendanceApplicable = true
        } else {
          this.activeattendanceApplicable = false
        }
        if (this.esiApplicable == 1) {
          this.activeEsiApplicable = true
        } else {
          this.activeEsiApplicable = false
        }
        if (this.lwfApplicable == 1) {
          this.activeLwfApplicable = true
        } else {
          this.activeLwfApplicable = false
        }
        this.pfNumber = this.getDetailsList['pfNumber']
        this.uanNumber = this.getDetailsList['uanNumber']
        this.restrictedTo = this.getDetailsList['pfRestrictedTo']
        this.panNumber = this.getDetailsList['panNumber']
        this.esiNumber = this.getDetailsList['esiNumber']
        this.idProofType = this.getDetailsList['idProofType']
        this.uidNumber = this.getDetailsList['uidNumber']
        this.ipAppCode = this.getDetailsList['idProofType']
        // this.selidProofType(this.idProofType)
        this.idValue = this.getDetailsList['idProofName']
        this.idProofNo = this.getDetailsList['idProofNo']
        this.checkInputValue(this.idProofNo)
        this.emailId = this.getDetailsList['emailId']
        this.exemptId = this.getDetailsList['exemptId']
        this.modeOfPay = this.getDetailsList['modeOfPay']
        if (this.getDetailsList.personalDetail) {


          this.dateOfBirth = moment(this.getDetailsList.personalDetail['dateOfBirth']).format('YYYY-MM-DD')

          this.bloodGroup = this.getDetailsList.personalDetail['bloodGroup']
          this.age = this.getDetailsList.personalDetail['age']
          this.personalId = this.getDetailsList.personalDetail['id']
          this.motherTongue = this.getDetailsList.personalDetail['motherTongue']
          this.religion = this.getDetailsList.personalDetail['religion']
          this.caste = this.getDetailsList.personalDetail['caste']
          // this.contactNumber = this.getDetailsList.personalDetail['contactNumber']
          this.emergencyContactPerson = this.getDetailsList.personalDetail['emergencyContactPerson']
          this.emergencyContactNumber = this.getDetailsList.personalDetail['emergencyContactNumber']
          this.relation = this.getDetailsList.personalDetail['relation']
          this.passportNumber = this.getDetailsList.personalDetail['passportNumber']
          this.issueDate = this.getDetailsList.personalDetail['dateOfIssue']
          this.expiryDate = this.getDetailsList.personalDetail['dateOfExpiry']
          this.placeOfIssue = this.getDetailsList.personalDetail['placeIssued']
          this.address = this.getDetailsList.personalDetail['address']
          this.pinCode = this.getDetailsList.personalDetail['pinCode']
          try {
            this.onSearchChange(this.pinCode)
          }
          catch (err) {

          }
          this.postOffice = Number(this?.getDetailsList?.personalDetail['postOffice'])
          this.talukValueName = this.getDetailsList?.personalDetail['talukName']
          this.districtValueName = this.getDetailsList?.personalDetail['districtName']
          this.stateValueName = this.getDetailsList?.personalDetail['stateName']
          this.countryNameValue = this.getDetailsList?.personalDetail['countryName']
          this.checkaddress = (this.getDetailsList.personalDetail['checkAddress'] == 0) ? false : true;
          this.permanentAddress = this.getDetailsList.personalDetail['resAddress']
          this.parmanentPincodeValue = this.getDetailsList.personalDetail['resPinCode']
          this.onparmanentPincode(this.parmanentPincodeValue)
          this.permanentPostOffice = this.getDetailsList.personalDetail['resPostOffice']
          this.permanentTalukNameValue = this.getDetailsList.personalDetail['rescityName']
          this.permanentdistrictNameValue = this.getDetailsList.personalDetail['resdistrictName']
          this.parmanentstateNameValue = this.getDetailsList.personalDetail['resstateName']
          this.parmanentCountryNameValue = this.getDetailsList.personalDetail['rescountryName']
        }
        if (this.userType == "R0002") {
          if (this.getDetailsList.courseDetail) {
            this.tutorchildArray = this.getDetailsList.courseDetail.map(x => {
              return {
                courseCode: x.courseCode,
                departmentCode: x.departmentCode,
                streamCode: x.streamCode,
                academicYear: x.academicYear,
                graduationType: x.graduationType,
                year: x.year,
                subjectCode: x.subjectCode,
                semester: x.semester,
                section: x.section,
                id: x.id,
                serialNumber: x.serialNumber,
              }
            })
            this.onChangeAcademicYear()
            this.onChangeGraduation()
            this.onChangeDepartmentType()
            this.onChangeCourse()
            this.onChangeStream()
            this.onChangeClass()
            this.onChangeSemester()
            this.onChangeSection()
            // this.userNames = this.tutorchildArray[0].userNames;
            this.CourseDetailId = (this.getDetailsList['courseDetail'].length != 0) ? this.getDetailsList['courseDetail'][0]['id'] : ""
          }
        } else if (this.userType == "R0001") {
          if (this.getDetailsList.courseStudentDetail) {
            this.tutorchildArray = this.getDetailsList.courseStudentDetail.map(x => {
              return {
                courseCode: x.courseCode,
                departmentCode: x.departmentCode,
                streamCode: x.streamCode,
                academicYear: x.academicYear,
                graduationType: x.graduationType,
                year: x.year,
                subjectCode: x.subjectCode,
                semester: x.semester,
                section: x.section,
                id: x.id,
                serialNumber: x.serialNumber,
              }
            })
            this.onChangeAcademicYear()
            this.onChangeGraduation()
            this.onChangeDepartmentType()
            this.onChangeCourse()
            this.onChangeStream()
            this.onChangeClass()
            this.onChangeSemester()
            this.onChangeSection()
            // this.userNames = this.tutorchildArray[0].userNames;
            this.CourseDetailId = (this.getDetailsList['courseStudentDetail'].length != 0) ? this.getDetailsList['courseStudentDetail'][0]['id'] : ""
          }
        }

        // if (this.getDetailsList['bankDetail']) {
        //   this.childrenBankArray = this.getDetailsList['bankDetail'].map(x => {
        //     return {
        //       accountStatus: x.accountStatus,
        //       bankAccountNo: x.bankAccountNo,
        //       ifscCode: x.ifscCode,
        //       bankCode: x.bankCode,
        //       effectiveFromDate: moment(x.effectiveFromDate).format('YYYY-MM-DD'),
        //       effectivetillDate: moment(x.effectivetillDate).format('YYYY-MM-DD'),
        //       id: x.id,

        //     }
        //   })
        //   this.bankId = this.getDetailsList?.bankDetail?.[0]?.id ?? null;
        // }


        // if (this.getDetailsList && this.getDetailsList['erDetail'] && this.getDetailsList['erDetail'].length > 0) {
        //   this.childrenErArray = this.getDetailsList['erDetail'].map(x => {
        //     return {
        //       erCode: x.erCode,
        //       erDescription: x.erDescription,
        //       erCodeDescriptionValue: x.erDescriptionValue,
        //       erCategory: x.erCategory,
        //       amount: x.amount,
        //       toDate: moment(x.toDate).format('YYYY-MM-DD'),
        //       fromDate: moment(x.fromDate).format('YYYY-MM-DD'),
        //       id: x.id,
        //       sequence: x.sequence,
        //     }
        //   })
        //   this.erCodeList = this.childrenErArray
        //   this.erId = this.getDetailsList['erDetail'][0]['id']
        //   this.getERCode();
        // }

        // if (this.getDetailsList['marketingAllowDetail']) {
        //   this.childrenAllowanceArray = this.getDetailsList['marketingAllowDetail'].map(x => {
        //     return {
        //       allowancePerDay: x.allowancePerDay,
        //       effectiveFromDate: moment(x.effectiveFromDate).format('YYYY-MM-DD'),
        //       effectiveTillDate: moment(x.effectiveTillDate).format('YYYY-MM-DD'),
        //       id: x.id,
        //     }
        //   })
        //   this.markettingId = (this.getDetailsList['marketingAllowDetail'].length != 0) ? this.getDetailsList['marketingAllowDetail'][0]['id'] : ""
        // }
        // if (this.getDetailsList['fixDetail']) {
        //   this.childFixedDedArray = this.getDetailsList['fixDetail'].map(x => {
        //     return {
        //       erCode: x.erCode,
        //       erDescription: x.erDescription,
        //       amount: x.amount,
        //       balanceAmount: x.balance,
        //       lastInstallment: x.lastInstallment,
        //       paidAmount: x.paidAmount,
        //       referenceNo: x.reference,
        //       remarks: x.remarks,
        //       skipPayroll: x.skipPayroll,
        //       noOfTerms: x.terms,
        //       termsApplicable: x.termsApplicable,
        //       status: x.status,
        //       id: x.id,
        //     }
        //   })
        //   this.fixedId = (this.getDetailsList['fixDetail'].length != 0) ? this.getDetailsList['fixDetail'][0]['id'] : ""
        // }
        if (this.getDetailsList['familyDetail']) {
          this.childFamilyArray = this.getDetailsList['familyDetail'].map(x => {
            return {
              dateOfBirth: moment(x.dateOfBirth).format('YYYY-MM-DD'),
              maritalStatus: x.maritalStatus,
              pfPercentage: x.pfPercentage,
              relationName: x.relationName,
              relationshipCode: x.relationshipCode,
              sex: x.sex,
              // spouseName: x.spouseName,
              status: x.status,
              id: x.id,
              serialNumber: x.serialNumber,
              employeeId: x.employeeId,
            }
          })
          this.familyId = (this.getDetailsList['familyDetail'].length != 0) ? this.getDetailsList['familyDetail'][0]['id'] : ""
        }
        if (this.getDetailsList['eduDetail']) {
          this.childEduArray = this.getDetailsList['eduDetail'].map(x => {
            return {
              certificateId: x.certificateId,
              KMC: x.uniqueIdentifier,
              discipline: x.discipline,
              educationLevel: x.educationLevel,
              grade: x.grade,
              institution: x.institution,
              percentage: x.percentage,
              university: x.university,
              yearOfPassing: x.yearOfPassing,
              // termsApplicable: x.termsApplicable,
              educationStatus: x.status,
              id: x.id,
            }
          })
          this.educationalId = (this.getDetailsList['eduDetail'].length != 0) ? this.getDetailsList['eduDetail'][0]['id'] : ""
        }
        if (this.getDetailsList['jobDetail']) {
          this.childJobArray = this.getDetailsList['jobDetail'].map(x => {
            return {
              companyName: x.companyName,
              experienceMonths: x.experienceMonths,
              departmentCode: x.departmentCode,
              designationCode: x.designationCode,
              toDate: moment(x.toDate).format('YYYY-MM-DD'),
              fromDate: moment(x.fromDate).format('YYYY-MM-DD'),
              jobStatus: x.status,
              id: x.id,
              serialNo: x.serialNo,
            }
          })
          this.jobDetailsId = (this.getDetailsList['jobDetail'].length != 0) ? this.getDetailsList['jobDetail'][0]['id'] : ""
        }
        if (this.getDetailsList['suspentionDetail']) {
          this.childSuspArray = this.getDetailsList['suspentionDetail'].map(x => {
            return {
              noOfDays: x.noOfDays,
              remarks: x.remarks,
              suspensionReason: x.suspensionReason,
              revokeDate: moment(x.revokeDate).format('YYYY-MM-DD'),
              suspensionDate: moment(x.suspensionDate).format('YYYY-MM-DD'),
              id: x.id,
            }
          })
          this.suspentionDetailId = (this.getDetailsList['suspentionDetail'].length != 0) ? this.getDetailsList['suspentionDetail'][0]['id'] : ""
        }
        if (this.getDetailsList['feeLinkDetails'].length > 0) {
          this.feeDetailsArray = this.getDetailsList['feeLinkDetails']
          this.packageName = this.feeDetailsArray[0]['packageName']
          this.feeacademicYear = this.feeDetailsArray[0]['academicYear']
          this.stuPackageCode = this.feeDetailsArray[0]['packageCode']
          this.stuIsActive = this.feeDetailsArray[0]['isActive']
          this.stustudentId = this.feeDetailsArray[0]['studentId']
          if (this.stuIsActive == 1) {
            this.InactiveStuFeeLink = true
          } else {
            this.InactiveStuFeeLink = false
          }
          this.hideFeelink = true
          this.hideEditFeelink = false
          this.totalfeeAmount = this.feeDetailsArray[0]['totalAmount']
          this.feeCollectionPeriod = this.feeDetailsArray[0]['feeCollectionPeriod']
          this.totalfeeAmount = this.feeDetailsArray[0]['totalAmount']
          this.feeDetailId = (this.getDetailsList['feeLinkDetails'].length != 0) ? this.getDetailsList['feeLinkDetails'][0]['id'] : ""
        }

        // this.childEduArray = this.getDetailsList.suspentionDetail

        // if (this.getDetailsList['authDetail']) {
        //   this.childauthArray = this.getDetailsList['authDetail'].map(x => {
        //     return {
        //       authorizationType: x.authorizationType,
        //       authorizationLevel: x.authorizationLevel,
        //       role: x.role,
        //       userNames: x.userNames,
        //       id: x.id,
        //     }
        //   })
        //   this.userNames = this.childauthArray[0].userNames;

        //   this.AuthorDetailId = (this.getDetailsList['authDetail'].length != 0) ? this.getDetailsList['authDetail'][0]['id'] : ""
        // }


      }
    )
  }

  getPaymentMode(feeCollectionPeriod: number): string {
    if (feeCollectionPeriod == 12) {
      return "Monthly Payment";
    } else if (feeCollectionPeriod == 4) {
      return "Quarterly Payment";
    } else if (feeCollectionPeriod == 2) {
      return "Half Yearly Payment";
    } else if (feeCollectionPeriod == 1) {
      return "Full Payment";
    } else {
      return "Unknown Payment Mode";
    }
  }



  //  Salary: Bank Details : add functionality
  addBankItem() {
    this.BankDetails.accountStatus = this.BankDetails.accountStatus == true ? 1 : 0;
    if (this.BankDetails.bankCode && this.BankDetails.ifscCode && this.BankDetails.bankAccountNo && this.BankDetails.effectiveFromDate && this.BankDetails.accountStatus) {
      this.childrenBankArray.push(this.BankDetails);
      this.BankDetails = {};
      this.BankDetails.bankCode = "";
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }

  }
  removeBankItem(i) {
    this.childrenBankArray.splice(i, 1);
  }
  //  Salary: ER Details : add functionality
  addERItem() {

    if (this.ERDetails.erCode && this.ERDetails.erDescription && this.ERDetails.fromDate && this.ERDetails.amount) {
      for (const element of this.erCodeArray) {
        if (this.ERDetails.erCode == element.erCodes) {
          this.ERDetails.erCategory = element.erCategory
        }

      }
      this.childrenErArray.push(this.ERDetails);
      this.ERDetails = {};
      this.ERDetails.erCode = '';
      this.ERDetails.erCode = "";
      this.vidya = false;
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }
  }

  getcamera() {
    this.cameraHide = false;
    this.imageHide = true
  }

  webcamImageUrl: any;
  handleImage(webcamImage: WebcamImage) {
    this.webcamImage = webcamImage;
    this.imageHide = false;
    this.cameraHide = true;
  }
  hideRetakeButton: boolean = true;
  takePictureButton: boolean = false;
  handleImages(webcamImage: WebcamImage) {
    this.webcamImage = webcamImage.imageAsDataUrl;
    this.hideRetakeButton = false;
    this.takePictureButton = true;
    this.imageHide = false;
    this.cameraHide = true;
  }

  _imageAsDataUrl: any
  hideRatakeMainImage: boolean = true;
  retakeMainImage: boolean = false;
  okMainImage: boolean = true;
  handleImagesForRetake(webcamImage: WebcamImage) {
    this.webcamImage = webcamImage;
    this.hideRatakeMainImage = false;
    this.retakeMainImage = true;
    this.okMainImage = false;
  }
  removeERItem(i, data) {
    let list = {
      "id": data.id
    }
    if (this.erId) {
      this.http.post(globals.EmployeeMaster.deletERDetails, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: "success"
            })
            this.childrenErArray.splice(i, 1);
          } else {

          }
        }
      )
    } else {
      this.childrenErArray.splice(i, 1);
    }


  }

  //  Salary: Allowance Details : add functionality

  addMAItem() {
    if (this.AllowanceDetails.allowancePerDay && this.AllowanceDetails.effectiveFromDate && this.AllowanceDetails.effectiveTillDate) {
      this.childrenAllowanceArray.push(this.AllowanceDetails);
      this.AllowanceDetails = {};
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }

  }
  removeMAItem(i) {
    this.childrenAllowanceArray.splice(i, 1);
  }

  //  Salary: Allowance Details : add functionality

  addFDItem() {
    this.fixedDeduction.termsApplicable = this.fixedDeduction.termsApplicable == true ? 1 : 0;
    this.fixedDeduction.skipPayroll = this.fixedDeduction.skipPayroll == true ? 1 : 0;
    this.fixedDeduction.status = this.fixedDeduction.status == true ? 1 : 0;
    if (this.fixedDeduction.erCode && this.fixedDeduction.erDescription && this.fixedDeduction.amount && this.fixedDeduction.referenceNo && this.fixedDeduction.paidAmount && this.fixedDeduction.balanceAmount && this.fixedDeduction.lastInstallment && this.fixedDeduction.remarks) {
      this.childFixedDedArray.push(this.fixedDeduction);
      this.fixedDeduction = {};
      this.fixedDeduction.erCode = {};
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }
  }
  removeFDItem(i) {
    this.childFixedDedArray.splice(i, 1);
  }

  //  Salary: Family Details : add functionality

  addFamItem() {
    this.familyDetails.status = 1;
    if (this.familyDetails.relationshipCode && this.familyDetails.relationName && this.familyDetails.dateOfBirth && this.familyDetails.sex && this.familyDetails.maritalStatus) {
      for (let i = 0; i < this.childFamilyArray.length; i++) {
        if (this.childFamilyArray[i].relationshipCode == this.familyDetails.relationshipCode) {
          Swal.fire({
            text: 'Relationship Can Not Be Same',
            icon: 'warning'
          });
          return;
        }
      }
      this.familyDetails.pfPercentage = this.familyDetails.pfPercentage ? this.familyDetails.pfPercentage : 0;
      this.childFamilyArray.push(this.familyDetails);

      this.familyDetails = {};
      this.familyDetails.relationshipCode = null;
      this.familyDetails.sex = null;
      this.familyDetails.maritalStatus = null;
      this.familyDetails.pfPercentage = null;
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }

  }
  removeFamItem(i, data) {
    Swal.fire({
      title: "Are you sure you want to delete",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ok",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        if (!data.id) {
          this.childFamilyArray.splice(i, 1);
        } else {
          let tempFamily = {
            organizationId: this.newArray.organizationId,
            groupId: this.newArray.groupId,
            institutionId: this.newArray.institutionId,
            employeeId: data.employeeId,
            serialNumber: data.serialNumber,
            relationshipCode: data.relationshipCode,
            isActive: 0,
            isDeleted: 1,
          }
          this.http.post(globals.EmployeeMaster.deactiveFamilyDetails, JSON.stringify(tempFamily), { headers: globals.HeaderValue1 }).subscribe(
            data => {
              if (data['error'] == false) {
                Swal.fire({
                  text: data['message'],
                  icon: 'success'
                });
                this.childFamilyArray.splice(i, 1);
              }
            })
        }
      }
      if (result.dismiss === Swal.DismissReason.cancel) {

      }
    })

  }

  validateYear(event: Event) {
    const newValue = (event.target as HTMLInputElement).value;
    const currentYear = new Date().getFullYear();

    // Convert the input value to a number
    const numericValue = parseInt(newValue, 10);

    if (isNaN(numericValue)) {
      // Handle the case where the input is not a valid number
      return;
    }


    if (numericValue < 1900) {
      this.EducationDetails.yearOfPassing = "";
      Swal.fire({
        text: "Year Of Passing can't be less than 1900",
        icon: "warning"
      });
    }

    if (this.EducationDetails.yearOfPassing > currentYear + 1) {
      this.EducationDetails.yearOfPassing = "";
      Swal.fire({
        text: "Year Of Passing can't be greater than current year",
        icon: "warning"
      });
    } else {
      // Do something with the valid numeric value, if needed
    }
  }

  validatechildYear(event: Event, i) {
    const newValue = (event.target as HTMLInputElement).value;
    const currentYear = new Date().getFullYear();

    if (this.childEduArray[i].yearOfPassing < 1900) {
      this.childEduArray[i].yearOfPassing = "";
      Swal.fire({
        text: "Year Of Passing can't be less than 1900",
        icon: "warning"
      });
    }

    if (this.childEduArray[i].yearOfPassing > currentYear + 1) {
      this.childEduArray[i].yearOfPassing = "";
      Swal.fire({
        text: `Year Of Passing can't be greater than ${currentYear + 1}`,
        icon: "warning"
      });
    } else {
      // Do something with the valid numeric value, if needed
    }
  }


  validatePercentage() {
    if (this.EducationDetails.percentage > 100 || this.EducationDetails.percentage < 0) {
      this.EducationDetails.percentage = ""
      Swal.fire({
        text: "Minimum Percentage Is 0 & Maximum Percentage Is 100",
        icon: "warning"
      })
    }
    else {
      return null
    }
  }

  validateChildPercentage(i) {
    if (this.childEduArray[i].percentage > 100 || this.childEduArray[i].percentage < 0) {
      this.childEduArray[i].percentage = ""
      Swal.fire({
        text: "Minimum Percentage Is 0 & Maximum Percentage Is 100",
        icon: "warning"
      })
    }
    else {
      return null
    }
  }

  //  Salary: Education Details : add functionality
  addEDItem() {

    if (this.EducationDetails.educationLevel && this.EducationDetails.discipline && this.EducationDetails.institution &&
      this.EducationDetails.university && this.EducationDetails.percentage && this.EducationDetails.yearOfPassing &&
      this.EducationDetails.certificateId) {
      for (let i = 0; i < this.childEduArray.length; i++) {
        if (this.childEduArray[i].certificateId == this.EducationDetails.certificateId) {
          Swal.fire({
            text: 'Certified id should be unique..!',
            icon: 'warning'
          });
          return
        }
      }
      this.EducationDetails.educationStatus = 1;
      this.childEduArray.push(this.EducationDetails);

      this.EducationDetails = {};
      // this.EducationDetails.educationLevel = '';
      // this.EducationDetails.discipline = '';
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'warning'
      });
    }
  }
  removeEDItem(i, data) {
    Swal.fire({
      title: "Are you sure you want to delete",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ok",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        if (!data.id) {
          this.childEduArray.splice(i, 1);
        } else {
          let tempFamily = {
            organizationId: this.newArray.organizationId,
            groupId: this.newArray.groupId,
            institutionId: this.newArray.institutionId,
            employeeId: this.employeeid,
            id: data.id,
            relationshipCode: data.relationshipCode,
            isActive: 0,
            isDeleted: 1,
          }
          this.http.post(globals.EmployeeMaster.deactiveEducationDetails, JSON.stringify(tempFamily), { headers: globals.HeaderValue1 }).subscribe(
            data => {
              if (data['error'] == false) {
                Swal.fire({
                  text: data['message'],
                  icon: 'success'
                });
                this.childEduArray.splice(i, 1);
              }
            })
        }
      }
      if (result.dismiss === Swal.DismissReason.cancel) {

      }
    })


  }

  clearEDdetails() {
    this.childEduArray = []
    this.EducationDetails = []
  }

  //restrict the future dates
  getCurrentDate() {
    const today = new Date();
    let month = (today.getMonth() + 1).toString();
    let day = today.getDate().toString();
    const year = today.getFullYear();

    if (month.length < 2) {
      month = '0' + month;
    }

    if (day.length < 2) {
      day = '0' + day;
    }
    return `${year}-${month}-${day}`;
  }


  monthjOB: any; dayJob: any;
  getCurrentDateJOB() {
    const today = new Date();
    this.monthjOB = (today.getMonth() + 1).toString();
    this.dayJob = today.getDate().toString();
    const year = today.getFullYear();
    if (this.monthjOB.length < 2) {
      this.monthjOB = '0' + this.monthjOB;
    }else{
    }
    if (this.dayJob.length < 2) {
      this.dayJob = '0' + this.dayJob;
    }
    else{
    }
    // console.log('s')
    return `${year}-${this.monthjOB}-${this.dayJob}`;
  }
  //for todate
  updateToDate() {
    this.JobInfo.toDate = ''
    if (this.JobInfo.fromDate) {
      const openDate = new Date(this.JobInfo.fromDate);
      openDate.setDate(openDate.getDate() + 1);
      this.minCloseDate = openDate.toISOString().split('T')[0];
    } else {
      this.minCloseDate = null;
    }
  }

  minRevokeDate: any
  minsusRevokeDate: any
  //for todate
  updateRevokeDate() {

    if (this.SuspensionDetails.suspensionDate && this.SuspensionDetails.noOfDays) {
      const suspensionDate = new Date(this.SuspensionDetails.suspensionDate);
      const noOfDays = this.SuspensionDetails.noOfDays;
      const revokeDate = new Date(suspensionDate.getTime() + noOfDays * 24 * 60 * 60 * 1000); // Calculate revoke date
      this.SuspensionDetails.revokeDate = revokeDate.toISOString().split('T')[0]; // Update revoke date
    }
    this.SuspensionDetails.revokeDate = ''
    if (this.SuspensionDetails.suspensionDate) {

      const birthDate = new Date(this.SuspensionDetails.suspensionDate);
      let yearLms = birthDate.getFullYear();
      if (yearLms.toString().length > 4) {
        Swal.fire({
          text: 'Please Check Suspension Date',
          icon: 'warning'
        });
        this.SuspensionDetails.suspensionDate = '';
        return;
      }
      else {
        const openDate = new Date(this.SuspensionDetails.suspensionDate);
        openDate.setDate(openDate.getDate() + this.SuspensionDetails.noOfDays);
        const year = openDate.getFullYear();
        const month = (openDate.getMonth() + 1).toString().padStart(2, '0');
        const day = openDate.getDate().toString().padStart(2, '0');
        this.minsusRevokeDate = `${year}-${month}-${day}`;
        this.minRevokeDate = this.datePipe.transform(this.minsusRevokeDate, 'dd-MM-yyyy', 'en-US');
      }

    } else if (!this.SuspensionDetails.noOfDays) {
      this.minRevokeDate = this.SuspensionDetails.suspensionDate;
      // this.minRevokeDate = this.datePipe.transform(this.SuspensionDetails.suspensionDate, 'dd-MM-yyyy', 'en-US');;

    }

  }

  checkJobInfo(){
    if(this.JobInfo.fromDate){
      if(this.JobInfo.fromDate > this.getCurrentDateJOB()){
        this.toastr.error('From date should not be greater than Today date');
        this.JobInfo.fromDate = '';
      }
    }

    if(this.JobInfo.toDate){
      if(this.JobInfo.toDate > this.getCurrentDateJOB()){
        this.toastr.error('From date should not be greater than Today date');
        this.JobInfo.toDate = '';
      }
      if(this.JobInfo.toDate < this.JobInfo.fromDate){
        this.toastr.error('From date should not be less than selected from date');
        this.JobInfo.toDate = '';
      }
    }
  }

  updatechildRevokeDate(i) {

    this.childSuspArray[i].revokeDate = ""
    if (this.childSuspArray[i].suspensionDate) {
      const openDate = new Date(this.childSuspArray[i].suspensionDate);
      openDate.setDate(openDate.getDate() + this.childSuspArray[i].noOfDays);
      this.minRevokeDate = openDate.toISOString().split('T')[0];

    } else {
      this.minRevokeDate = null;
    }
  }

  onChangeNumberOfDays(e, i, data) {
    if (this.childSuspArray[i].noOfDays > 93) {
      this.toastr.error("Number of Days Should not be more than Three months ");
      this.childSuspArray[i].noOfDays = ""
      this.childSuspArray[i].revokeDate = this.childSuspArray[i].suspensionDate;


    }
  }

  //for children todate
  updatechildToDate(i) {
    this.childJobArray[i].toDate = ''
    if (this.childJobArray[i].fromDate) {
      const openDate = new Date(this.childJobArray[i].fromDate);
      openDate.setDate(openDate.getDate() + 1);
      this.minCloseDate = openDate.toISOString().split('T')[0];

    } else {
      this.minCloseDate = null;
    }
  }


  //experience in months

  calculateExperience() {
    if (this.JobInfo.fromDate && this.JobInfo.toDate) {
      const fromDate = new Date(this.JobInfo.fromDate);
      const toDate = new Date(this.JobInfo.toDate);

      // Calculate the difference in months
      const monthsDifference = (toDate.getFullYear() - fromDate.getFullYear()) * 12 +
        (toDate.getMonth() - fromDate.getMonth());

      // Update the JobInfo.experienceMonths property
      this.JobInfo.experienceMonths = monthsDifference;
    } else {
      // If either date is not set, reset the experienceMonths to 0 or handle as desired
      this.JobInfo.experienceMonths = 0;
    }
    this.JobInfo.jobStatus = true
  }

  // calculateExperienceArray(e, i) {
  //   if (this.childJobArray[i].fromDate && this.childJobArray[i].toDate) {
  //     const fromDate = new Date(this.childJobArray[i].fromDate);
  //     const toDate = new Date(this.childJobArray[i].toDate);

  //     // Calculate the difference in months
  //     const monthsDifference = (toDate.getFullYear() - fromDate.getFullYear()) * 12 +
  //       (toDate.getMonth() - fromDate.getMonth());

  //     // Update the JobInfo.experienceMonths property
  //     this.childJobArray[i].experienceMonths = monthsDifference;
  //   } else {
  //     // If either date is not set, reset the experienceMonths to 0 or handle as desired
  //     this.childJobArray[i].experienceMonths = 0;
  //   }
  // }



  //  Salary: Job Info : add functionality
  userId: any;
  addJIItem() {
    this.JobInfo.jobStatus = this.JobInfo.jobStatus == true ? 1 : 0;
    if (this.JobInfo.fromDate != null && this.JobInfo.toDate != null && this.JobInfo.experienceMonths != null && this.JobInfo.departmentCode != null && this.JobInfo.designationCode != null) {

      this.JobInfo.jobStatus = 1;
      this.childJobArray.push(this.JobInfo);
      this.JobInfo = {};
      this.JobInfo = {
        departmentCode: null,
        designationCode: null,
        companyName: '',
        fromDate: '',
        toDate: "",
        experienceMonths: 0
      };
      this.JobInfo.toDate = ""
      this.dayJob = "";
      this.monthjOB = "";
      // this.JobInfo.departmentCode = null
      // this.JobInfo.designationCode = null
      // this.JobInfo.fromDate = ""
      // this.JobInfo.toDate = "";
      console.log(this.JobInfo)
      // this.getCurrentDateJOB();
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }
  }
  removeJIItem(i, data) {
    Swal.fire({
      title: "Are you sure you want to delete",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ok",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        if (!data.id) {
          this.childJobArray.splice(i, 1);
        } else {
          let tempJob = {
            organizationId: this.newArray.organizationId,
            groupId: this.newArray.groupId,
            institutionId: this.newArray.institutionId,
            employeeId: this.employeeid,
            id: data.id,
            isActive: 0,
            isDeleted: 1,
            serialNo: data.serialNo,
          }
          this.http.post(globals.EmployeeMaster.deactiveJobDetails, JSON.stringify(tempJob), { headers: globals.HeaderValue1 }).subscribe(
            data => {
              if (data['error'] == false) {
                Swal.fire({
                  text: data['message'],
                  icon: 'success'
                });
                this.childJobArray.splice(i, 1);
              }
            })
        }
      }
      if (result.dismiss === Swal.DismissReason.cancel) {

      }
    })

  }
  //  Salary: Suspension Details : add functionality

  addSDItem() {
    if (this.SuspensionDetails.suspensionDate && this.SuspensionDetails.noOfDays && this.SuspensionDetails.revokeDate && this.SuspensionDetails.suspensionReason && this.SuspensionDetails.remarks) {
      this.childSuspArray.push(this.SuspensionDetails);
      this.SuspensionDetails = {};
    }
    else {
      Swal.fire({
        text: 'Please Fill All Mandatory Fields..!',
        icon: 'warning'
      });
    }
  }
  removeSDItem(i, data) {

    Swal.fire({
      title: "Are you sure you want to delete",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Ok",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        if (!data.id) {
          this.childSuspArray.splice(i, 1);
        } else {
          let tempSuspension = {
            organizationId: this.newArray.organizationId,
            groupId: this.newArray.groupId,
            institutionId: this.newArray.institutionId,
            employeeId: this.employeeid,
            id: data.id,
            isActive: 0,
            isDeleted: 1,
          }
          this.http.post(globals.EmployeeMaster.deactiveSuspensionDetails, JSON.stringify(tempSuspension), { headers: globals.HeaderValue1 }).subscribe(
            data => {
              if (data['error'] == false) {
                Swal.fire({
                  text: data['message'],
                  icon: 'success'
                });
                this.childSuspArray.splice(i, 1);
              } else {
                Swal.fire({
                  text: data['message'],
                  icon: 'error'
                });
              }
            })
        }
      }
      if (result.dismiss === Swal.DismissReason.cancel) {

      }
    })

  }

  addAuthorItem() {
    // if (this.authObj.authorizationType != 0 && this.authObj.authorizationType != undefined && this.authObj.authorizationType != null ||
    //   this.authObj.role != 0 && this.authObj.role != undefined && this.authObj.role != null ||
    //   this.authObj.userNames != 0 && this.authObj.userNames != undefined && this.authObj.userNames != null)
    if (this.authObj.authorizationType && this.authObj.role && this.authObj.userNames && this.authObj.authorizationLevel) {
      const alreadyLinked = this.childauthArray.some(item => item.userNames == this.authObj.userNames && item.authorizationType == this.authObj.authorizationType &&
        item.role == this.authObj.role && item.authorizationLevel == this.authObj.authorizationLevel);
      if (!alreadyLinked) {
        this.childauthArray.push(this.authObj);
        this.authObj = {};
      } else {
        this.toastr.error("Please Try Other Combination");
        this.authObj = {};
      }
    }
    else {
      Swal.fire({
        text: 'Please Add Suspension Details..!',
        icon: 'warning'
      });
    }
  }

  removeAuthorItem(i) {
    if (this.authObj.length <= 0) {
      Swal.fire({
        text: "Please Enter All Mandatory Fields",
      });
      return;
    }
    this.childauthArray.splice(i, 1);
  }

  clear() {
    this.authObj = "",
      this.childauthArray = ""
  }

  YNValue: any = []; YNList: any = [];
  getYesNo() {
    let temp = [];
    // this.http.post(globals.EmployeeMaster.getSytemcode, JSON.stringify({ "codeType": "samp" }), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.YNValue = data['result'];
    //     this.YNValue.forEach(element => {
    //       if (element.applicationCodeDesc !== 'REJECT') {
    //         temp.push({ id: element.id, text: element.applicationCodeDesc })
    //       }
    //     });
    //     this.YNList = temp;
    //   }
    // )
  }
  modeOfPayList: any = []; modeOfPayArray: any = [];
  getModeOfPay() {
    let temp = [];
    // this.http.post(globals.EmployeeMaster.getSytemcode, JSON.stringify({ "codeType": "MOP" }), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.modeOfPayList = data['result'];
    //     this.modeOfPayList.forEach(element => {
    //       if (element.applicationCodeDesc !== 'REJECT') {
    //         temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
    //       }
    //     });
    //     this.modeOfPayArray = temp;
    //   }
    // )
  }

  //Gender API 
  GenderList = []; genderl = []; defaultGender: any;
  genderObj: any = {}
  getGenderList() {
    let temp = []
    this.genderObj['organizationId'] = this.newArray.organizationId
    this.genderObj['groupId'] = this.newArray.groupId
    this.genderObj['institutionId'] = this.newArray.institutionId
    this.genderObj['codeId'] = "G"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.genderObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.GenderList = data['result'];
          if (this.GenderList.length > 0) {
            this.GenderList.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
              if (element.defaultStatus == 1) {
                this.defaultGender = element.id;
              }
            });
            this.genderl = temp;
          }
        }
      }
    )
  }



  // Blood Group API
  BloodGroup = []; bloodGroupList = [];
  bgObj: any = {}
  getBloodGroupList() {
    let temp = [];
    this.bgObj['organizationId'] = this.newArray.organizationId
    this.bgObj['groupId'] = this.newArray.groupId
    this.bgObj['institutionId'] = this.newArray.institutionId
    this.bgObj['codeId'] = "BG"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.bgObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.BloodGroup = data['result'];
        this.BloodGroup.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
        });
        this.bloodGroupList = temp;
      }
    )
  }

  // 
  author = []; authorList = [];
  getAuthorTypeList() {
    // let temp = [];
    // this.http.post(globals.EmployeeMaster.getSytemcode, JSON.stringify({ "codeType": "AUTHTYPE" }), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.author = data['result'];
    //     this.author.forEach(element => {
    //       temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
    //     });
    //     this.authorList = temp;
    //   }
    // )
  }

  levelAuthor = []; levelauthorList = [];
  levelGetAuthorTypeList() {
    let temp = [];
    // this.http.post(globals.EmployeeMaster.getSytemcode, JSON.stringify({ "codeType": "AUTLVL" }), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.levelAuthor = data['result'];
    //     this.levelAuthor.forEach(element => {
    //       temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
    //     });
    //     this.levelauthorList = temp;
    //   }
    // )
  }

  roles = []; rolesList = [];
  getRolesList() {
    let temp = [];
    // this.http.post(globals.EmployeeMaster.getListOFSystemCodes, JSON.stringify({ "codeType": "ROLES" }), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.roles = data['result'];
    //     this.roles.forEach(element => {
    //       temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
    //     });
    //     this.rolesList = temp;
    //   }
    // )
  }

  // verify Email 
  verificationType: any;
  verifyEmail(e) {

    let list = {
      "organizationId": this.newArray.organizationId,
      "institutionId": this.newArray.institutionId,
      "groupId": this.newArray.groupId,
      "empCode": this.employeeCode,
      "verificationType": e
    }
    this.http.post(globals.EmployeeMaster.verifyEmail, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
          // ($('#otpVerification') as any).modal('show');

          this.otpVerificationbutton.nativeElement.click();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
    this.verificationType = e
  }

  // OTP Verify
  OTPVerify: number;
  onClickVerifySubmit(e) {

    if (e.target.value.length == 6) {
      let list = {
        "organizationId": this.newArray.organizationId,
        "institutionId": this.newArray.institutionId,
        "groupId": this.newArray.groupId,
        "empCode": this.employeeCode,
        "verificationType": this.verificationType,
        "verificationCode": e
      }
      this.http.post(globals.EmployeeMaster.verifyOtp, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            })
            if (this.verificationType == "email") {
              this.isEmailVerified = data['isEmailVerified']
            }
            else if (this.verificationType == "mobile") {
              this.isMobileVerified = data['isMobileVerified']
            }
            this.closebuttonVerify.nativeElement.click();

          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            })
          }
        }
      )

    }


  }


  // Leave Category
  testArray: any = []; personalObj: any = {}; leavecategorylist: any = []
  gettestList() {
    // this.personalObj['organizationId'] = 1;
    // this.personalObj['institutionId'] = 1;
    // this.personalObj['groupId'] = 1;
    // let temp = [];
    // this.http.post(globals.EmployeeMaster.listOfLeaveMasters, JSON.stringify(this.personalObj), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.testArray = data['result'];
    //     this.testArray.forEach(element => {
    //       temp.push({ id: element.categoryCode, text: element.categoryCode + ' - ' + element.leaveCategory, leaveCategory: element.leaveCategory })
    //     });
    //     this.leavecategorylist = temp;
    //   }
    // )
  }
  hodItemFormSubmit(value) { }

  cateObj: any = {}; typeArray: any = []; leavecategorytype: any; itemListBasedOnKitArray: any = [];
  data: any; leaveCategoryFlag: any = false;
  getLeaveCategoryType(e) {

    if (!e || !this.leaveCategoryFlag) {
      return;
    }



    let newTemp = {
      'organizationId': this.newArray.organizationId,
      'institutionId': this.newArray.institutionId,
      'groupId': this.newArray.groupId,
      'categoryCode': e
    }


    this.http.post(globals.EmployeeMaster.getLeavesAll, JSON.stringify(newTemp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false && data['result'].length) {
          this.leaveCategoryModalButton.nativeElement.click();
          this.itemListBasedOnKitArray = data['result'];
        } else {
          Swal.fire({
            text: "Data Not Found",
            icon: 'error'
          })
        }
      })
  }
  // Religion List API
  religionObj: any = {}
  ReligionArray: any = []; religionList = [];
  getReligionList() {
    let temp = [];
    this.religionObj['organizationId'] = this.newArray.organizationId
    this.religionObj['groupId'] = this.newArray.groupId
    this.religionObj['institutionId'] = this.newArray.institutionId
    this.religionObj['codeId'] = "RL"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.religionObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.ReligionArray = data['result'];
        this.ReligionArray.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
        });
        this.religionList = temp;
      }
    )
  }
  // caste List API
  CasteArray = []; casteArrayList = [];
  casteObj: any = {}
  getCasteList() {
    let temp = [];
    this.casteObj['organizationId'] = this.newArray.organizationId
    this.casteObj['groupId'] = this.newArray.groupId
    this.casteObj['institutionId'] = this.newArray.institutionId
    this.casteObj['codeId'] = "CS"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.casteObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.CasteArray = data['result'];
        this.CasteArray.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
        });
        this.casteArrayList = temp;
      }
    )
  }
  // Relation List API

  relationArray = []; relationList = [];
  relationObj: any = {}
  getRelationList() {
    let temp = [];
    this.relationObj['organizationId'] = this.newArray.organizationId
    this.relationObj['groupId'] = this.newArray.groupId
    this.relationObj['institutionId'] = this.newArray.institutionId
    this.relationObj['codeId'] = "REL"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.relationObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['result'] != 0) {
          this.relationArray = data['result'];
          if (this.relationArray.length > 0) {
            this.relationArray.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.relationList = temp;
          }
        }
      }
    )
  }

  // BANK CODE LIST API
  bankCodeArray = []; bankCodeList = [];
  getBankCode() {
    // var codeType = "BN";
    // let bankCodetemp = [];
    // this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify({ codeType }), { headers: globals.HeaderValue1 }).subscribe(
    //   data => {
    //     this.bankCodeArray = data['result'];
    //     if (this.bankCodeArray.length > 0) {
    //       this.bankCodeArray.forEach(element => {
    //         bankCodetemp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
    //       });
    //       this.bankCodeList = bankCodetemp;
    //     }
    //   })
  }

  // ER CODE LIST API
  erCodeArray = []; erCodeList = []; categoryObj: any = {}; defaulterCode: any; vidya: boolean = false; erCodeDropDown: any = []
  getERCode() {

    let temp = [];
    this.categoryObj['organizationId'] = this.newArray.organizationId;
    this.categoryObj['institutionId'] = this.locationBusiness ? this.locationBusiness : this.newArray.institutionId;
    this.categoryObj['groupId'] = this.newArray.groupId;
    this.categoryObj['formCode'] = "PG0001";
    // this.categoryObj['formCode'] = "PG0001";
    // this.vendorObj['itemCode']=e;
    this.http.post(globals.EmployeeMaster.ERMasterList, JSON.stringify(this.categoryObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.erCodeArray = data['result'];
          if (this.erCodeArray.length > 0) {
            this.erCodeArray.forEach(element => {
              if (element.erCodes != null && element.erShortDesc != null) {
                temp.push({ id: element.erShortDesc, text: element.erCodes + "-" + element.erShortDesc, erDescription: element.erShortDesc, erCodes: element.erCodes, erCodeDescriptionValue: element.erCodeDescriptionValue, erShortDesc: element.erShortDesc, erCategory: element.erCategory, sequence: element.sequence, payRule: element.payRule })
              }
            });
            this.erCodeDropDown = temp;
            if (!this.erId) {
              this.erCodeList = []
              this.erCodeList = temp;

            }
            this.erCodeList.sort((a, b) => {
              // Convert sequence values to numbers for proper sorting
              const sequenceA = a.sequence !== null ? parseInt(a.sequence) : Number.POSITIVE_INFINITY;
              const sequenceB = b.sequence !== null ? parseInt(b.sequence) : Number.POSITIVE_INFINITY;

              // Compare the sequence values and sort accordingly
              if (sequenceA < sequenceB) return -1;
              if (sequenceA > sequenceB) return 1;
              return 0;
            });
            //var id = this.erCodeList.length + 1;        
            // if (this.erCodeList.filter(item=> item.erDescription == "GRPS").length == 0){
            //   this.erCodeList.push({ id: "GRPS", text: "Gross Pay"})
            // }
            // if (this.erCodeList.filter(item=> item.erDescription == "CTC").length == 0){
            //   this.erCodeList.push({ id: "CTC", text: "Cost to Company"})
            // }
            // if (this.erCodeList.filter(item=> item.erDescription == "ACTC").length == 0){
            //   this.erCodeList.push({ id: "ACTC", text: "Anual Cost to Company"})
            // }
            // if(this.childrenErArray.length == 0){
            // this.ERDetails.erCode = 'BASIC'
            // this.vidya = true
            // }
          }
        }
      }
    )

  }

  //ER code description
  geterdescription(e) {

    this.erCodeDropDown.forEach(element => {
      if (e == element.id) {
        this.fixedDeduction.erDescription = element.erCodeDescriptionValue
      }
    });

  }

  geterdescriptionArray(e, i) {

    this.erCodeList.forEach(element => {
      if (e == element.id) {
        this.childFixedDedArray[i].erDescription = element.erCodeDescriptionValue
      }
    });

  }
  //  if (this.erCodeArray.length > 0) {
  //       for (let i = 0; i < this.erCodeList.length; i++) {
  //         if (this.erCodeList[i].id == e) {
  //           this.fixedDeduction.erDescription = this.erCodeList[i].erCodeDescriptionValue
  //           this.childFixedDedArray[i].erDescription = this.erCodeList[i].erCodeDescriptionValue
  //         }
  //       }
  //     }
  // Education drop down LIST API
  eduDetArray = []; eduDetList = []; educationId: any;
  eduObj: any = {}
  getEduCode() {
    let eduDettemp = [];
    this.eduObj['organizationId'] = this.newArray.organizationId
    this.eduObj['groupId'] = this.newArray.groupId
    this.eduObj['institutionId'] = this.newArray.institutionId
    this.eduObj['codeId'] = "GDTY"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.eduObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.eduDetArray = data['result'];
        if (this.eduDetArray.length > 0) {
          this.eduDetArray.forEach(element => {
            eduDettemp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            this.educationId = element.applicationCode
          });
          this.eduDetList = eduDettemp;
        }
      })
  }

  // Discipline drop down LIST API
  disciplineArray = []; disciplineList = [];
  disciplineObj: any = {}
  getDisciplineCode() {
    let disciplinetemp = [];
    this.disciplineObj['organizationId'] = this.newArray.organizationId
    this.disciplineObj['groupId'] = this.newArray.groupId
    this.disciplineObj['institutionId'] = this.newArray.institutionId
    this.disciplineObj['codeId'] = "DL"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.disciplineObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.disciplineArray = data['result'];
        if (this.disciplineArray.length > 0) {
          this.disciplineArray.forEach(element => {
            disciplinetemp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
          });
          this.disciplineList = disciplinetemp;
        }
      })
  }

  //Marital Status
  maritalStatus: any;
  MSObj: any = {}
  MaritalStatusList = []; maritalStatusl = []; defaultMaritalStatus: any;
  getMaritalStatusList() {
    this.MSObj['organizationId'] = this.newArray.organizationId
    this.MSObj['groupId'] = this.newArray.groupId
    this.MSObj['institutionId'] = this.newArray.institutionId
    this.MSObj['codeId'] = "MS"
    let MaritalStatusTemp = [];
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.MSObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.MaritalStatusList = data['result'];
        this.MaritalStatusList.forEach(element => {
          MaritalStatusTemp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
          if (element.defaultStatus == 1) {
            this.defaultMaritalStatus = element.id;
          }
        });
        MaritalStatusTemp.sort(globals.distinctCompare)
        this.maritalStatusl = MaritalStatusTemp;

      })
  }


  omit_Number(val) {
    if (
      (val.keyCode >= 33 && val.keyCode <= 47) ||
      (val.keyCode >= 58 && val.keyCode <= 64) ||
      (val.keyCode >= 91 && val.keyCode <= 96) ||
      (val.keyCode >= 123 && val.keyCode <= 127)
    ) {
      return "Should Not Enter Special Character";
    } else if (val.keyCode >= 48 && val.keyCode <= 57) {
      return "Should Not Enter Numbers";
    } else {
      return null;
    }
  }


  middleNameValue: any;
  firstNameValue: any;
  selFirstName(e) {
    this.displayName = this.firstName + " " + (this.middleName.length ? this.middleName + " " : "") + this.lastName;
    this.firstNameValidate = this.omit_Number(e);
    setTimeout(function () {
      this.firstNameValidate = "";
    }, 5000);
  }

  selectFirstNameLength(e) {
    if (e.target.value.length <= 2) {
      // this.toastr.error("Name can not be less than 3 letter");
      // $("html,body").animate({
      //   scrollTop: $(".FirstName").offset().top - 70,
      // });
      // this.renderer.selectRootElement(".FirstName").focus();
      // this.firstName = "";
      // return;
      this.firstNameValidate = "& Name can not be less than 3 letter";
      this.firstName = "";
    }
  }
  middleNameValidate: any;
  lastNameValidate: any;
  selMiddleName(e) {
    this.displayName = this.firstName + " " + (e.target.value ? e.target.value + " " : "") + this.lastName;
    this.middleNameValidate = this.omit_Number(e);
    setTimeout(() => {
      this.middleNameValidate = "";
    }, 5000);
  }

  selectLastName(e) {
    this.displayName = this.firstName + " " + (this.middleName ? this.middleName + " " : "") + e.target.value;
    this.lastNameValidate = this.omit_Number(e);
    setTimeout(() => {
      this.lastNameValidate = "";
    }, 5000);
  }

  checkValidation(): void {
    if (this.familyDetails.pfPercentage > 100) {
      this.showMaxPercentageError();
    }
  }

  showMaxPercentageError(): void {
    Swal.fire({
      text: "Maximum PF Percentage Is 100%",
      icon: "warning"
    }).then((result) => {
      if (result.isConfirmed || result.isDismissed) {
        this.familyDetails.pfPercentage = null;
      }
    });
  }

  //Mother Tongue
  motherTongue: any;
  motherTongueList = []; motherTonguel = [];
  moObj: any = {}
  getMotherTongueList() {
    let temp = [];
    this.moObj['organizationId'] = this.newArray.organizationId
    this.moObj['groupId'] = this.newArray.groupId
    this.moObj['institutionId'] = this.newArray.organizationId
    this.moObj['codeId'] = "MO"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.moObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.motherTongueList = data['result'];
        this.motherTongueList.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
        });
        temp.sort(globals.distinctCompare)
        this.motherTonguel = temp;

      })
  }
  onSubmitEmployeeForm(value) {

  }

  validateDates(e) {
    let newYear = new Date()

    if (e.target.value > '9999-12-31') {
      e.target.value = ""
      Swal.fire({
        text: "Please Enter Valid Date",
        icon: "warning"
      })
    }
  }

  validateDate(control) {
    const selectedDate = new Date(control.value);
    const maxDate = new Date('9999-12-31');

    if (selectedDate > maxDate) {
      return { invalidDate: true };
    }

    return null;
  }

  clickPhysical(e) {
    if (e.target.checked == true) {
      this.physicallyHandicapped = 1;
    }
    else {
      this.physicallyHandicapped = 0;
    }
  }
  clickAttendance(e) {
    if (e.target.checked == true) {
      this.attendanceApplicable = 1;
    }
    else {
      this.attendanceApplicable = 0;
    }
  }
  clickPFapplicable(e) {
    if (e.target.checked == true) {
      this.pfApplicable = 1;
    }
    else {
      this.pfApplicable = 0;
    }
  }
  // date 
  getToday(): string {
    return new Date().toISOString().split("T")[0];
  }

  todayDate: any = this.getToday();
  checkstatus(e) {
    if (e.target.checked == true) {
      this.active = 1;
    }
    else {
      this.active = 0;
    }
  }

  clearSendMail() {
    this.active = ""
  }

  checkuser(e) {
    if (e.target.checked == true) {
      this.createUser = 1;
    }
    else {
      this.createUser = 0;
    }
  }

  // Employee Details Submit API
  activephysicallyHandicapped: boolean; dateOfBirth: any; actuallyConfirmation: any;
  activeattendanceApplicable: boolean; emailId: any; panNumber: any; exemptId: any; uidNumber: any; restrictedTo: any;
  activepfApplicable: boolean; activeEsiApplicable: boolean; activeLwfApplicable: boolean; esiNumber: any;
  employeeObj: any = {}; pfNumber: any; uanNumber: any; empGen: boolean = false;
  submitEmployeeDetails() {
    var pfApplicable = $('#pfApplicable').prop('checked');
    if (pfApplicable == true) {
      pfApplicable = 1;
    } else {
      pfApplicable = 0;
    }
    var attendanceApplicable = $('#attendanceApplicable').prop('checked');
    if (attendanceApplicable == true) {
      attendanceApplicable = 1;
    } else {
      attendanceApplicable = 0;
    }
    var esiApplicable = $('#esiApplicable').prop('checked');
    if (esiApplicable == true) {
      esiApplicable = 1;
    } else {
      esiApplicable = 0;
    }
    var lwfApplicable = $('#lwfApplicable').prop('checked');
    if (lwfApplicable == true) {
      lwfApplicable = 1;
    } else {
      lwfApplicable = 0;
    }
    var physicallyHandicapped = $('#physicallyHandicapped').prop('checked');
    if (physicallyHandicapped == true) {
      physicallyHandicapped = 1;
    } else {
      physicallyHandicapped = 0;
    }
    if (this.userType == 'R0001') {
      if (this.stdRegnId == "" || this.stdRegnId == null) {
        this.toastr.error("Please Enter Student Registration Id");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".stdRegnId").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".stdRegnId").focus();

        return;
      }
    }
    if (this.firstName == "" || this.firstName == null) {
      this.toastr.error("Please Enter First Name");
      // this.closebuttonSelect.nativeElement.click();
      $("html,body").animate(
        {
          scrollTop: $(".firstName").offset().top - 70,
        },
        "slow"
      );
      this.renderer.selectRootElement(".firstName").focus();
      return;
    }


    if (this.lastName == "" || this.lastName == null) {
      this.toastr.error("Please Enter Last Name");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".lastName").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".lastName").focus();
      return;
    }


    if (this.gender == "" || this.gender == null) {
      this.toastr.error("Please Select Gender");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".gender").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".gender").focus();
      return;
    }

    if (this.locationPosted == "" || this.locationPosted == null) {
      this.toastr.error("Please select location Posted");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".locationPosted").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".locationPosted").focus();
      return;
    }
    if (this.emailId == "" || this.emailId == null) {
      this.toastr.error("Please Enter EMail Id");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".EmailId").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".EmailId").focus();

      return;
    }
    if (this.packageCode == "" || this.packageCode == "null") {
      this.toastr.error("PLease Select the Package Code");
      $('html,body').animate({
        scrollTop: $(".packageCode ").offset().top - 70

      },
        'slow');
      this.renderer.selectRootElement(".packageCode").focus();
      return;
    }

    if (this.userType === 'R0002') {

      if (this.employeeType == "" || this.employeeType == null) {
        this.toastr.error("Please Select Employee Type");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".employeeType").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".employeeType").focus();
        return;
      }
      if (this.employeeGroup == "" || this.employeeGroup == null) {
        this.toastr.error("Please Select Employee Group");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".employeeGroup").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".employeeGroup").focus();
        return;
      }

    }
    // if (this.payCategory == "" || this.payCategory == null) {
    //   // this.toastr.error("Please Select Pay Category");
    // this.closebuttonSelect.nativeElement.click()
    //   $('html,body').animate({
    //     scrollTop: $(".payCategory").offset().top - 70
    //   },
    //     'slow');
    //   this.renderer.selectRootElement(".payCategory").focus();
    //   return;
    // }
    // if (this.leaveCategory == "" || this.leaveCategory == null) {
    //   // this.toastr.error("Please select leave Category");
    // this.closebuttonSelect.nativeElement.click()
    //   $('html,body').animate({
    //     scrollTop: $(".leaveCategory").offset().top - 70
    //   },
    //     'slow');
    //   this.renderer.selectRootElement(".leaveCategory").focus();

    //   return;
    // }
    if (this.dateOfJoining == "" || this.dateOfJoining == null) {
      this.toastr.error("Please select Date Of Joining");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".dateOfJoining").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".dateOfJoining").focus();

      return;
    }
    if (this.contactNumber == "" || this.contactNumber == null) {
      this.toastr.error("Please Enter Valid Mobile Number");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".contactNumber").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".contactNumber").focus();

      return;
    }
    if (this.currentDepartment == "" || this.currentDepartment == null) {
      this.toastr.error("Please Select Current Department");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".currentDepartment").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".currentDepartment").focus();
      return;

    }
    if (this.userType === 'R0002') {
      if (!this.contractPeriod && this.employeeType === "ET0002") {
        this.toastr.error("Please select Contract Period");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".contractPeriod").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".contractPeriod").focus();
        return;
      }

      if (this.currentDesignation == "" || this.currentDesignation == null) {
        this.toastr.error("Please Select Current Designation");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".currentDesignation").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".currentDesignation").focus();
        return;
      }

      if (!this.probationPeriod && this.employeeType === "ET0004") {
        this.toastr.error("Please select Probation Period");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".probationPeriod").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".probationPeriod").focus();
        return;
      }
    }

    // if (this.panNumber == "" || this.panNumber == null) {
    //   this.toastr.error("Please Enter PAN Number");
    //   // this.closebuttonSelect.nativeElement.click();
    //   $("html,body").animate(
    //     {
    //       scrollTop: $(".panNumber").offset().top - 70,
    //     },
    //     "slow"
    //   );
    //   this.renderer.selectRootElement(".panNumber").focus();
    //   return;
    // }

    // if (this.uidNumber == "" || this.uidNumber == null) {
    //   // this.toastr.error("Please Enter Aadhar Number");
    // this.closebuttonSelect.nativeElement.click();
    //   $("html,body").animate(
    //     {
    //       scrollTop: $(".uidNumber").offset().top - 70,
    //     },
    //     "slow"
    //   );
    //   this.renderer.selectRootElement(".uidNumber").focus();
    //   return;
    // }
    // if (this.actuallyConfirmation == "" || this.actuallyConfirmation == null) {
    //   this.toastr.error("Please select Actual Confirmation");
    //   $('html,body').animate({
    //     scrollTop: $(".actuallyConfirmation").offset().top
    //   },
    //     'slow');

    //   return;
    // }
    if (pfApplicable == 1) {
      if (this.uanNumber == "" || this.uanNumber == null) {
        this.toastr.error("Please Enter UAN Number");
        $('html,body').animate({
          scrollTop: $(".uanNumber").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".uanNumber").focus();

        return;
      }
    }

    if (pfApplicable == 1) {
      if (this.pfNumber == "" || this.pfNumber == null) {
        this.toastr.error("Please Enter PF Number");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".pfNumber").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".pfNumber").focus();

        return;
      }
    }
    if (this.idProofType == "" || this.idProofType == null) {
      this.toastr.error("Please select ID Proof Type");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".idProofType").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".idProofType").focus();

      return;
    }
    if (this.idProofNo == "" || this.idProofNo == null) {
      this.toastr.error("Please Enter Id Proof Number");
      // this.closebuttonSelect.nativeElement.click()
      $('html,body').animate({
        scrollTop: $(".idProofNo").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".idProofNo").focus();
      return;
    }
    if (this.userType == "R0002") {
      if (this.employCategory == "" || this.employCategory == null) {
        this.toastr.error("Please Select Employee Category");
        // this.closebuttonSelect.nativeElement.click()
        $('html,body').animate({
          scrollTop: $(".employCategory").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".employCategory").focus();
        return;
      }
    }
    // if (this.modeOfPay == "" || this.modeOfPay == null) {
    //   // this.toastr.error("Please select modeOfPay");
    // this.closebuttonSelect.nativeElement.click()
    //   $('html,body').animate({
    //     scrollTop: $(".modeOfPay").offset().top - 70
    //   },
    //     'slow');
    //   this.renderer.selectRootElement(".modeOfPay").focus();

    //   return;
    // }
    var employeeReJoining = $('#employeeReJoining').prop('checked');
    if (employeeReJoining == true) {
      if (!this.previousEmpCode) {
        this.toastr.error("Please Enter Previous Employee Code");
        return;
      }
      if (!this.previousDepartment) {
        this.toastr.error("Please Select Previous Department");
        return;
      }
      if (!this.previousDesignation) {
        this.toastr.error("Please Select Previous Designation");
        return;
      }
    }
    this.employeeObj['organizationId'] = this.newArray.organizationId
    this.employeeObj['institutionId'] = this.locationBusiness ? this.locationBusiness : this.newArray.institutionId;
    this.employeeObj['groupId'] = this.newArray.groupId;
    this.employeeObj['previousEmpCode'] = this.previousEmpCode ? this.previousEmpCode : "";
    this.employeeObj['previousDesignation'] = this.previousDesignation ? this.previousDesignation : "";
    this.employeeObj['previousDepartment'] = this.previousDepartment ? this.previousDepartment : "";
    this.employeeObj['biometricCode'] = this.biometricCode ? this.biometricCode : ""
    // this.employeeObj['employeeName'] = this.displayName;
    this.employeeObj['displayName'] = this.displayName;
    this.employeeObj['firstName'] = this.firstName;
    this.employeeObj['middleName'] = this.middleName ? this.middleName : "";
    this.employeeObj['employeeId'] = this.employeeid;
    this.employeeObj['lastName'] = this.lastName;
    this.employeeObj['mobileNumber'] = this.contactNumber;
    this.employeeObj['employeeType'] = this.employeeType ? this.employeeType : ""
    this.employeeObj['userType'] = this.userType
    this.employeeObj['contractPeriod'] = this.contractPeriod ? Number(this.contractPeriod) : 0;
    this.employeeObj['probationPeriod'] = this.probationPeriod;
    this.employeeObj['contractExpiryDate'] = this.contractExpiryDate ? this.contractExpiryDate : ""
    this.employeeObj['probationaryExpiryDate'] = this.probationaryExpiryDate ? this.probationaryExpiryDate : ""
    this.employeeObj['employeeGroup'] = this.employeeGroup?.toString()
    this.employeeObj['physicallyHandicapped'] = this.physicallyHandicapped;
    this.employeeObj['pfApplicable'] = pfApplicable;
    this.employeeObj['pfNumber'] = this.pfNumber?.toString();
    this.employeeObj['uanNumber'] = this.uanNumber ? this.uanNumber : 0;
    this.employeeObj['modeOfPay'] = this.modeOfPay;
    this.employeeObj['userId'] = this.newArray.loginId;
    this.employeeObj['attendanceApplicable'] = attendanceApplicable;
    this.employeeObj['esiApplicable'] = esiApplicable;
    this.employeeObj['lwfApplicable'] = lwfApplicable;
    this.employeeObj['idProofType'] = this.idProofType
    this.employeeObj['sex'] = this.gender;
    this.employeeObj['employeeImage'] = this.webcamImage ? this.webcamImage : "";
    // if (this?.getDetailsList?.employeeImageFile) {

    //   this.employeeObj['employeeImageFile'] = this?.getDetailsList?.employeeImageFile;
    // }
    // else if (this.DocFileArray[0]?.files && this.DocFileArray[0].files.length > 0) {

    //   this.employeeObj['employeeImageFile'] = this.DocFileArray[0].files[0];
    // }
    // else {
    //   this.employeeObj['employeeImageFile'] = "";
    // }
    this.employeeObj['totalCtc'] = this.totalCtc ? this.totalCtc : "";
    this.employeeObj['dateOfJoining'] = this.dateOfJoining;
    this.employeeObj['dateOfLeaving'] = this.dateOfLeaving ? this.dateOfLeaving : ""
    this.employeeObj['actuallyConfirmation'] = this.actuallyConfirmation ? this.actuallyConfirmation : ""
    if (this.userType == "R0002") {
      this.employeeObj['noticePeriod'] = this.noticePeriod ? this.noticePeriod : 0
    }
    this.employeeObj['stdRegnId'] = this.stdRegnId
    this.employeeObj['dateOfResignation'] = this.dateOfResignation ? this.dateOfResignation : ""
    this.employeeObj['currentDepartment'] = this.currentDepartment ? this.currentDepartment : ""
    this.employeeObj['currentDesignation'] = this.currentDesignation ? this.currentDesignation : ""
    this.employeeObj['payCategory'] = this.payCategory ? this.payCategory : ""
    this.employeeObj['emailId'] = this.emailId
    this.employeeObj['leaveCategory'] = this.leaveCategory ? this.leaveCategory : ""
    this.employeeObj['idProofNo'] = this.idProofNo
    this.employeeObj['locationPosted'] = String(this.locationPosted)
    this.employeeObj['medicalCheckCategory'] = this.medicalCheckCategory ? this.medicalCheckCategory : ""
    this.employeeObj['medicalCheckStatus'] = this.medicalCheckStatus ? this.medicalCheckStatus : ""
    this.employeeObj['exemptId'] = this.exemptId
    this.employeeObj['uidNumber'] = this.uidNumber?.toString();
    this.employeeObj['restrictedTo'] = this.restrictedTo?.toString()
    this.employeeObj['esiNumber'] = this.esiNumber?.toString()
    this.employeeObj['panNumber'] = this.panNumber?.toString();
    // this.employeeObj['terminalId'] = this.newArray.terminalId;
    this.employeeObj['formCode'] = "PG0001";
    // this.employeeObj['createUser'] = this.createUser;
    this.employeeObj['employCategory'] = this.employCategory?.toString()
    this.empGen = true
    if (this.employeeCode) {
      if (this.createUser == 1 && (this.userActiveStatus == 0 || this.userActiveStatus == undefined)) {
        this.employeeObj['createUser'] = this.createUser;
      }
      this.empGen = true
      this.employeeObj['id'] = this.empGeneralId;
      this.employeeObj['employeeCode'] = this.employeeCode
      this.http.post(globals.EmployeeMaster.updateEmployeeGen, JSON.stringify(this.employeeObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            this.employeeGeneralDetails = data['result'];
            this.employeeid = this.employeeGeneralDetails['employeeId'];
            this.employeeCode = this.employeeGeneralDetails['employeeCode'];
            // ($('#personalInfo') as any).tab('show')
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.router.navigate(['/master/employee-master-list'])
            this.employeeObj = {};
            this.empGen = true
            // this.router.navigateByUrl('//master/employee-master-list');
            // this.closebuttonSelect.nativeElement.click();
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
            this.empGen = false
          }
        }
      )
    } else {
      const currentUrl = new URL(window.location.href);
      // const baseUrl = `${currentUrl.protocol}//${currentUrl.host}`;
      const baseUrl = globals.OriginGlobal;
      const payload = { baseUrl: baseUrl };

      this.employeeObj['url'] = baseUrl;
      this.employeeObj['url'] = globals.OriginGlobal;
      this.empGen = true
      // this.employeeObj['sendMail'] = this.active;

      if (this.createUser == 1) {
        this.employeeObj['createUser'] = this.createUser;
      }
      this.employeeObj['employCategory'] = this.employCategory

      this.http.post(globals.EmployeeMaster.createEmployee, JSON.stringify(this.employeeObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            this.employeeGeneralDetails = data['result'];
            this.employeeid = this.employeeGeneralDetails['employeeId'];
            this.userType = this.employeeGeneralDetails['userType'];
            // ($('#personalInfo') as any).tab('show')
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            let empUserType = {
              "userType": this.userType
            }
            localStorage.setItem('empUserType', JSON.stringify(empUserType));
            this.router.navigate(['/master/employee-master-list'])
            // this.closebuttonSelect.nativeElement.click()
            this.active = ""
            let webcamImage = this?.getDetailsList['employeeImage'];
            let image
            webcamImage = webcamImage ? webcamImage : ""
            if (webcamImage == "") {
              image = ""
            }
            else {
              image = '<th class="p-0" rowspan="5" style="text-align: left;"><div class="webcam-image"><img style="width: 75px;height: 75px;" src=' + webcamImage + ' /></div></th>'
            }
            this.empGen = true
            // this.router.navigateByUrl('/master/employee-master-list');
            // this.closebuttonSelect.nativeElement.click();
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
            this.empGen = false
          }
        }
      )
    }
  }

  validatemobile(e) {
    if (e.length < 6) {
      this.contactNumber = ""
      this.toastr.error("Please Enter Valid Contact Number");
      // $('html,body').animate({
      //   scrollTop: $(".contactNumber").offset().top - 70
      // },
      //   'slow');
      // this.renderer.selectRootElement(".contactNumber").focus();
      return;
    }
  }

  // onlyLetters(event) {
  //   return (event.charCode == 32) || (event.charCode > 96 && event.charCode < 123) || (event.charCode > 64 && event.charCode < 91)
  // }
  personalInfoTab() {
    $("#flexCheckDefault").prop("checked", true);
    this.addressDiv = true;
    // this.checkAddress = true;
  }
  // Personal Details Submit API
  personalObject: any = {}
  submitPersonalInfo() {
    if (this.contactNumber == "" || this.contactNumber == null || this.contactNumber == undefined) {
      this.toastr.error("Please Enter Valid Mobile Number");
      $('html,body').animate({
        scrollTop: $(".contactNumber").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".contactNumber").focus();
      return;
    }
    if (this.address == "" || this.address == null) {
      this.toastr.error("Please Enter Address");
      $('html,body').animate({
        scrollTop: $(".address").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".address").focus();
      return;
    }
    if (this.pinCode == "" || this.pinCode == null) {
      this.toastr.error("Please Enter Pincode");
      $('html,body').animate({
        scrollTop: $(".pinCode").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".pinCode").focus();
      return;
    }
    if (this.postOffice == "" || this.postOffice == null) {
      this.toastr.error("Please Select Post Office");
      $('html,body').animate({
        scrollTop: $(".postOffice").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".postOffice").focus();
      return;
    }
    var defaultStatus = $("#flexCheckDefault").prop("checked");
    if (defaultStatus == true) {
      defaultStatus = this.parmanentCountry = this.country ? this.country : 0;
      this.permanentAddress = this.address;
      this.permanentdistrictNameValue = this.districtValueName ? this.districtValueName : 0;
      this.permanentPostOffice = this.postOffice ? this.postOffice : "";
      this.parmanentPincode = this.pinCodeValue ? this.pinCodeValue : 0;
      this.parmanentstate = this.state ? this.state : 0;
      this.permanentTaluk = this.talukValue ? this.talukValue : 0;
    } else {
      defaultStatus = 0;
      if (this.permanentAddress == "" || this.permanentAddress == null) {
        this.toastr.error("Please Enter Employee Address");
        $('html,body').animate({
          scrollTop: $(".permanentAddress").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".permanentAddress").focus();

        return;
      }
    }
    if (this.dateOfBirth == "" || this.dateOfBirth == null) {
      this.toastr.error("Please Enter Employee date Of Birth");
      $('html,body').animate({
        scrollTop: $(".dateOfBirth").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".dateOfBirth").focus();

      return;
    }

    var defaultStatus = $("#flexCheckDefault").prop("checked");
    if (defaultStatus == true) {
      defaultStatus = 1;
      this.personalObject["parmanentCountry"] = this.country ? this.country : 0;
      this.personalObject["permanentAddress"] = this.personalObject["resAddress"];
      this.personalObject["permanentdistrict"] = this.district ? this.district : 0;
      this.personalObject["permanentPostOffice"] = this.postOffice
        ? this.postOffice
        : "";
      this.personalObject["parmanentPincode"] = this.pinCodeValue
        ? this.pinCodeValue
        : 0;
      this.personalObject["parmanentstate"] = this.state ? this.state : 0;
      this.personalObject["permanentTaluk"] = this.talukValue ? this.talukValue : 0;
    } else {
      defaultStatus = 0;
      if (this.permanentAddress == "" || this.permanentAddress == null) {
        this.toastr.error("Please Enter Permananet Address");
        $("html,body").animate(
          {
            scrollTop: $(".permanentAddress").offset().top - 70,
          },
          "slow"
        );
        this.renderer.selectRootElement(".permanentAddress").focus();
        return;
      }
      if (
        this.parmanentPincodeValue == "" ||
        this.parmanentPincodeValue == null
      ) {
        this.toastr.error("Please Enter Permanent Pincode");
        $("html,body").animate(
          {
            scrollTop: $(".parmanentPincodeValue").offset().top - 70,
          },
          "slow"
        );
        this.renderer.selectRootElement(".parmanentPincodeValue").focus();
        return;
      }

      if (this.permanentPostOffice == "" || this.permanentPostOffice == null || this.permanentPostOffice == 0) {
        this.toastr.error("Please Select Permanent Post Office ");
        $("html,body").animate(
          {
            scrollTop: $(".permanentPostOffice").offset().top - 70,
          },
          "slow"
        );
        return;
      }
      if (this.permanentTaluk == "" || this.permanentTaluk == null) {
        this.toastr.error("Please Select Permanent taluk");
        $("html,body").animate(
          {
            scrollTop: $(".permanentTaluk").offset().top - 70,
          },
          "slow"
        );
        return;
      }
      if (
        this.permanentDistrictValueDetail == "" ||
        this.permanentDistrictValueDetail == null
      ) {
        this.toastr.error("Please Select Permanent District");
        $("html,body").animate(
          {
            scrollTop: $(".permanentDistrictValueDetail").offset().top - 70,
          },
          "slow"
        );
        this.renderer.selectRootElement(".permanentDistrictValueDetail").focus();
        return;
      }
      if (
        this.parmanentStateDetails == "" ||
        this.parmanentStateDetails == null
      ) {
        this.toastr.error("Please Select Permanent State");
        $("html,body").animate(
          {
            scrollTop: $(".parmanentStateDetails").offset().top - 70,
          },
          "slow"
        );
        this.renderer.selectRootElement(".parmanentStateDetails").focus();
        return;
      }
      if (
        this.parmanentCountryDetails == "" ||
        this.parmanentCountryDetails == null
      ) {
        this.toastr.error("Please Select Permanent Country");
        $("html,body").animate(
          {
            scrollTop: $(".parmanentCountryDetails").offset().top - 70,
          },
          "slow"
        );
        this.renderer.selectRootElement(".genparmanentCountryDetailsder").focus();
        return;
      }

    }
    this.personalObject['organizationId'] = this.newArray.organizationId;
    this.personalObject['institutionId'] = this.newArray.institutionId;
    this.personalObject['groupId'] = this.newArray.groupId;
    this.personalObject['userId'] = this.newArray.loginId;
    this.personalObject['employeeId'] = this.employeeid;
    this.personalObject['employeeCode'] = this.employeeCode;
    // this.employeeObj['totalCtc'] = this.totalCtc
    this.personalObject['address'] = this.address;
    this.personalObject['dateOfBirth'] = this.dateOfBirth;
    this.personalObject['age'] = this.age;
    this.personalObject['bloodGroup'] = this.bloodGroup ? this.bloodGroup : "";
    // this.personalObject['maritalStatus'] = this.maritalStatus;
    this.personalObject['motherTongue'] = this.motherTongue ? this.motherTongue : "";
    this.personalObject['religion'] = this.religion ? this.religion : "";
    this.personalObject['caste'] = this.caste ? this.caste : "";
    this.personalObject['emergencyContactPerson'] = this.emergencyContactPerson ? this.emergencyContactPerson : "";
    this.personalObject['emergencyContactNumber'] = this.emergencyContactNumber ? this.emergencyContactNumber : "";
    this.personalObject['relation'] = this.relation ? this.relation : "";
    this.personalObject['contactNumber'] = this.contactNumber;
    this.personalObject['passportNumber'] = this.passportNumber;
    this.personalObject['dateOfIssue'] = this.issueDate;
    this.personalObject['dateOfExpiry'] = this.expiryDate;
    this.personalObject['placeIssued'] = this.placeOfIssue;
    // this.personalObject["city"] = this.taluk ? this.taluk : 0;
    this.personalObject["state"] = this.state ? this.state : 0;
    this.personalObject["postOffice"] = this.postOffice;
    this.personalObject["country"] = this.country ? this.country : 0;
    this.personalObject["taluk"] = this.talukValue ? this.talukValue : 0;
    this.personalObject["district"] = this.district ? this.district : 0;
    this.personalObject["pinCode"] = this.pinCode ? this.pinCode : "";
    this.personalObject["isResAddSameAsPermanentAdd"] = this.isResAddSameAsPermanentAdd;
    this.personalObject["checkAddress"] = this.checkaddress ? this.checkaddress : "";
    this.personalObject["resAddress"] = this.permanentAddress;
    this.personalObject["resPinCode"] = this.parmanentPincodeValue;
    this.personalObject["resPostOffice"] = this.permanentPostOffice;
    this.personalObject["resTaluk"] = this.permanentTaluk ? this.permanentTaluk : 0;
    this.personalObject["resDistrict"] = this.permanentDistrictValueDetail ? this.permanentDistrictValueDetail : this.permanentdistrict;
    this.personalObject["resState"] = this.parmanentStateDetails ? this.parmanentStateDetails : this.parmanentState;
    this.personalObject["resCountry"] = this.parmanentCountryDetails ? this.parmanentCountryDetails : this.parmanentCountry;
    this.personalObject['formCode'] = "PG0001";
    if (this.personalId) {
      this.personalObject['id'] = this.personalId;
      this.http.post(globals.EmployeeMaster.updateEmployeePersonal, JSON.stringify(this.personalObject), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createEmpPersonaldetails, JSON.stringify(this.personalObject), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.getEmpDetails(this.id)
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }

  // Salary Details Submit API
  bankHide: boolean = false
  submitSalaryInfo() {
    this.bankHide = true;
    this.salaryObj['organizationId'] = this.newArray.organizationId;
    this.salaryObj['institutionId'] = this.newArray.institutionId;
    this.salaryObj['groupId'] = this.newArray.groupId;
    this.salaryObj['employeeId'] = this.employeeid;
    this.salaryObj['userId'] = this.newArray.loginId;
    this.salaryObj['children'] = this.childrenBankArray;
    this.salaryObj['formCode'] = "PG0001";
    this.salaryObj['employeeCode'] = this.employeeCode;
    if (this.childrenBankArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Atleast 1 Line Item To Submit",
      });
      this.bankHide = false;
      return;
    }
    if (this.bankId) {
      this.salaryObj['id'] = this.bankId;
      this.http.post(globals.EmployeeMaster.updateEmployeeBankDetails, JSON.stringify(this.salaryObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.bankHide = true;
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
            this.bankHide = false;
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createemployeebankdetails, JSON.stringify(this.salaryObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.bankHide = true;
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
            this.bankHide = false;
          }
        },
      );
    }

  }
  //ER Details Submit API
  submitERDInfo() {
    this.erdObj['organizationId'] = this.newArray.organizationId;
    this.erdObj['institutionId'] = this.locationBusiness ? this.locationBusiness : this.newArray.institutionId;
    this.erdObj['groupId'] = this.newArray.groupId;
    this.erdObj['employeeId'] = this.employeeid;
    this.erdObj['userId'] = this.newArray.loginId
    this.erdObj['empCode'] = this.employeeCode;
    this.childrenErArray = []
    //this.childrenErArray = this.erCodeList;
    // this.childrenErArray = this.childrenErArray.map(x => {
    //   return {
    //     erCode: x.text2,
    //     erDescription: x.id,
    //     erCategory: x.text3,
    //     amount: x.amount,
    //     toDate: moment(x.toDate).format('YYYY-MM-DD'),
    //     fromDate: moment(x.fromDate).format('YYYY-MM-DD'),
    //     //id: x.id,
    //   }
    // })

    // this.erdObj['formCode'] = "PG0001";
    if (this.erId) {
      this.childrenErArray = this.erSalaryArray;
      this.childrenErArray = this.childrenErArray.map(x => {
        return {
          erCode: x.erCodes,
          erDescription: x.erDescription,
          erCategory: x.erCategory,
          amount: x.amount,
          toDate: moment(x.toDate).format('YYYY-MM-DD'),
          fromDate: moment(x.fromDate).format('YYYY-MM-DD'),
          id: x.id,
          sequence: x.sequence,
        }
      })
      this.erdObj['children'] = this.childrenErArray;
      this.http.post(globals.EmployeeMaster.updateEmployeeERDetails, JSON.stringify(this.erdObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            this.getListSalary();
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.childrenErArray = this.erSalaryArray;
      this.childrenErArray = this.childrenErArray.map(x => {
        return {
          erCode: x.erCodes,
          erDescription: x.erDescription,
          erCategory: x.erCategory,
          amount: x.amount,
          //toDate: moment(x.toDate).format('YYYY-MM-DD'),
          // fromDate: moment(x.fromDate).format('YYYY-MM-DD'),
          sequence: x.sequence,
        }
      })
      this.erdObj['children'] = this.childrenErArray;
      this.http.post(globals.EmployeeMaster.createemployeeerdetails, JSON.stringify(this.erdObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            this.getListSalary();
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }
  //Market Allowance Details Submit API
  submitMATALLInfo() {
    if (this.childrenAllowanceArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Allowence Details To Submit",
      });
      return;
    }
    this.matAllowObj['organizationId'] = this.newArray.organizationId;
    this.matAllowObj['institutionId'] = this.newArray.institutionId;
    this.matAllowObj['groupId'] = this.newArray.groupId;
    this.matAllowObj['employeeId'] = this.employeeid;
    this.matAllowObj['employeeCode'] = this.employeeCode;
    this.matAllowObj['userId'] = this.newArray.loginId
    this.matAllowObj['formCode'] = "PG0001";
    this.matAllowObj['children'] = this.childrenAllowanceArray;
    if (this.markettingId) {
      this.http.post(globals.EmployeeMaster.updateEmployeeMarketting, JSON.stringify(this.matAllowObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createemployeemarkettingallowance, JSON.stringify(this.matAllowObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }
  //fixedDeduction Submit API
  submitFixedDeduction() {
    if (this.childFixedDedArray.length <= 0) {
      Swal.fire({
        text: "Please Enter FixedDeduction To Submit",
      });
      return;
    }

    this.fixDeductionObj['organizationId'] = this.newArray.organizationId;
    this.fixDeductionObj['institutionId'] = this.newArray.institutionId;
    this.fixDeductionObj['groupId'] = this.newArray.groupId;
    this.fixDeductionObj['employeeId'] = this.employeeid;
    this.fixDeductionObj['employeeCode'] = this.employeeCode;
    this.fixDeductionObj['userId'] = this.newArray.loginId;
    this.fixDeductionObj['formCode'] = "PG0001";
    this.fixDeductionObj['children'] = this.childFixedDedArray;
    if (this.fixedId) {
      this.http.post(globals.EmployeeMaster.updateEmployeeFixed, JSON.stringify(this.fixDeductionObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createhmsempfixdedction, JSON.stringify(this.fixDeductionObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }
  //Family Info Submit API
  submitFamilyDetails() {
    if (this.childFamilyArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Family Details To Submit",
        icon: 'warning'
      });
      return;
    }
    for (let i = 0; i < this.childFamilyArray.length; i++) {
      if (!this.childFamilyArray[i].relationshipCode || !this.childFamilyArray[i].relationName || !this.childFamilyArray[i].dateOfBirth
        || !this.childFamilyArray[i].sex || !this.childFamilyArray[i].maritalStatus) {
        Swal.fire({
          text: "Please Fill All Mandatory Fields",
          icon: 'warning'
        });
        return
      }
    }
    this.familyDetailsObj['organizationId'] = this.newArray.organizationId;
    this.familyDetailsObj['institutionId'] = this.newArray.institutionId;
    this.familyDetailsObj['groupId'] = this.newArray.groupId;
    this.familyDetailsObj['employeeId'] = this.employeeid;
    this.familyDetailsObj['userId'] = this.newArray.loginId;
    this.familyDetailsObj['formCode'] = "PG0001";
    this.childFamilyArray = this.childFamilyArray.map(({ serialNumber, employeeId, ...rest }) => rest)
    this.familyDetailsObj['children'] = this.childFamilyArray;
    if (this.familyId) {
      this.http.post(globals.EmployeeMaster.updateEmployeeFamily, JSON.stringify(this.familyDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createhmsempfamilydetails, JSON.stringify(this.familyDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
            this.getEmpDetails(this.id)
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }

  //course Details Submit API
  /**
   * linking course details 
   * @returns 
   */
  CourseDetailsObj: any = {}
  submitCourseDetails() {
    if (this.tutorchildArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Course Details To Submit",
        icon: 'warning'
      });
      return;
    }
    this.CourseDetailsObj['organizationId'] = this.newArray.organizationId;
    this.CourseDetailsObj['institutionId'] = this.newArray.institutionId;
    this.CourseDetailsObj['groupId'] = this.newArray.groupId;
    this.CourseDetailsObj['employeeId'] = this.employeeid;
    this.CourseDetailsObj['userType'] = this.userType;
    this.CourseDetailsObj['userId'] = this.newArray.loginId;
    this.CourseDetailsObj['formCode'] = "PG0001";
    if (this.userType == "R0002") {
      this.CourseDetailsObj['children'] = this.tutorchildArray.map(({ serialNumber, ...rest }) => rest);
    } else {
      this.CourseDetailsObj['studentDetails'] = this.tutorchildArray.map(({ serialNumber, ...rest }) => rest);
    }
    if (this.CourseDetailId) {
      this.http.post(globals.EmployeeMaster.updateCourseDetails, JSON.stringify(this.CourseDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createCourseDetails, JSON.stringify(this.CourseDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.getEmpDetails(this.id)
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }
  //Education Info Submit API
  submitEducationInfo() {
    if (this.childEduArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Education Info To Submit",
      });
      return
    }
    for (let i = 0; i < this.childEduArray.length; i++) {
      if (!this.childEduArray[i].educationLevel || !this.childEduArray[i].discipline || !this.childEduArray[i].institution || !this.childEduArray[i].university ||
        !this.childEduArray[i].percentage || !this.childEduArray[i].yearOfPassing || !this.childEduArray[i].certificateId) {
        Swal.fire({
          text: "Please Fill All Mandatory Fields",
          icon: 'warning'
        });
        return
      }
    }
    this.educationDetailsObj['organizationId'] = this.newArray.organizationId;
    this.educationDetailsObj['institutionId'] = this.newArray.organizationId;
    this.educationDetailsObj['groupId'] = this.newArray.organizationId;
    this.educationDetailsObj['employeeId'] = this.employeeid;
    this.educationDetailsObj['children'] = this.childEduArray;
    // this.educationDetailsObj['employeeCode'] = this.employeeCode;
    this.educationDetailsObj['userId'] = this.newArray.loginId;
    this.educationDetailsObj['formCode'] = "PG0001";
    if (this.educationalId) {
      this.http.post(globals.EmployeeMaster.updateEmployeeEducation, JSON.stringify(this.educationDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }
    else {
      this.http.post(globals.EmployeeMaster.createhmsempeducation, JSON.stringify(this.educationDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
            this.getEmpDetails(this.id)
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }
  //Job Information
  submitJoInfo() {
    if (this.childJobArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Job Info To Submit",
        icon: "warning"
      });
      return;
    }
    for (let i = 0; i < this.childJobArray.length; i++) {
      if (!this.childJobArray[i].companyName || !this.childJobArray[i].fromDate || !this.childJobArray[i].toDate || !this.childJobArray[i].experienceMonths || !this.childJobArray[i].departmentCode || !this.childJobArray[i].designationCode) {
        Swal.fire({
          text: "Please Enter Job Info To Submit",
          icon: "warning"
        });
        return;
      }
    }
    this.jodDetailsInfoObj['organizationId'] = this.newArray.organizationId;
    this.jodDetailsInfoObj['institutionId'] = this.newArray.organizationId;
    this.jodDetailsInfoObj['groupId'] = this.newArray.organizationId;
    this.jodDetailsInfoObj['employeeId'] = this.employeeid;
    // this.jodDetailsInfoObj['employeeCode'] = this.employeeCode;
    this.jodDetailsInfoObj['children'] = this.childJobArray.map(({ serialNo, ...rest }) => rest);
    this.jodDetailsInfoObj['userId'] = this.newArray.loginId;
    this.jodDetailsInfoObj['formCode'] = "PG0001";
    if (this.jobDetailsId) {
      this.http.post(globals.EmployeeMaster.updateEmployeeJob, JSON.stringify(this.jodDetailsInfoObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createhmsepjobdetails, JSON.stringify(this.jodDetailsInfoObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.getEmpDetails(this.id)
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }

  }

  //cancel button
  cancelJoInfo() {
    this.JobInfo.companyName = ""
    this.JobInfo.fromDate = ""
    this.JobInfo.toDate = ""
    this.JobInfo.experienceMonths = ""
    this.JobInfo.departmentCode = ""
    this.JobInfo.designationCode = ""
    this.JobInfo.jobStatus = ""
    this.childJobArray = []
  }

  onSuspensionDateChange() {

    // Calculate the maximum revoke date allowed (93 days after suspension date)
    if (this.setMinRevokeDate || this.SuspensionDetails.suspensionDate) {
      const susmaxDate = new Date(this.SuspensionDetails.suspensionDate);

      const revokemaxDate = susmaxDate.setDate(susmaxDate.getDate() + 93);
      this.maxRevokeDate = this.datePipe.transform(revokemaxDate, 'dd-MM-yyyy', 'en-US');
      this.suspensionDateSelected = true;
    }
  }
  validatedays() {
    if (this.SuspensionDetails.noOfDays > 93) {
      this.toastr.error("Number of Days Should not be more than Three months ");
      this.SuspensionDetails.noOfDays = ""
      this.SuspensionDetails.revokeDate = this.SuspensionDetails.suspensionDate;


    }
  }

  validatesuspension() {
    // if (this.SuspensionDetails.suspensionDate && this.SuspensionDetails.noOfDays) {
    //   const suspensionDate = new Date(this.SuspensionDetails.suspensionDate);
    //   const noOfDays = this.SuspensionDetails.noOfDays;
    //   const revokeDate = new Date(suspensionDate.getTime() + noOfDays * 24 * 60 * 60 * 1000);
    //   this.SuspensionDetails.revokeDate = revokeDate.toISOString().split('T')[0];
    if (this.SuspensionDetails.suspensionDate && this.SuspensionDetails.noOfDays) {
      const suspensionDate = new Date(this.SuspensionDetails.suspensionDate);
      const noOfDays = this.SuspensionDetails.noOfDays;
      const revokeDate = new Date(suspensionDate.getTime() + noOfDays * 24 * 60 * 60 * 1000);
      this.SuspensionDetails.revokeDate = revokeDate.toISOString().split('T')[0];
    } else if (this.SuspensionDetails.suspensionDate && !Number(this.SuspensionDetails.revokeDate)) {
      // If suspension date is set and revoke date is cleared, set revoke date to suspension date
      this.SuspensionDetails.revokeDate = this.SuspensionDetails.suspensionDate;
    }
  }

  calculateNumberOfDays() {
    if (this.SuspensionDetails.suspensionDate && this.SuspensionDetails.revokeDate) {
      const suspensionDate = new Date(this.SuspensionDetails.suspensionDate);
      const revokeDate = new Date(this.SuspensionDetails.revokeDate);
      const timeDifference = Math.abs(revokeDate.getTime() - suspensionDate.getTime());
      this.SuspensionDetails.noOfDays = Math.ceil(timeDifference / (1000 * 3600 * 24));
      this.validatedays()
    } else if (this.SuspensionDetails.noOfDays = null) {
      //this.SuspensionDetails.noOfDays = null;
      this.SuspensionDetails.revokeDate = this.SuspensionDetails.suspensionDate;
    }
  }

  setMinRevokeDate: any
  setminRevokeDate() {
    // Set the minimum revoke date to be the suspension date
    if (!this.SuspensionDetails.suspensionDate) {
      this.setMinRevokeDate = this.getToday()
    } else if (this.SuspensionDetails.suspensionDate) {
      this.setMinRevokeDate = this.SuspensionDetails.suspensionDate;
    }
  }

  //Suspension Details Submit
  submitSuspensionDetails() {
    if (this.childSuspArray.length == null || this.childSuspArray.length == undefined || this.childSuspArray.length == 0) {
      Swal.fire({
        text: 'Please Fill All Mandatory Fields..!',
        icon: 'error'
      });
      return;
    }
    for (let i = 0; i < this.childSuspArray.length; i++) {
      if (!this.childSuspArray[i].suspensionDate || !this.childSuspArray[i].noOfDays || !this.childSuspArray[i].revokeDate ||
        !this.childSuspArray[i].suspensionReason || !this.childSuspArray[i].remarks) {
        Swal.fire({
          text: 'Please Fill All Mandatory Fields..!',
          icon: 'error'
        });
        return;
      }
    }
    this.suspensionDetObj['organizationId'] = this.newArray.organizationId;
    this.suspensionDetObj['institutionId'] = this.newArray.institutionId;
    this.suspensionDetObj['groupId'] = this.newArray.groupId;
    this.suspensionDetObj['employeeId'] = this.employeeid;
    this.suspensionDetObj['children'] = this.childSuspArray;
    this.suspensionDetObj['userId'] = this.newArray.loginId;
    this.suspensionDetObj['formCode'] = "PG0001";
    if (this.suspentionDetailId) {
      this.http.post(globals.EmployeeMaster.updateEmployeeSuspension, JSON.stringify(this.suspensionDetObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
          }
          else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    } else {
      this.http.post(globals.EmployeeMaster.createhmsempsuspensionDetails, JSON.stringify(this.suspensionDetObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.getEmpDetails(this.id)
            // this.loading = false;
            // this.router.navigateByUrl('/master/employee-master-list');
          }
          else {
            // this.loading = false;
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        },
      );
    }
  }

  role: any; userNames: string
  userValue: any = []; userslist: any = []; listObj: any = {};
  getusername(e: any) {
    let temp = [];
    this.authObj.userNames = '';
    // this.userslist = [];
    // this.listObj['organizationId'] = 1
    // this.listObj['institutionId'] = this.locationBusiness ? this.locationBusiness : 1
    // this.listObj['groupId'] = 1
    // this.listObj['currentDesignation'] = e.id ? e.id : "";
    // // this.authObj.role = "";
    // // this.authObj.userNames = "";

    // this.http.post(globals.EmployeeMaster.employeeList, JSON.stringify(this.listObj), { headers: globals.HeaderValue1 }).subscribe(
    //   (data: { result: any }) => {
    //     if (data.result.length !== 0) {
    //       this.userValue = data['result'];
    //       for (let i = 0; i < this.userValue.length; i++) {
    //         this.userNames = this.userValue[i].userNames;
    //       }
    //       if (this.userValue.length > 0) {
    //         this.userValue.forEach((element: { employeeCode: any; displayName: any; userNames: any; employeeName: any }) => {
    //           temp.push({ id: element.employeeCode, text: element.displayName, userNames: element.userNames });
    //         });
    //         this.userslist = temp;
    //       }
    //     }
    //   }
    // );
  }


  authorDetailsObj: any = {}
  //Authorization Details Submit
  submitAuthorDetails() {
    // if(this.authObj.authorType == null || this.authObj.authorType == 0 ||this.authObj.authorType == undefined && 
    //   this.authObj.Role == null || this.authObj.Role == 0 ||this.authObj.Role == undefined && 
    //   this.authObj.userEmpName == null || this.authObj.userEmpName == 0 ||this.authObj.userEmpName == undefined){
    //     Swal.fire({
    //       text: "Please Fill All Mandatory Fields...!",
    //       icon: 'error'
    //     });
    //   }else{
    if (this.childauthArray.length <= 0) {
      Swal.fire({
        text: "Please Enter Authorization Level To Submit",
      });
      return;
    } else {
      this.authorDetailsObj['organizationId'] = this.newArray.organizationId;
      this.authorDetailsObj['institutionId'] = this.newArray.institutionId;
      this.authorDetailsObj['groupId'] = this.newArray.organizationId;
      this.authorDetailsObj['employeeId'] = this.employeeid;
      this.authorDetailsObj['employeeCode'] = this.employeeCode;
      this.authorDetailsObj['childrens'] = this.childauthArray;
      this.authorDetailsObj['userId'] = this.newArray.loginId;
      this.authorDetailsObj['formCode'] = "PG0001";
      if (this.AuthorDetailId) {
        this.authorDetailsObj['id'] = this.AuthorDetailId;
        this.http.post(globals.EmployeeMaster.updateAuthorDetails, JSON.stringify(this.authorDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            if (data['error'] == false) {
              Swal.fire({
                text: data['message'],
                icon: 'success'
              });
            }
            else {
              Swal.fire({
                text: data['message'],
                icon: 'error'
              });
            }
          },
        );
      } else {
        this.http.post(globals.EmployeeMaster.createAuthorDetails, JSON.stringify(this.authorDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            if (data['error'] == false) {
              Swal.fire({
                text: data['message'],
                icon: 'success'
              });
              // this.loading = false;
              // this.router.navigateByUrl('/master/employee-master-list');
            }
            else {
              // this.loading = false;
              Swal.fire({
                text: data['message'],
                icon: 'error'
              });
            }
          },
        );
      }
      // }
    }
  }


  //fileUpload
  imageUrls: any;
  onFileChange(event) {
    this.DocFileArray = [];
    this.fileDetails = {};
    if (event.target.files && event.target.files[0]) {
      this.fileData = event.target.files;
      if (this.fileData[0].size > 2000000) {
        Swal.fire({
          text: 'Image Size Should Not Exceed 2Mb',
          icon: 'error'
        });
        this.fileData = "";
      }
      else {
        for (let i = 0; i < this.fileData.length; i++) {
          let TemFiles: any = [];
          this.fileDetails = {
            documentDesc: '',
            // size: '',
            fileType: '',
            filePath: ''
          };
          var reader = new FileReader();
          reader.onload = (event: any) => {
            TemFiles.push(event.target.result);
          }
          reader.readAsDataURL(event.target.files[i]);
          this.fileDetails['documentDesc'] = this.fileData[i].name;
          this.documentDescription = this.fileData[i].name;
          // this.fileDetails['size'] = this.fileData[i].size;
          this.fileDetails['fileType'] = this.fileData[i].type;
          this.documentType = this.fileData[i].type;
          this.fileDetails['filePath'] = TemFiles;
          this.DocFileArray.push(this.fileDetails);
        }
      }
    }
  }

  //view documents
  ImageView: any;
  ViewUpload(value) {
    this.ImageView = value;
    // this.ImageView = this.sanitizer.bypassSecurityTrustResourceUrl(value);
    let printContents, popupWin;
    popupWin = window.open("", "_blank", "top=0,left=0,height=100%,width=auto");
    popupWin.document.open();
    popupWin.document.write(`
      <html>
        <head>
        </head>
        <style>
        </style>
    <body>
    <object data="${value}" width="100%" height="501" style="height: 100vh;"></object>
    </body>
      </html>`);
    popupWin.document.close();

  }

  validateNoticePeriod() {
    if (this.noticePeriod > 92) {
      this.noticePeriod = ""
      Swal.fire({
        text: "Maximum Notice Period Is 92 Days",
        icon: "warning"
      })
    } else {
      null
    }
  }
  //ID Proof

  IDProofNumberList = [];
  idProofTypel = [];
  defaultIdProof: any;
  getIDProofNumberList() {

    let list = {
      codeId: "IDP",
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
    }
    let IDProofNumberTemp = [];
    this.http
      .post(
        globals.SystemCodes.getbyidsystemCode,
        JSON.stringify(list),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        this.IDProofNumberList = data["result"];
        this.IDProofNumberList.forEach((element) => {
          IDProofNumberTemp.push({
            id: element.applicationCode,
            text: element.applicationCodeDesc,
          });
          if (element.defaultStatus == 1) {
            this.defaultIdProof = element.id;
          }
        });
        IDProofNumberTemp.sort(globals.distinctCompare);
        this.idProofTypel = IDProofNumberTemp;
      });
  }
  mxLength: number;
  ipAppCode: any;
  demoDetailsForId: any;
  idValue: any = "ID Proof"; idProofTypee: any;
  idProofeHideForPassport: boolean = true;
  hideAdharNumber: boolean = false;
  otherTextHide: boolean = true; idProofeID: any;
  selidProofType(e) {
    this.IdCardErrorValidation = "";
    if (!this.id) {
      this.idProofTypee = e.id;
    }
    else {
      this.idProofTypee = e;
    }
    this.IDProofNumberList.forEach((element) => {
      if (e.id == element.applicationCode) {
        this.idValue = element.applicationCodeDesc;
        this.ipAppCode = element.applicationCode;
      }
    });
    if (this.idProofTypee != this.idProofType) {
      this.demoDetailsForId = false;
    }
    if (this.idProofeID == this.idProofTypee) {
      this.idProofNo = this.idProofeNum;
      this.demoDetailsForId = true;
    } else {
      this.idProofNo = "";
      this.demoDetailsForId = false;
    }

    if (this.ipAppCode == "IDP0003") {
      this.idProofeHideForPassport = false;
    } else {
      this.idProofeHideForPassport = true;
    }

    if (this.ipAppCode == "IDP0001") {
      this.mxLength = 12;
      const charCode = (event as KeyboardEvent).charCode;
      const isAllowedChar = (charCode >= 48 && charCode <= 57);
      this.idProofeAdhar = false;
      this.idProofeForOther = true;
    } else if (this.ipAppCode == "IDP0002") {
      this.placeHolder = "Pan Card Number"
      this.mxLength = 10;
      this.idProofeAdhar = true;
      this.idProofeForOther = false;
    }
    else if (this.ipAppCode == "IDP0003") {
      this.placeHolder = "Passport Number"
      this.mxLength = 9;
      this.idProofeAdhar = true;
      this.idProofeForOther = false;
    }
    else if (this.ipAppCode == "IPD0005") {
      this.placeHolder = "Ration Card Number"
      this.mxLength = 20;
      this.idProofeAdhar = true;
      this.idProofeForOther = false;
    }
    else if (this.ipAppCode == "IDP0004") {
      this.placeHolder = "Voter ID Number"
      this.mxLength = 10;
      this.idProofeAdhar = true;
      this.idProofeForOther = false;
    }
    else {
      this.idProofeAdhar = true;
      this.idProofeForOther = false;
      // this.mxLength = 20;
    }
  }

  //ID Proof Number

  demographicDetailList: any;
  paymentDetailsSecondRow: any = {};
  date = new Date();
  loginDetail = [];
  userName: any;
  loginId: any;
  placeHolder: any = "ID Proof Number"
  submitButton: boolean = true;
  IdCardErrorValidation: any = "";
  checkInputValue(val) {
    this.IdCardErrorValidation = "";
    if (val == "") {
      this.IdCardErrorValidation = "";
    } else {
      if (this.ipAppCode == "IDP0001") {
        // this.mxLength = 14;
        // if (!globals.aadharValidate(val)) {
        //   this.IdCardErrorValidation = "Enter Valid Aadhar Card Number";
        // } else {
        //   this.IdCardErrorValidation = "";
        // }
        this.selAdharCard(val)
      } else if (this.ipAppCode == "IDP0002") {
        this.mxLength = 10;
        if (!globals.panValidation(val)) {
          this.IdCardErrorValidation = "Enter Valid PAN Card Number";
          this.idProofNo = "";
        } else {
          this.IdCardErrorValidation = "";
        }
      } else if (this.ipAppCode == "IDP0003") {
        this.mxLength = 11;
        if (!globals.passportValidate(val)) {
          this.IdCardErrorValidation = "Please Enter Valid Passport Number";
          this.idProofNo = "";
        } else {
          this.IdCardErrorValidation = "";
        }
      } else if (this.ipAppCode == "IPD0007") {
        this.mxLength = 20;
        if (!globals.passbookValidate(val)) {
          this.IdCardErrorValidation = "Please Enter Valid Passbook Number ";
          this.idProofNo = "";
        } else {
          this.IdCardErrorValidation = "";
        }
      }
      else if (this.ipAppCode == "IDP0004") {
        this.mxLength = 10;
        if (!globals.voteridValidate(val)) {
          this.IdCardErrorValidation = "Please Enter Valid Voter Id Number";
          this.idProofNo = "";
        } else {
          this.IdCardErrorValidation = "";
        }
      } else if (this.ipAppCode == "IPD0005") {
        this.mxLength = 20;
        // if (!globals.passbookValidate(val)) {
        //   this.IdCardErrorValidation = "Please Enter Valid Passbook Number ";
        // } else {
        //   this.IdCardErrorValidation = "";
        // }
      }
      else {
        this.IdCardErrorValidation = "";
      }
    }
  }

  selAdharCard(e) {
    let adharTemp = e
    // let res = adharTemp.replace(/\D/g, "");
    if (adharTemp.length !== 12) {
      this.toastr.error("Please Enter Valid Adhaar Number");
      this.idProofNo = "";
      $("html,body").animate({
        scrollTop: $(".idProofNo").offset().top - 70,
      });
      // this.renderer.selectRootElement(".idProofNo").focus();
    }
  }

  validatePf() {
    if (!globals.pfValidation(this.pfNumber)) {
      this.pfNumber = ""
      this.toastr.error("Please Enter Valid PF Number")
    }
  }

  selectpermanentPincode(e) {
    if (e) {
      this.permanentPincodeValidate = this.omit_alpha(e);
      setTimeout(() => {
        this.permanentPincodeValidate = "";
      }, 5000);
    }
  }

  //employee type
  roleObj: any = {}
  roleTypevalue: any = []; roleTypes: any = []
  getRoleType() {
    let temp = []
    this.roleObj['organizationId'] = this.newArray.organizationId
    this.roleObj['groupId'] = this.newArray.groupId
    this.roleObj['institutionId'] = this.newArray.institutionId
    this.roleObj['codeId'] = "R"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.roleObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.roleTypevalue = data['result'];
        this.roleTypevalue.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.roleTypes = temp;

      })
  }

  //employee type
  empTypeObj: any = {}
  empTypes: any = []; hrempTypes: any = []
  getEmployeeType() {
    let temp = []
    this.empTypeObj['organizationId'] = this.newArray.organizationId
    this.empTypeObj['groupId'] = this.newArray.groupId
    this.empTypeObj['institutionId'] = this.newArray.institutionId
    this.empTypeObj['codeId'] = "ET"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.empTypeObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.empTypes = data['result'];
        this.empTypes.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.hrempTypes = temp;

      })
  }
  //employee group
  empGTypes: any = []; hrGroupTypes: any = []
  empGroupObj: any = {}
  getEmployeeGroup() {
    let temp = []
    this.empGroupObj['organizationId'] = this.newArray.organizationId
    this.empGroupObj['groupId'] = this.newArray.groupId
    this.empGroupObj['institutionId'] = this.newArray.institutionId
    this.empGroupObj['codeId'] = "EG"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.empGroupObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.empGTypes = data['result'];
        this.empGTypes.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.hrGroupTypes = temp;

      })
  }

  /**
   * employee category from system codes
   */

  empCateTypes: any = []; empCategorylist: any = []
  empcateObj: any = {}
  getEmployeeCategory() {
    let temp = []
    this.empcateObj['organizationId'] = this.newArray.organizationId
    this.empcateObj['groupId'] = this.newArray.groupId
    this.empcateObj['institutionId'] = this.newArray.institutionId
    this.empcateObj['codeId'] = "EC"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.empcateObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        // Check if 'result' property exists before accessing it
        if (data && data['result']) {
          this.empCateTypes = data['result'];
          this.empCateTypes.forEach(element => {
            temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc });
          });

          this.empCategorylist = temp;
        }
      }
    );
  }

  /**
* get department list from department master
*/

  departmentlist: any = []
  departlistObj: any = {}
  departlistValue: any = []
  departList() {
    let temp = []
    this.departlistObj['organizationId'] = this.newArray.organizationId
    this.departlistObj['groupId'] = this.newArray.groupId
    this.departlistObj['institutionId'] = this.newArray.institutionId
    this.http.post(globals.DepartmentMaster.listDepart, JSON.stringify(this.departlistObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.length != 0) {
          this.departlistValue = data['result'];
          if (this.departlistValue.length > 0) {
            this.departlistValue.forEach(element => {
              if (element.departmentName != null) {
                temp.push({ id: element.departmentCode, text: element.departmentName, departmentName: element.departmentName })
              }
            });
            // this.departmentlist = [];
            this.departmentlist = temp;

          }
        }
      })
  }

  //pay 
  // payTypes: any = []; hrPayTypes: any = []
  // getPay() {
  //   let temp = []
  //   this.http.post(globals.EmployeeMaster.getListOFSystemCodes, JSON.stringify({ "codeType": "PG" }), { headers: globals.HeaderValue1 }).subscribe(
  //     data => {
  //       this.payTypes = data['result'];
  //       this.payTypes.forEach(element => {
  //         temp.push({ id: element.applicationCode, text: element.applicationCode + ' - ' + element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
  //       });
  //       this.hrPayTypes = temp;

  //     })
  // }

  //designation 
  hrdesTypes: any = []; desTypes: any = []
  desigObj: any = {}
  getDesignation() {
    let temp = []
    this.desigObj['organizationId'] = this.newArray.organizationId
    this.desigObj['groupId'] = this.newArray.groupId
    this.desigObj['institutionId'] = this.newArray.institutionId
    this.desigObj['codeId'] = "ED"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.desigObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.desTypes = data['result'];
        this.desTypes.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.hrdesTypes = temp;

      })
  }
  //input field validation only number 
  onlyNumberKey(event) {
    return (event.charCode == 8 || event.charCode == 0) ? null : event.charCode >= 48 && event.charCode <= 57;
  }
  onlyNumber(event) {
    return ((event.charCode >= 48 &&
      event.charCode <= 57) || event.charCode <= 31)
  }
  omit_alpha(val) {
    if (
      (val.keyCode >= 65 && val.keyCode <= 90) ||
      (val.keyCode >= 97 && val.keyCode <= 122)
    ) {
      return "Should Not Enter Character";
    } else if (
      (val.keyCode >= 33 && val.keyCode <= 47) ||
      (val.keyCode >= 58 && val.keyCode <= 64) ||
      (val.keyCode >= 91 && val.keyCode <= 96) ||
      (val.keyCode >= 123 && val.keyCode <= 127)
    ) {
      return "Should Not Enter Special Character";
    } else {
      return null;
    }
  }
  presentPincodeValidate: any;
  selectPincode(e) {
    this.presentPincodeValidate = this.omit_alpha(e);
    setTimeout(() => {
      this.presentPincodeValidate = "";
    }, 5000);
  }
  //Pincode

  PinCodeList: any;
  addressObj = {};
  postOfficeArray = [];
  searchVal: string;
  onSearchChange(e): void {
    if (this.pinCode) {
      var temp = [];
      this.searchVal = this.pinCode;
      if (e) {
        let pincodeObject = {
          "organizationId": this.newArray.organizationId,
          "groupId": this.newArray.groupId,
          "institutionId": this.newArray.institutionId,
          "pinCode": this.searchVal ? this.searchVal : this.pinCode
        }

        this.http
          .post(
            globals.InstitutionStructure.getPincodeDetails,
            JSON.stringify(pincodeObject),
            { headers: globals.HeaderValue1 }
          )
          .subscribe((data) => {
            this.PinCodeList = data["result"];
            this.country = this.PinCodeList[0].countryCodeId;
            this.countryNameValue = this.PinCodeList[0].country;
            this.state = this.PinCodeList[0].stateCodeId;
            this.stateValueName = this.PinCodeList[0].state
            this.district = this.PinCodeList[0].districtCodeId;
            this.districtValueName = this.PinCodeList[0].district;
            this.talukValue = this.PinCodeList[0].talukCodeId;
            this.talukValueName = this.PinCodeList[0].thaluk
            this.PinCodeList.forEach((element) => {
              if (element.id && element.postOffice) {
                temp.push({ id: element.id, text: element.postOffice.toUpperCase() });
              }
            });
            temp.sort(globals.distinctCompare);
            this.postOfficeArray = temp;
          });
      }
      else {
        this.country = 0;
        this.state = 0;
        this.district = 0;
        this.talukValue = 0;
        this.postOffice = 0;
      }
    }
  }

  onClickLink() {
    window.open("country-state-city/country-state-city");
  }

  //Post Office
  postOfficeList = [];
  selPostOffice(e) {
    if (e) {
      this.http
        .post(
          globals.EmployeeMaster.getListByPinCode,
          JSON.stringify({ postOffice: e, pincode: this.pinCodeValue }),
          { headers: globals.HeaderValue1 }
        )
        .subscribe((data) => {
          this.postOfficeList = data["result"];
          this.country = this.postOfficeList[0].country;
          this.state = this.postOfficeList[0].stateName;
          this.district = this.postOfficeList[0].districtName;
          this.talukValue = this.postOfficeList[0].taluk;
        });
    }
  }


  talukList = [];
  selTaluk(e) {
    if (e) {
      let temp = [];
      this.postOfficeValue = "";
      this.pinCode = "";
      // this.postOfficeArray = [];
      this.http
        .post(
          globals.EmployeeMaster.getListByPinCode,
          JSON.stringify({ taluk: e }),
          { headers: globals.HeaderValue1 }
        )
        .subscribe((data) => {
          this.talukList = data["result"];
          this.country = this.talukList[0]["countryName"];
          this.state = this.talukList[0]["stateName"];
          this.district = this.talukList[0]["districtName"];
          let result = this.talukList.reduce((unique, o) => {
            if (!unique.some((obj) => obj.id === o.id)) {
              unique.push(o);
            }
            return unique;
          }, []);
          result.forEach((element) => {
            temp.push({ id: element.id, text: element.postOffice });
          });
          this.postOfficeArray = temp;
        });
    }
  }

  //permanent pincode

  postOfficeArrayList = [];
  PRPinCodeListt: any; parmanentstateNameValue: any; parmanentCountryNameValue: any;
  PermsearchValue: any; permanentTalukNameValue: any;
  onparmanentPincode(e): void {
    if (this.parmanentPincodeValue) {
      var temp = [];
      this.searchVal = this.parmanentPincodeValue;
      if (e) {
        let pincodeObject = {
          "organizationId": this.newArray.organizationId,
          "groupId": this.newArray.groupId,
          "institutionId": this.newArray.institutionId,
          "pinCode": this.parmanentPincodeValue
        }
        this.http
          .post(
            globals.InstitutionStructure.getPincodeDetails,
            JSON.stringify(pincodeObject),
            { headers: globals.HeaderValue1 }
          )
          .subscribe((data) => {
            this.PinCodeList = data["result"];
            this.parmanentCountryDetails = this.PinCodeList[0].countryCodeId;
            this.parmanentCountryNameValue = this.PinCodeList[0].country;
            this.parmanentStateDetails = this.PinCodeList[0].stateCodeId;
            this.parmanentstateNameValue = this.PinCodeList[0].state;
            this.permanentDistrictValueDetail = this.PinCodeList[0].districtCodeId;
            this.permanentdistrictNameValue = this.PinCodeList[0].district;
            this.permanentTaluk = this.PinCodeList[0].talukCodeId;
            this.permanentTalukNameValue = this.PinCodeList[0].thaluk;
            this.PinCodeList.forEach((element) => {
              if (element.id && element.postOffice) {
                temp.push({ id: element.id, text: element.postOffice });
              }
            });
            //temp.sort(globals.distinctCompare);
            this.postOfficeArrayList = temp;
          });
      }
      else {
        this.permanentPostOffice = 0;
        this.permanentTaluk = 0;
        this.permanentDistrictValueDetail = 0;
        this.parmanentStateDetails = 0;
        this.parmanentCountryDetails = 0;
      }
    }
  }

  //permanent post office

  permanentPincodeList = [];
  selPermanentPostOffice(e) {
    if (e) {
      this.http
        .post(
          globals.EmployeeMaster.getListByPinCode,
          JSON.stringify({ postOffice: e, pincode: this.PermsearchValue }),
          { headers: globals.HeaderValue1 }
        )
        .subscribe((data) => {
          this.permanentPincodeList = data["result"];
          this.parmanentCountryDetails = this.permanentPincodeList[0].country;
          this.parmanentStateDetails = this.permanentPincodeList[0].stateName;
          this.permanentDistrictValueDetail =
            this.permanentPincodeList[0].districtName;
          this.permanentTaluk = this.permanentPincodeList[0].taluk;
        });
    }
  }

  //permanent taluk

  // permanentTalukValue = [];
  // selPermanentTaluk(e) {
  //   if (e) {
  //     this.permanentPostOfficeValue = "";
  //     this.parmanentPincode = "";
  //     // this.postOfficeArrayList = [];
  //     this.http
  //       .post(
  //         globals.EmployeeMaster.getListByPinCode,
  //         JSON.stringify({ taluk: e }),
  //         { headers: globals.HeaderValue1 }
  //       )
  //       .subscribe((data) => {
  //         this.permanentTalukValue = data["result"];
  //         this.parmanentCountry = this.permanentTalukValue["countryName"];
  //         this.parmanentState = this.permanentTalukValue["stateName"];
  //         this.permanentDistrict = this.permanentTalukValue["districtName"];
  //       });
  //   }
  // }

  //permannt District
  // permanentDistrictValue = [];
  // selPermanentDistrict(e) {
  //   if (e) {
  //     this.permanentPostOfficeValue = "";
  //     this.parmanentPincode = "";
  //     // this.postOfficeArrayList = [];
  //     this.permanentTalukValueDetail = "";
  //     this.http
  //       .post(
  //         globals.EmployeeMaster.getListByPinCode,
  //         JSON.stringify({ district: e }),
  //         { headers: globals.HeaderValue1 }
  //       )
  //       .subscribe((data) => {
  //         this.permanentDistrictValue = data["result"];
  //         this.parmanentCountry = this.permanentDistrictValue["countryName"];
  //         this.parmanentState = this.permanentDistrictValue["stateName"];
  //       });
  //   }
  // }

  //address

  permanentdistrict: any; isResAddSameAsPermanentAdd: any;
  yourfunc(e) {
    if (e.target.checked) {
      this.addressDiv = true;
      this.isResAddSameAsPermanentAdd = 1;
      this.permanentAddress = this.address;
      this.parmanentPincodeValue = this.pinCode;
      this.permanentPostOffice = this.postOffice;
      this.parmanentCountry = this.country;
      this.parmanentState = this.state;
      this.permanentdistrict = this.district;
      this.permanentTaluk = this.talukValue;
    } else {
      this.addressDiv = false;
      this.isResAddSameAsPermanentAdd = 0;
      this.permanentAddress = "";
      this.parmanentPincodeValue = "";
      this.permanentPostOffice = "";
      this.parmanentCountry = "";
      this.parmanentState = "";
      this.permanentdistrict = "";
      this.permanentTaluk = "";
    }
  }
  submitValue() {
    this.submitPersonalInfo();
    this.submitEmployeeDetails();
  }
  onCancelbtn() {
    // this.EmployeeForm.reset()
    if (this.feeDetailId) {
      //this.router.navigate(['/master/employee-master-list'])
      this.closebuttonDocUpload.nativeElement.click();
    } else {
      this.closebuttonDocUpload.nativeElement.click();
      this.linkedPackageDetailArray = []
      this.feesPackageArray = null
      this.academicYear = null
      this.packageCode = null
      this.paymentOption = null
      this.totalOfLinkedPackage = 0
    }
  }

  cancelSalary() {
    this.BankDetails = []
    this.childrenBankArray = []
  }

  getMaxDate(): string {
    const today = new Date();
    let month = (today.getMonth() + 1).toString();
    let day = today.getDate().toString();
    const year = today.getFullYear();

    if (month.length < 2) {
      month = '0' + month;
    }

    if (day.length < 2) {
      day = '0' + day;
    }

    return `${year}-${month}-${day}`;
  }
  allAllowance: any = 0; hRAAmount: any = 0; basicAmt: any = 0; grossPay: any = 0; ctc: any = 0
  employerPf: any = 0; employerEsic: any = 0;
  calculation() {
    //  if(!this.ERDetails.amount){
    //   Swal.fire({
    //     text: "Please enter basic amount to calculate",
    //     icon: 'warning'
    //   });
    //   return;
    //  }
    if (this.erId) {
      for (let i = 0; i < this.erCodeList.length; i++) {
        if (this.erCodeList[i].erDescription == 'BASIC') {
          this.erCodeList[i].amount = this.erCodeList[i].amount;
          this.basicAmt = this.erCodeList[i].amount
        }
        if (this.basicAmt != undefined && this.basicAmt != 0) {
          if (this.erCodeList[i].erDescription == 'HRA') {
            //this.erCodeList[i].amount = (this.basicAmt * 40)/100;
            this.hRAAmount = this.erCodeList[i].amount
          }
          if (this.erCodeList[i].erDescription == 'EPF') {
            if (this.basicAmt <= 15000) {
              this.erCodeList[i].amount = (this.basicAmt * 12) / 100;
            } else {
              this.erCodeList[i].amount = (15000 * 12) / 100;
            }
          }
          if (this.erCodeList[i].erDescription == 'OTHC') {
            // if(this.allowanceErArray.length != 0){
            //   for (let j = 0; j < this.allowanceErArray.length; j++) {
            //    this.allAllowance += this.allowanceErArray[j].allowanceAmount
            //   }
            // }
            this.allAllowance = this.erCodeList[i].amount
            //this.erCodeList[i].amount = this.allAllowance
          }


          // GRPS 
          if (this.erCodeList[i].erDescription == 'GRPS') {
            this.erCodeList[i].amount = parseFloat(this.hRAAmount) + parseFloat(this.basicAmt) + parseFloat(this.allAllowance)
            this.grossPay = this.erCodeList[i].amount
            this.calcGrosswithId()
          }

          if (this.erCodeList[i].erDescription == 'EMPF') {
            if (this.basicAmt <= 15000) {
              this.erCodeList[i].amount = (this.basicAmt * 13) / 100;
            } else {
              this.erCodeList[i].amount = (15000 * 13) / 100;
            }
          }
          if (this.erCodeList[i].erDescription == 'EMESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 3.25) / 100
            } else {
              this.erCodeList[i].amount = 0
            }
          }
          if (this.erCodeList[i].erDescription == 'EESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 0.75) / 100
            } else {
              this.erCodeList[i].amount = 0
            }
          }
          if (this.erCodeList[i].erDescription == 'CTC') {
            this.erCodeList[i].amount = this.grossPay + this.employerPf + this.employerEsic
            this.ctc = this.erCodeList[i].amount
          }
          if (this.erCodeList[i].erDescription == 'ACTC') {
            this.erCodeList[i].amount = 12 * this.ctc;
          }
          if (this.erCodeList[i].erDescription == 'EMESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 3.25) / 100
              this.employerEsic = this.erCodeList[i].amount
            } else {
              this.erCodeList[i].amount = 0
              this.employerEsic = this.erCodeList[i].amount
            }
          }
          if (this.erCodeList[i].erDescription == 'EESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 0.75) / 100
            } else {
              this.erCodeList[i].amount = 0
            }
          }
          if (this.erCodeList[i].erDescription == 'PT') {
            if (this.grossPay > 25000) {
              this.erCodeList[i].amount = 200;

            } else {
              this.erCodeList[i].amount = 0;

            }
          }
        }
      }
    } else {
      for (let i = 0; i < this.erCodeList.length; i++) {

        if (this.erCodeList[i].erDescription == 'BASIC') {
          this.erCodeList[i].amount = this.erCodeList[i].amount;
          this.basicAmt = this.erCodeList[i].amount
        }
        if (this.basicAmt != undefined && this.basicAmt != 0) {
          if (this.erCodeList[i].erDescription == 'HRA') {
            //this.erCodeList[i].amount = (this.basicAmt * 40)/100; //as we made hra as entry field im commenting the calculation
            this.hRAAmount = this.erCodeList[i].amount
          }
          if (this.erCodeList[i].erDescription == 'EPF') {
            if (this.basicAmt <= 15000) {
              this.erCodeList[i].amount = (this.basicAmt * 12) / 100;
            } else {
              this.erCodeList[i].amount = (15000 * 12) / 100;
            }
          }
          if (this.erCodeList[i].erDescription == 'OTHC') {
            //this.allAllowance = 0
            // if(this.allowanceErArray.length != 0){
            //   for (let j = 0; j < this.allowanceErArray.length; j++) {
            //    this.allAllowance += this.allowanceErArray[j].allowanceAmount
            //   }
            // }
            this.allAllowance = this.erCodeList[i].amount
            //this.erCodeList[i].amount = this.allAllowance
          }


          // GRPS 
          if (this.erCodeList[i].erDescription == 'GRPS') {
            this.erCodeList[i].amount = parseFloat(this.hRAAmount) + parseFloat(this.basicAmt) + parseFloat(this.allAllowance)
            this.grossPay = this.erCodeList[i].amount
            this.calcGross()
          }

          if (this.erCodeList[i].erDescription == 'EMPF') {
            if (this.basicAmt <= 15000) {
              this.erCodeList[i].amount = (this.basicAmt * 13) / 100;
              this.employerPf = this.erCodeList[i].amount
            } else {
              this.erCodeList[i].amount = (15000 * 13) / 100;
              this.employerPf = this.erCodeList[i].amount
            }
          }
          if (this.erCodeList[i].erDescription == 'EMESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 3.25) / 100
              this.employerEsic = this.erCodeList[i].amount
            } else {
              this.erCodeList[i].amount = 0
              this.employerEsic = this.erCodeList[i].amount
            }
          }
          if (this.erCodeList[i].erDescription == 'EESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 0.75) / 100
            } else {
              this.erCodeList[i].amount = 0
            }
          }
          if (this.erCodeList[i].erDescription == 'CTC') {
            this.erCodeList[i].amount = this.grossPay + this.employerPf + this.employerEsic
            this.ctc = this.erCodeList[i].amount
          }
          if (this.erCodeList[i].erDescription == 'ACTC') {
            this.erCodeList[i].amount = 12 * this.ctc;
          }
          if (this.erCodeList[i].erDescription == 'EMESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 3.25) / 100
              this.employerEsic = this.erCodeList[i].amount
            } else {
              this.erCodeList[i].amount = 0
              this.employerEsic = this.erCodeList[i].amount
            }
          }
          if (this.erCodeList[i].erDescription == 'EESIC') {
            if (this.grossPay < 21000) {
              this.erCodeList[i].amount = (this.grossPay * 0.75) / 100
            } else {
              this.erCodeList[i].amount = 0
            }
          }
          if (this.erCodeList[i].erDescription == 'PT') {
            if (this.grossPay > 25000) {
              this.erCodeList[i].amount = 200;

            } else {
              this.erCodeList[i].amount = 0;

            }
          }
        }
      }
    }
  }
  calcGross() {
    for (let i = 0; i < this.erCodeList.length; i++) {

      if (this.erCodeList[i].erDescription == 'EMESIC') {
        if (this.grossPay < 21000) {
          this.erCodeList[i].amount = (this.grossPay * 3.25) / 100
          this.employerEsic = this.erCodeList[i].amount
        } else {
          this.erCodeList[i].amount = 0
          this.employerEsic = this.erCodeList[i].amount
        }
      }
      if (this.erCodeList[i].erDescription == 'EESIC') {
        if (this.grossPay < 21000) {
          this.erCodeList[i].amount = (this.grossPay * 0.75) / 100
        } else {
          this.erCodeList[i].amount = 0
        }
      }
      if (this.erCodeList[i].erDescription == 'PT') {
        if (this.grossPay > 25000) {
          this.erCodeList[i].amount = 200;

        } else {
          this.erCodeList[i].amount = 0;

        }
      }
    }

  }
  calcGrosswithId() {
    for (let i = 0; i < this.erCodeList.length; i++) {

      if (this.erCodeList[i].erDescription == 'EMESIC') {
        if (this.grossPay < 21000) {
          this.erCodeList[i].amount = (this.grossPay * 3.25) / 100
          this.employerEsic = this.erCodeList[i].amount
        } else {
          this.erCodeList[i].amount = 0
          this.employerEsic = this.erCodeList[i].amount
        }
      }
      if (this.erCodeList[i].erDescription == 'EESIC') {
        if (this.grossPay < 21000) {
          this.erCodeList[i].amount = (this.grossPay * 0.75) / 100
        } else {
          this.erCodeList[i].amount = 0
        }
      }
      if (this.erCodeList[i].erDescription == 'PT') {
        if (this.grossPay > 25000) {
          this.erCodeList[i].amount = 200;

        } else {
          this.erCodeList[i].amount = 0;

        }
      }
    }
  }
  allowanceErArray: any = []; AllDetailsObj: any = {}
  AddAllowance() {
    //delete this.ERDetails.erCode
    if (this.AllDetailsObj.allowance && this.AllDetailsObj.allowanceAmount) {
      this.allowanceErArray.push(this.AllDetailsObj);
      this.AllDetailsObj = {}
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }
  }
  clickLWFapplicable(e) {
    if (e.target.checked == true) {
      this.esiApplicable = 1;
    }
    else {
      this.esiApplicable = 0;
    }
  }
  clickESIapplicable(e) {
    if (e.target.checked == true) {
      this.lwfApplicable = 1;
    }
    else {
      this.lwfApplicable = 0;
    }
  }
  employeeAmtList: any = [];
  // get emp salary component details
  empERCode: any;
  getEmployeeDetails() {
    this.employeeAmtList = [];
    this.getDetailsList = [];
    let list = {
      "organizationId": 1,
      "groupId": 1,
      "institutionId": this.locationBusiness ? this.locationBusiness : 1,
      "empCode": this.employeeCode,
    }
    this.http.post(globals.EmployeeMaster.getEmpSalarycomponent, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
      data => {

        this.getDetailsList = data['result'];
        if (data["error"] == false) {
          this.employeeAmtList = this.getDetailsList.map(x => {
            return {
              erCode: x.erDescription,
              erDescription: x.erDescriptionValue,
              erCategory: x.erCategory,
              amount: x.amount,
              // toDate: moment(x.toDate).format('YYYY-MM-DD'),
              // fromDate: moment(x.fromDate).format('YYYY-MM-DD'),
              id: x.id,
            }
          })
          this.employeeAmtList.sort((a, b) => {
            // Convert sequence values to numbers for proper sorting
            const sequenceA = a.sequence !== null ? parseInt(a.sequence) : Number.POSITIVE_INFINITY;
            const sequenceB = b.sequence !== null ? parseInt(b.sequence) : Number.POSITIVE_INFINITY;

            // Compare the sequence values and sort accordingly
            if (sequenceA < sequenceB) return -1;
            if (sequenceA > sequenceB) return 1;
            return 0;
          });
        } else if (data["error"] == true) {
          // Swal.fire({ text: data["message"], icon: "error" })
          this.employeeAmtList = []
        }

      }
    )
  }
  listSalaryObj: any = {}; erSalaryList: any = []; erSalaryArray: any = [];
  getListSalary() {
    this.getEmployeeDetails();
    let temporary = [];
    this.erSalaryArray = [];
    this.listSalaryObj['organizationId'] = this.newArray.organizationId;
    this.listSalaryObj['institutionId'] = this.locationBusiness ? this.locationBusiness : this.newArray.institutionId;
    this.listSalaryObj['groupId'] = this.newArray.groupId;
    this.http
      .post(
        globals.EmployeeMaster.listsalarycomponent,
        JSON.stringify(this.listSalaryObj),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        this.erSalaryArray = data['result'];
        if (this.erSalaryArray.length > 0) {
          this.erSalaryArray.forEach(element => {
            if (element.erCodes != null && element.erCodeDescriptionValue != null) {
              temporary.push({ text: element.erCodes, erDescription: element.erShortDesc, erCodes: element.erCodes, erCodeDescriptionValue: element.erCodeDescriptionValue, erShortDesc: element.erShortDesc, erCategory: element.erCategory, sequence: element.sequence, payRule: element.payRule, ruleBased: element.ruleBased, amount: '0' })
              this.erSalaryArray = temporary;
            }
          });
          // if (!this.erId) {
          //   this.erSalaryArray = []
          //   this.erSalaryArray = temporary;
          // }
          this.erSalaryArray.sort((a, b) => {
            // Convert sequence values to numbers for proper sorting
            const sequenceA = a.sequence !== null ? parseInt(a.sequence) : Number.POSITIVE_INFINITY;
            const sequenceB = b.sequence !== null ? parseInt(b.sequence) : Number.POSITIVE_INFINITY;

            // Compare the sequence values and sort accordingly
            if (sequenceA < sequenceB) return -1;
            if (sequenceA > sequenceB) return 1;
            return 0;
          });
          this.erSalaryArray.push({ erCategory: "ERCT00003", erDescription: "GRPS" }, { erCategory: "ERCT00003", erDescription: "CTC" }, { erCategory: "ERCT00003", erDescription: "ACTC" }, { erCategory: "ERCT00003", erDescription: "NPAY" })
          if (this.employeeAmtList.length > 0) {
            this.showGrossPay = true;
            for (let j = 0; j < this.employeeAmtList.length; j++) {
              for (let i = 0; i < this.erSalaryArray.length; i++) {
                if (this.employeeAmtList[j].erCode === this.erSalaryArray[i].erDescription) {
                  let amount = parseFloat(this.employeeAmtList[j].amount);
                  this.erSalaryArray[i].amount = amount.toFixed(2);
                  if (this.erSalaryArray[i].erDescription == "GRPS") {
                    this.grossPay = this.erSalaryArray[i].amount;
                  }
                  else if (this.erSalaryArray[i].erDescription == "CTC") {
                    this.ctc = this.erSalaryArray[i].amount;
                  }
                  else if (this.erSalaryArray[i].erDescription == "ACTC") {
                    this.actc = this.erSalaryArray[i].amount;
                  }
                  else if (this.erSalaryArray[i].erDescription == "NPAY") {
                    this.npay = this.erSalaryArray[i].amount;
                  }
                  else {

                  }
                  this.erSalaryArray[i].id = this.employeeAmtList[j].id;
                  this.erId = this.employeeAmtList[j].id;
                  this.erSalaryArray[i].payRule = this.erSalaryArray[i].payRule;

                  // Do whatever you need to do with the matched amounts
                }
                // else{
                //  delete this.erSalaryArray[i].id;
                // }
              }
            }
          }
        }
      });

  }
  totalEarningAmt: any = []; totalAmountEarn: any; totalDeductionAmt: any = []; totalAmountDed: any; totalCTCAmt: any = []; totalAmountCTC: any; actc: any; forSalaryAry: any = [];
  earningAmount() {
    this.totalEarningAmt = [];
    this.totalDeductionAmt = [];
    this.totalCTCAmt = [];
    this.totalAmountEarn = "";
    this.totalAmountDed = "";
    this.totalAmountCTC = "";
    this.totalEarningAmt = this.erSalaryArray.filter((element) => {
      // Return true to include the element in the filtered array, false to exclude it.
      return element.erCategory == "ERCT00001";
    });
    this.totalDeductionAmt = this.erSalaryArray.filter((element) => {
      // Return true to include the element in the filtered array, false to exclude it.
      return element.erCategory == "ERCT00002";
    });
    this.totalCTCAmt = this.erSalaryArray.filter((element) => {
      // Return true to include the element in the filtered array, false to exclude it.
      return element.erCategory == "ERCT00003" && element.erDescription != "CTC" && element.erDescription != "ACTC" && element.erDescription != "GRPS" && element.erDescription != "NPAY";
    });
  }
  shortDescArry: any = []; newErArray: any = [];
  onEarningCalculation(e, data) {

    this.newErArray = [];
    for (let i = 0; i < this.erSalaryArray.length; i++) {
      let propertyName = data;
      if (this.erSalaryArray[i].erDescription == data) {
        if (e.target.value != '') {
          this.erSalaryArray[i].amount = e.target.value;
        }
        else {
          this.erSalaryArray[i].amount = 0;
        }
        // this.erSalaryArray[i][propertyName] = e.target.value
        let newObj = {};
        newObj[propertyName] = e.target.value || 0;
        newObj["erDescription"] = data;
        this.newErArray.push(newObj);
      }
    }
  }
  BASIC: any; employeeEsic: any; employeeEpf: any; employeePt: any; showGrossPay: any = true; npay: any;
  calculationTrying() {
    this.earningAmount();
    this.showGrossPay = false;
    let newObj = {};
    for (let i = 0; i < this.erSalaryArray.length; i++) {
      const erDescription = this.erSalaryArray[i].erDescription;
      const propertyName = erDescription; // Assuming you want to use erDescription as the property name
      const matchingElement = this.newErArray.find(element => element.erDescription === erDescription);

      if (matchingElement) {

      } else {
        let newObj = {};
        newObj[propertyName] = this.erSalaryArray[i].amount; // Assuming amount is the value you want to use
        newObj["erDescription"] = erDescription;
        this.newErArray.push(newObj);
      }
    }
    this.erSalaryArray.forEach(obj => {
      let updatedPayRule = obj.payRule;
      if (obj.ruleBased == 'RUB0002') {
        if (this.activepfApplicable || this.activeLwfApplicable || this.activeEsiApplicable) {
          this.newErArray.forEach(replacement => {
            for (let key in replacement) {
              let value = replacement[key];
              updatedPayRule = updatedPayRule.replace(new RegExp(key, 'g'), value);
            }
          });
          let x = eval(updatedPayRule).toString();
          obj.amount = x;

          this.calculateGrossCtc();
        }
        else {
          obj.amount = 0;
          this.calculateGrossCtc();
        }
      }
      else {
        obj.amount = obj.amount;
        this.calculateGrossCtc();
      }
    });
  }
  calculateGrossCtc() {
    for (let i = 0; i < this.erSalaryArray.length; i++) {
      if (this.erSalaryArray[i].erDescription == 'GRPS') {
        this.totalAmountEarn = this.totalEarningAmt.reduce((a, b) => a + parseFloat(b.amount), 0);
        this.erSalaryArray[i].amount = (this.totalAmountEarn).toString();
        this.grossPay = this.erSalaryArray[i].amount
      }
      if (this.erSalaryArray[i].erDescription == 'CTC') {
        this.totalAmountDed = this.totalDeductionAmt.reduce((a, b) => a + parseFloat(b.amount), 0);
        this.totalAmountCTC = this.totalCTCAmt.reduce((a, b) => a + parseFloat(b.amount), 0);
        this.erSalaryArray[i].amount = this.totalAmountEarn + this.totalAmountDed + this.totalAmountCTC;
        this.ctc = (this.erSalaryArray[i].amount).toFixed(2);
      }
      if (this.erSalaryArray[i].erDescription == 'ACTC') {
        let x = 12 * this.ctc
        this.erSalaryArray[i].amount = x.toFixed(2);
        this.actc = this.erSalaryArray[i].amount;
      }
      if (this.erSalaryArray[i].erDescription == 'NPAY') {
        let x = (this.grossPay - this.totalAmountDed)
        this.erSalaryArray[i].amount = x.toFixed(2);
        this.npay = this.erSalaryArray[i].amount;
      }
    }
  }
  evaluateFormula(formula, variables) {
    const variablesRegex = /[a-zA-Z]+/g;
    const formulaWithValues = formula.replace(variablesRegex, match => variables[match]);
    return eval(formulaWithValues);
  }

  feesTabClick() {
    this.getFeesPackage();
    this.getPaymentOption();
    this.getAcademicYear();
    this.getMonths()
  }

  feesPackageArray: any = []; feesPackageObject: any = {};
  feesPackageValue: any = []
  getFeesPackage() {
    let tempPackage = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.groupId,
    }
    this.http.post(globals.EmployeeMaster.getPackageName, JSON.stringify(tempPackage), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.feesPackageValue = data['result']
          if (this.feesPackageValue.length > 0) {
            // Filter the array to include only objects with isActive equal to 1
            this.feesPackageArray = this.feesPackageValue.filter(item => item.isActive === 1);
          }
        }
      })
  }

  paymentOptionArray: any = []; packageCode: any; paymentOption: any;
  getPaymentOption() {
    let tempPayment = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.groupId,
      "codeId": "PTON"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempPayment), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.paymentOptionArray = data['result']
        }
      })
  }

  clearFeeArray() {
    if (!this.packageCode) {
      this.linkedPackageDetailArray = []
      this.totalOfLinkedPackage = 0
    }
  }

  linkedPackageDetailArray: any = []; packageTotalAmount: any = 0;
  onChangePackage(e) {
    this.packageTotalAmount = 0;
    this.feesPackageObject.packageCode = e.packageCode;
    this.packageTotalAmount = e.totalAmount;
    let tempPackage = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.groupId,
      id: e.id
    }
    this.http.post(globals.EmployeeMaster.getPackageByDetail, JSON.stringify(tempPackage), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.linkedPackageDetailArray = [];
          this.totalOfLinkedPackage = 0;
          this.linkedPackageDetailArray = data['result'].packageDetails;
          this.linkedPackageDetailArray.forEach(item => {
            // Convert the "totalAmount" string to a number and add to the total
            this.totalOfLinkedPackage += parseFloat(item.rate);
          });
        }
      })
  }
  totalOfLinkedPackage: any = 0;

  onChangeRate(e, i) {
    this.totalOfLinkedPackage = 0;
    this.linkedPackageDetailArray.forEach(item => {
      // Convert the "totalAmount" string to a number and add to the total
      this.totalOfLinkedPackage += parseFloat(item.rate);
    });
  }

  letMonthBReakUpArray: any = [];
  onChangePaymentOption(e) {
    if (this.packageCode == "" || this.packageCode == null || this.packageCode == undefined) {
      this.toastr.error("PLease Select the Package");
      this.paymentOption = null;
      e = null;
      return;
    }

    else if (this.stufeeacademicYear == "" || this.stufeeacademicYear == null || this.stufeeacademicYear == undefined) {
      this.toastr.error("PLease Select the AcademicYear");
      this.paymentOption = null;
      e = null;
      return;
    }
    else if (this.startMonth == "" || this.startMonth == null || this.startMonth == undefined) {
      this.toastr.error("PLease Select the Start Month");
      this.paymentOption = null;
      e = null;
      return;
    }
    let totalAmountPerMonth: any = 0;
    totalAmountPerMonth = parseFloat(this.totalOfLinkedPackage) / e.applicationCode;
    let tempMonthCal: any = e.applicationCode;
    tempMonthCal = 12 / parseInt(tempMonthCal)
    this.letMonthBReakUpArray = [];
    let tempMonth: any;
    let tempmonthNumber: any;
    if (this.startMonth == "MONT0001") {
      tempmonthNumber = 1
    }
    if (this.startMonth == "MONT0002") {
      tempmonthNumber = 2
    }
    if (this.startMonth == "MONT0003") {
      tempmonthNumber = 3
    }
    if (this.startMonth == "MONT0004") {
      tempmonthNumber = 4
    }
    if (this.startMonth == "MONT0005") {
      tempmonthNumber = 5
    }
    if (this.startMonth == "MONT0006") {
      tempmonthNumber = 6
    }
    if (this.startMonth == "MONT0007") {
      tempmonthNumber = 7
    }
    if (this.startMonth == "MONT0008") {
      tempmonthNumber = 8
    }
    if (this.startMonth == "MONT0009") {
      tempmonthNumber = 9
    }
    if (this.startMonth == "MONT00010") {
      tempmonthNumber = 10
    }
    if (this.startMonth == "MONT00011") {
      tempmonthNumber = 11
    }
    if (this.startMonth == "MONT00012") {
      tempmonthNumber = 12
    }
    // if(this.startMonth == "")
    tempMonth = new Date(tempmonthNumber + "-02-2023")

    for (let i = 0; i < Number(e.applicationCode); i++) {
      // this.letMonthBReakUpArray[i].payableAmount = totalAmountPerMonth;
      this.letMonthBReakUpArray.push({
        amount: totalAmountPerMonth,
        monthOrder: i + 1
      });

      const futureDate = new Date(tempMonth);
      futureDate.setMonth(tempMonth.getMonth() + parseInt(tempMonthCal));
      tempMonth = futureDate;
      // Extract the month from the future date
      const futureMonth = futureDate.getMonth() + 1; // Adding 1 because months are zero-based

      this.letMonthBReakUpArray[i].monthNew = futureMonth;
    }
  }

  acdemicYearArray: any = []; academicYear: any;
  getAcademicYear() {
    let tempAcademic = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
    }
    this.http
      .post(
        globals.SyllabusMaster.courseDetails,
        JSON.stringify(tempAcademic),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.acdemicYearArray = data['result']
        }
      })
  }

  /**
* getting department list from master screen
*/

  graduationDetailArray: any = []
  onChangeAcademicYear() {
    this.departmentArray = [];
    this.courseDetailsArray = [];
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.graduationType = null;
    this.tutorDetails.departmentCode = null;
    this.tutorDetails.courseCode = null;
    this.tutorDetails.streamCode = null;
    this.tutorDetails.year = null;
    this.tutorDetails.semester = null;
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempAcademic = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.tutorDetails.academicYear
    }

    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempAcademic), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          if (this.userType == "R0001") {
            if (this.tutorchildArray.length > 0) {
              for (let i = 0; i < this.tutorchildArray.length; i++) {
                if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear) {
                  this.graduationDetailArray = data['result'].filter(y => y.graduationType == this.tutorchildArray[i].graduationType)
                  return;
                }
                else {
                  this.graduationDetailArray = data['result']
                }
              }
            } else {
              this.graduationDetailArray = data['result']
            }
          } else {
            this.graduationDetailArray = data['result']
          }
        }
      })
  }

  /**
 * getting education list based on department
 */

  departmentArray = [];
  onChangeGraduation() {
    this.departmentArray = [];
    this.courseDetailsArray = [];
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.departmentCode = null;
    this.tutorDetails.courseCode = null;
    this.tutorDetails.streamCode = null;
    this.tutorDetails.year = null;
    this.tutorDetails.semester = null;
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempDepartment = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.tutorDetails.academicYear,
      "graduationType": this.tutorDetails.graduationType
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempDepartment), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          if (this.userType == "R0001") {
            if (this.tutorchildArray.length > 0) {
              for (let i = 0; i < this.tutorchildArray.length; i++) {
                if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear) {
                  this.departmentArray = data['result'].filter(y => y.departmentCode == this.tutorchildArray[i].departmentCode && y.departmentStatus == "DPST0001")
                  return;
                }
                else {
                  this.departmentArray = data['result'].filter(y => y.departmentStatus == "DPST0001")
                }
              }
            } else {
              this.departmentArray = data['result'].filter(y => y.departmentStatus == "DPST0001")
            }
          } else {
            this.departmentArray = data['result'].filter(y => y.departmentStatus == "DPST0001")
          }
          // this.departmentArray = data['result']
        }
      })
  }

  /**
 * getting course list based on education
 */

  courseDetailsArray = [];
  onChangeDepartmentType() {
    this.courseDetailsArray = [];
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.courseCode = null;
    this.tutorDetails.streamCode = null;
    this.tutorDetails.year = null;
    this.tutorDetails.semester = null;
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "graduationType": this.tutorDetails.graduationType,
      "academicYear": this.tutorDetails.academicYear,
      "departmentCode": this.tutorDetails.departmentCode,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          if (this.userType == "R0001") {
            if (this.tutorchildArray.length > 0) {
              for (let i = 0; i < this.tutorchildArray.length; i++) {
                if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear) {
                  this.courseDetailsArray = data['result'].filter(y => y.courseCode == this.tutorchildArray[i].courseCode)
                  return;
                } else {
                  this.courseDetailsArray = data['result']
                }
              }
            } else {
              this.courseDetailsArray = data['result']
            }
          } else {
            this.courseDetailsArray = data['result']
          }
        }
      })
  }

  /**
 * getting class list based on course
 */

  streamDetailsArray: any = [];
  onChangeCourse() {
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.streamCode = null;
    this.tutorDetails.year = null;
    this.tutorDetails.semester = null;
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempstream = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.tutorDetails.academicYear,
      "departmentCode": this.tutorDetails.departmentCode,
      "graduationType": this.tutorDetails.graduationType,
      "courseCode": this.tutorDetails.courseCode,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempstream), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          if (this.userType == "R0001") {
            if (this.tutorchildArray.length > 0) {
              for (let i = 0; i < this.tutorchildArray.length; i++) {
                if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear) {
                  this.streamDetailsArray = data['result'].filter(y => y.streamCode == this.tutorchildArray[i].streamCode)
                  return;
                }
                else {
                  this.streamDetailsArray = data['result']
                }
              }
            } else {
              this.streamDetailsArray = data['result']
            }
          } else {
            this.streamDetailsArray = data['result']
          }
          // this.streamDetailsArray = data['result']
        }
      })
  }

  yearDetailsArray: any = [];
  onChangeStream() {
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.year = null;
    this.tutorDetails.semester = null;
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempyear = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.tutorDetails.departmentCode,
      "academicYear": this.tutorDetails.academicYear,
      "graduationType": this.tutorDetails.graduationType,
      "courseCode": this.tutorDetails.courseCode,
      "streamCode": this.tutorDetails.streamCode,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempyear), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          if (this.userType == "R0001") {
            if (this.tutorchildArray.length > 0) {
              for (let i = 0; i < this.tutorchildArray.length; i++) {
                if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear) {
                  this.yearDetailsArray = data['result'].filter(y => y.year == this.tutorchildArray[i].year)
                  return;
                }
                else {
                  this.yearDetailsArray = data['result']
                }
              }
            } else {
              this.yearDetailsArray = data['result']
            }
          } else {
            this.yearDetailsArray = data['result']
          }
          // this.yearDetailsArray = data['result']
        }
      })
  }

  /**
 * getting semester list based on class
 */

  semesterDetailsArray: any = [];
  onChangeClass() {
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.semester = null;
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempSemester = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.tutorDetails.departmentCode,
      "academicYear": this.tutorDetails.academicYear,
      "graduationType": this.tutorDetails.graduationType,
      "courseCode": this.tutorDetails.courseCode,
      "streamCode": this.tutorDetails.streamCode,
      "year": this.tutorDetails.year,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempSemester), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          if (this.userType == "R0001") {
            if (this.tutorchildArray.length > 0) {
              for (let i = 0; i < this.tutorchildArray.length; i++) {
                if (this.tutorchildArray[i].academicYear == this.tutorDetails.academicYear) {
                  this.semesterDetailsArray = data['result'].filter(y => y.semester == this.tutorchildArray[i].semester)
                  return;
                }
                else {
                  this.semesterDetailsArray = data['result']
                }
              }
            } else {
              this.semesterDetailsArray = data['result']
            }
          } else {
            this.semesterDetailsArray = data['result']
          }
          // this.semesterDetailsArray = data['result']
        }
      })
  }

  /**
 * getting section list based on semester
 */

  sectionDetailsArray: any = [];
  onChangeSemester() {
    this.sectionDetailsArray = [];
    this.subjectDetailsArray = [];
    this.tutorDetails.section = null;
    this.tutorDetails.subjectCode = null;
    let tempsection = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.tutorDetails.departmentCode,
      "academicYear": this.tutorDetails.academicYear,
      "graduationType": this.tutorDetails.graduationType,
      "courseCode": this.tutorDetails.courseCode,
      "year": this.tutorDetails.year,
      "streamCode": this.tutorDetails.streamCode,
      "semester": this.tutorDetails.semester
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempsection), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.sectionDetailsArray = data['result']
        }
      })
  }

  /**
 * getting subject list based on section
 */
  subjectDetailsArray: any = []
  onChangeSection() {
    this.subjectDetailsArray = [];
    this.tutorDetails.subjectCode = null;
    let tempSubject = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.tutorDetails.departmentCode,
      "academicYear": this.tutorDetails.academicYear,
      "graduationType": this.tutorDetails.graduationType,
      "courseCode": this.tutorDetails.courseCode,
      "year": this.tutorDetails.year,
      "semester": this.tutorDetails.semester,
      "streamCode": this.tutorDetails.streamCode,
      "section": this.tutorDetails.section
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempSubject), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.subjectDetailsArray = data['result']
        }
      })
  }



  monthArray: any = []; startMonth: any;
  toMonth: any;
  getMonths() {
    let tempMonth = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "codeId": "MONT"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempMonth), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.monthArray = data['result']
        }
      })
  }

  stufeeacademicYear: any
  submitFeesLink() {


    // if (this.AllDetailsObj.allowance && this.AllDetailsObj.allowanceAmount) {
    //   this.allowanceErArray.push(this.AllDetailsObj);
    //   this.AllDetailsObj = {}

    //   // if (data['error'] == false) {
    //   //   Swal.fire({
    //   //     text: data['message'],
    //   //     icon: 'success'
    //   //   });
    // }
    // else {
    //   Swal.fire({
    //     text: 'Please Fill the Mandatory Feild..!',
    //     icon: 'error'
    //   });
    // }
    if (this.packageCode == "" || this.packageCode == null || this.packageCode == undefined) {
      this.toastr.error("PLease Select the Package");
    }

    else if (this.stufeeacademicYear == "" || this.stufeeacademicYear == null || this.stufeeacademicYear == undefined) {
      this.toastr.error("PLease Select the AcademicYear");
    }
    else if (this.startMonth == "" || this.startMonth == null || this.startMonth == undefined) {
      this.toastr.error("PLease Select the Start Month");
    }
    else if (this.paymentOption == "" || this.paymentOption == null || this.paymentOption == undefined) {
      this.toastr.error("PLease Select the PaymentOption");
    }
    else {
      let submitValue = {
        organizationId: this.newArray.organizationId,
        groupId: this.newArray.groupId,
        institutionId: this.newArray.institutionId,
        studentCode: this.employeeid,
        acdemicYear: this.stufeeacademicYear,
        studentId: this.stdRegnId,
        packageCode: this.packageCode,
        feeCollectionPeriod: this.paymentOption,
        totalAmount: this.totalOfLinkedPackage,
        collectedAmount: 0,
        userId: this.newArray.userId,
        formCode: "FeeLi",
        studentFeeDetails: this.linkedPackageDetailArray.map(x => {
          return {
            feeType: x.feeType,
            feeGroup: x.feeGroup,
            feeClass: x.feeClass,
            feeCode: x.feeCode,
            payableAmount: x.rate,
            paidAmount: 0
          }
        }),
        breakUpDetails: this.letMonthBReakUpArray.map(x => {
          if (x.monthNew == 1) {
            x.month = "MONT0001"
          }
          if (x.monthNew == 2) {
            x.month = "MONT0002"
          }
          if (x.monthNew == 3) {
            x.month = "MONT0003"
          }
          if (x.monthNew == 4) {
            x.month = "MONT0004"
          }
          if (x.monthNew == 5) {
            x.month = "MONT0005"
          }
          if (x.monthNew == 6) {
            x.month = "MONT0006"
          }
          if (x.monthNew == 7) {
            x.month = "MONT0007"
          }
          if (x.monthNew == 8) {
            x.month = "MONT0008"
          }
          if (x.monthNew == 9) {
            x.month = "MONT0009"
          }
          if (x.monthNew == 10) {
            x.month = "MONT00010"
          }
          if (x.monthNew == 11) {
            x.month = "MONT00011"
          }
          if (x.monthNew == 12) {
            x.month = "MONT00012"
          }
          return {
            month: x.month,
            amount: x.amount,
            paidAmount: 0,
            balanceAmount: 0,
            paymentStatus: "PAYS0001",
            monthOrder: x.monthOrder
          }
        }),
      }
      // if(this.toMonth == "" || this.toMonth == null || this.toMonth == undefined) {
      //   this.toastr.error("PLease Select the End Month");
      //   $('html,body').animate({
      //     scrollTop:$(".toMonth ").offset().top -70

      //   },
      //   'slow');
      //   this.renderer.selectRootElement(".toMonth").focus();
      //   return;
      // }

      this.http.post(globals.EmployeeMaster.feesLinking, JSON.stringify(submitValue), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            })
            this.getEmpDetails(this.id)
            this.hideEditFeelink = false
            this.hideFeelink = true
          }
          else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            })

          }
        })
    }

  }

  onChangePercetageForArray(e, i) {
    if (e.target.value > 100) {
      this.childFamilyArray[i].pfPercentage = 0
      this.showMaxPercentageError();
    }
  }

  systemCodeGraduation: any = [];
  getGraduationFromSystemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "GDTY"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.systemCodeGraduation = data['result'];
          for (let i = 0; i < this.systemCodeGraduation.length; i++) {
            this.systemCodeGraduation[i].graduationTypeVal = this.systemCodeGraduation[i].applicationCodeDesc
            this.systemCodeGraduation[i].graduationType = this.systemCodeGraduation[i].applicationCode
          }
        }
      })
  }

  departmentMasterFromDepartment: any = [];
  getDepatmentFromSystemCode() {
    this.http.post(globals.DepartmentMaster.listDepart, JSON.stringify(this.departlistObj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.departmentMasterFromDepartment = data['result']
        }
      })
  }
  courseDetailSystemCode: any = [];
  getCourseFromSystemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "CR"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.courseDetailSystemCode = data['result']
          for (let i = 0; i < this.courseDetailSystemCode.length; i++) {
            this.courseDetailSystemCode[i].courseVal = this.courseDetailSystemCode[i].applicationCodeDesc
            this.courseDetailSystemCode[i].courseCode = this.courseDetailSystemCode[i].applicationCode
          }
        }
      })
  }

  streamFromSystemCode: any = [];
  getStreamFromSystemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "SCL"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.streamFromSystemCode = data['result']
          for (let i = 0; i < this.streamFromSystemCode.length; i++) {
            this.streamFromSystemCode[i].streamName = this.streamFromSystemCode[i].applicationCodeDesc
            this.streamFromSystemCode[i].streamCode = this.streamFromSystemCode[i].applicationCode
          }
        }
      })
  }

  clasFromSystemCode: any = [];
  getClassFromSystemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "CLS"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.clasFromSystemCode = data['result'];
          for (let i = 0; i < this.clasFromSystemCode.length; i++) {
            this.clasFromSystemCode[i].yearVal = this.clasFromSystemCode[i].applicationCodeDesc
            this.clasFromSystemCode[i].year = this.clasFromSystemCode[i].applicationCode
          }
        }
      })
  }

  semesterDetailsFromSystemCode: any = [];
  getSemesterfromSystemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "SEM"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.semesterDetailsFromSystemCode = data['result'];
          for (let i = 0; i < this.semesterDetailsFromSystemCode.length; i++) {
            this.semesterDetailsFromSystemCode[i].semesterVal = this.semesterDetailsFromSystemCode[i].applicationCodeDesc
            this.semesterDetailsFromSystemCode[i].semester = this.semesterDetailsFromSystemCode[i].applicationCode
          }
        }
      })
  }

  sectionDetailsFromSystemCode: any = [];
  getSectionFromSYstemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "SC"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.sectionDetailsFromSystemCode = data['result'];
          for (let i = 0; i < this.sectionDetailsFromSystemCode.length; i++) {
            this.sectionDetailsFromSystemCode[i].sectionVal = this.sectionDetailsFromSystemCode[i].applicationCodeDesc
            this.sectionDetailsFromSystemCode[i].section = this.sectionDetailsFromSystemCode[i].applicationCode
          }
        }
      })
  }

  subjectDetailsFromSystemCode: any = [];
  getSubjectFromSystemCode() {
    let temp = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      codeId: "SUB"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.subjectDetailsFromSystemCode = data['result'];
          for (let i = 0; i < this.subjectDetailsFromSystemCode.length; i++) {
            this.subjectDetailsFromSystemCode[i].subjectName = this.subjectDetailsFromSystemCode[i].applicationCodeDesc
            this.subjectDetailsFromSystemCode[i].subjectCode = this.subjectDetailsFromSystemCode[i].applicationCode
          }
        }
      })
  }
}
