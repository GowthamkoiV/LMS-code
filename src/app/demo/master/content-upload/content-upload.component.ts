import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
// import { EncryptionService } from "../../../encryption.service";
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';
import * as globals from '../../../global'
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-content-upload',
  templateUrl: './content-upload.component.html',
  styleUrls: ['./content-upload.component.scss']
})
export class ContentUploadComponent implements OnInit {

  newArray: any = [];
  encryptionKey:any;
  constructor(private toastr: ToastrService, private fb: FormBuilder, private http: HttpClient, private activatedRouter: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService) {

  }
  ngOnInit(): void {
    this.newArray = globals.fetchDataFromLocalStore()
    this.getCourseDetails();
    this.getClassDetails();
    this.getSubjectDetails()
  }

  /**
 * getting course list from system code
 */

  courseDetailsArray = [];
  courseCode: any;
  getCourseDetails() {

    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      'codeId': "CR",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.courseDetailsArray = data['result']
        }
      })
  }
  /**
 * getting class list from system code
 */

  classListArray = [];
  class: any;
  getClassDetails() {

    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      'codeId': "CLS",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.classListArray = data['result']
        }
      })
  }
  /**
 * getting subject list from system code
 */

  subjectListArray = [];
  subjectCode: any;
  getSubjectDetails() {

    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      'codeId': "SUB",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.subjectListArray = data['result']
        }
      })
  }

  

}
