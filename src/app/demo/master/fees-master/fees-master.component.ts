import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import * as globals from '../../../global';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { ChangeDetectorRef } from '@angular/core';
@Component({
  selector: 'app-fees-master',
  templateUrl: './fees-master.component.html',
  styleUrls: ['./fees-master.component.scss']
})
export class FeesMasterComponent {

  FeesCreateForm: UntypedFormGroup;
  newArray: any = [];
  feesType: any;
  feesGroup: any;
  feesClass: any;
  feesShortName: any;
  feesName: any;
  feesNameValue: any;
  rate: any;
  feesDisplayName: any;
  rateEditable: any;
  disablefeesMastercreate: boolean;
  isReadOnly: boolean = false
  id: any;
  feeCode: any;
  constructor(private toastr: ToastrService,
    private fb: FormBuilder,
    private http: HttpClient,
    private activatedRouter: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService,
    private cdr: ChangeDetectorRef) {
    this.FeesCreateForm = fb.group({
      feeType: ["", Validators.required],
      feeGroup: ["", Validators.required],
      feeClass: ["", Validators.required],
      feeCode: ["", Validators.required],
      feeName: ["", Validators.required],
      rate: ["", Validators.required],
      feeDisplayName: ["", Validators.required],
      rateEditable: ["", Validators.required],
    })

    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.fetchFeesDetails(tableElementData);
      }
    })
  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore();
    this.getStudentfeesType();
    this.getStudentGroupType();
    this.getStudentClassType();
    this.spinner.hide();
  }



  // Fees Type
  feesTypes: any = []; StudentFeesTypes: any = []
  getStudentfeesType() {
    let temp = []
    let FeesObject = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "FEST"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(FeesObject), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.feesTypes = data['result'];
        this.feesTypes.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.StudentFeesTypes = temp;

      })
  }


  // Fees Group
  feesGroupTypes: any = []; StudentFeesGroupTypes: any = []
  getStudentGroupType() {
    let temp = []
    let FeesGroupObject = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "FESG"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(FeesGroupObject), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.feesGroupTypes = data['result'];
        this.feesGroupTypes.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.StudentFeesGroupTypes = temp;

      })
  }

  // Fees Class
  feesClassTypes: any = []; StudentFeesClassTypes: any = []
  getStudentClassType() {
    let temp = []
    let FeesClassObject = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "FESC"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(FeesClassObject), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.feesClassTypes = data['result'];
        this.feesClassTypes.forEach(element => {
          temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, applicationCodeDesc: element.applicationCodeDesc })
        });
        this.StudentFeesClassTypes = temp;

      })
  }

  // Details For Fees Master

  fetchObj: any = {}
  feesDetails: any = {}
  fetchFeesDetails(tableElementData) {
    this.fetchObj['organizationId'] = 1
    this.fetchObj['groupId'] = 1
    this.fetchObj['institutionId'] = 1
    this.fetchObj['id'] = tableElementData.id
    this.http.post(globals.feesMaster.detailsFeesMaster, JSON.stringify(this.fetchObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.isReadOnly = true
          this.feesDetails = data['result']
          this.feeCode = this.feesDetails['feeCode']
          this.feesType = this.feesDetails['feeType']
          this.feesGroup = this.feesDetails['feeGroup']
          this.rateEditable = this.feesDetails['rateEditable']
          this.feesClass = this.feesDetails['feeClass']
          this.feesShortName = this.feesDetails['feeCode']
          this.feesName = this.feesDetails['feeName']
          this.feesDisplayName = this.feesDetails['feeDisplayName']
          this.rate = this.feesDetails['rate']
        }
        else {
          Swal.fire({
            title: data['message'],
            icon: 'error',
          })
        }
      }
    )
  }

  getrateEditable(e) {
    if (e.target.checked == true) {
      this.rateEditable = 1;
    }
    else {
      this.rateEditable = 0;
    }
  }

  // Create Fees Master

  submitFeesMaster(value) {
    if (this.feesType == "" || this.feesType == null) {
      this.toastr.error("Please Select Fees Type");
      $('html,body').animate({
        scrollTop: $(".feesType").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.feesGroup == "" || this.feesGroup == null) {
      this.toastr.error("Please Select Fees Group");
      $('html,body').animate({
        scrollTop: $(".feesGroup").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.feesClass == "" || this.feesClass == null) {
      this.toastr.error("Please Select Fees Class");
      $('html,body').animate({
        scrollTop: $(".feesClass").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.feesShortName == "" || this.feesShortName == null) {
      this.toastr.error("Please Enter Fees Short Name");
      $('html,body').animate({
        scrollTop: $(".feesShortName").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.feesName == "" || this.feesName == null) {
      this.toastr.error("Please Enter Fees  Name");
      $('html,body').animate({
        scrollTop: $(".feesName").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.feesDisplayName == "" || this.feesDisplayName == null) {
      this.toastr.error("Please Enter Fees Display Name");
      $('html,body').animate({
        scrollTop: $(".feesDisplayName").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.rate == "" || this.rate == null) {
      this.toastr.error("Please Enter Fees Rate");
      $('html,body').animate({
        scrollTop: $(".rate").offset().top - 70
      },
        'slow');
      return;
    }
    this.disablefeesMastercreate = true;
    value['organizationId'] = this.newArray.organizationId,
      value['institutionId'] = this.newArray.institutionId,
      value['groupId'] = this.newArray.groupId,
      value['feeType'] = this.feesType,
      value['feeGroup'] = this.feesGroup,
      value['feeClass'] = this.feesClass,
      value['feeCode'] = this.feesShortName,
      value['feeName'] = this.feesName,
      value['feeDisplayName'] = this.feesDisplayName,
      value['rate'] = this.rate,
      value['rateEditable'] = this.rateEditable,
      value['userId'] = this.newArray.userId,
      value['formCode'] = "PG0001"
    if (this.id) {
      value['id'] = this.id;
    }
    this.spinner.show();
    this.http.post(globals.feesMaster.createFeesMaster, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.spinner.show();
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          })
          this.router.navigateByUrl('/master/fees-master-list')
          this.disablefeesMastercreate = true;
          this.spinner.show();
        }
        else {
          this.disablefeesMastercreate = false;
          this.spinner.hide();
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }


  // validation for fee short name (codeId)

  validFeeShortName(e) {
    let shortNameValidation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "feeCode": e.target.value,
    }
    this.http.post(globals.feesMaster.validShortName, JSON.stringify(shortNameValidation), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == true) {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
          this.feesShortName = "";

        }

      }
    )
  }
}
