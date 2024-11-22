import { Component } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from '@angular/common/http';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { data } from 'jquery';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from "ngx-toastr";
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
  selector: 'app-department-master',
  templateUrl: './department-master.component.html',
  styleUrls: ['./department-master.component.scss']
})
export class DepartmentMasterComponent {

  /**
 * Department Master
 *
 * Author = Pooja
 *
 * 08-12-2023
 */
  localStorageUserDetails: any;
  departobj: any = {};
  departchild: any = [];
  courseobj: any = [];
  activeDefaultStatus: any
  id: any;
  departmentType: any;
  departmentName: any;
  departmentShortName: any;
  departmentStatus: any;
  loading: boolean;
  updateDepartmentButton: boolean;
  submitDeaprtmentButton: boolean;
  isFieldDisabled: boolean;
  constructor(private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private activatedRouter: ActivatedRoute,
    private spinner: NgxSpinnerService) {

    /**
     * fetching data and id from list screen to update department details
     */

    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.fetchdeptDetails(tableElementData);
      }
    })
  }

  ngOnInit() {
    this.spinner.hide();
    this.getdepartmentStatus();
    this.getdepartmentType();
    this.loading = true;
    this.localStorageUserDetails = globals.fetchDataFromLocalStore()
  }

  /**
   * getting department status from system codes
   */

  statusValue: any = []; statusList: any = [];
  statusObj: any = {}
  getdepartmentStatus() {
    let temp = [];
    this.statusObj['organizationId'] = 1
    this.statusObj['groupId'] = 1
    this.statusObj['institutionId'] = 1
    this.statusObj['codeId'] = "DPST"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.statusObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.statusValue = data['result'];
          if (this.statusValue.length > 0) {
            this.statusValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.statusList = temp;
          }
        }
      }
    )
  }


  /**
   * getting department type from system codes
   */

  dpttypeValue: any = []; dptTypeList: any = [];
  dptTypeObj: any = {}
  getdepartmentType() {
    let temp = [];
    this.dptTypeObj['organizationId'] = 1
    this.dptTypeObj['groupId'] = 1
    this.dptTypeObj['institutionId'] = 1
    this.dptTypeObj['codeId'] = "DPTY"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.dptTypeObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.dpttypeValue = data['result'];
          if (this.dpttypeValue.length > 0) {
            this.dpttypeValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.dptTypeList = temp;
          }
        }
      }
    )
  }

  /**
 * adding depart line items 
 */

  departmentCode: any
  adddepartItems() {
    if (this.departobj.departmentType && this.departobj.departmentName && this.departobj.departmentShortName && this.departobj.departmentStatus) {
      this.departobj.departmentCode = this.departobj.departmentShortName;
      // Push the departobj to departchild
      for (let i = 0; i < this.departchild.length; i++) {
        if (this.departchild[i].departmentShortName == this.departobj.departmentShortName) {
          Swal.fire({
            title: "Department Short Name can not be same",
            icon: "warning"
          })
          this.departobj.departmentShortName = '';
          return;
        }
      }
      this.departchild.push(this.departobj);
      this.isFieldDisabled = true;
      // Reset departobj and show course
      this.departobj = {};
    } else {
      this.isFieldDisabled = false;
      Swal.fire({
        title: "Please fill all the mandatory fields",
        icon: "warning"
      })
    }
  }

  /**
   * removining depart line items
   * @param i 
   */

  removedepartitems(i) {
    this.departchild.splice(i, 1)
  }

  /**
   * create function for department
   */

  DepartObj: any = {}
  createDepart() {
    if (this.departchild.length <= 0) {
      Swal.fire({
        title: "Please Enter Line Item To Submit",
      });
      return;
    }
    this.submitDeaprtmentButton = true;
    for (let i = 0; i < this.departchild.length; i++) {
      this.departchild[i].departmentCode = this.departchild[i].departmentShortName;
    }
    this.DepartObj['organizationId'] = 1
    this.DepartObj['groupId'] = 1
    this.DepartObj['institutionId'] = 1
    this.DepartObj['userId'] = "LMS0001"
    this.DepartObj['formCode'] = "PG0001"
    this.DepartObj['departmentDetails'] = this.departchild
    this.spinner.show();
    this.http.post(globals.DepartmentMaster.createDepart, JSON.stringify(this.DepartObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.spinner.show();
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success',
          })
          this.router.navigateByUrl('/master/department-master-list')
          this.submitDeaprtmentButton = true;
          this.spinner.show();
        }
        else {
          this.submitDeaprtmentButton = false;
          this.spinner.hide();
          Swal.fire({
            title: data['message'],
            icon: 'error',
          })
        }
      }
    )
  }

  /**
   * function to fetch details and binding to update data
   */

  fetchObj: any = {}
  departDetails: any = {}
  fetchdeptDetails(tableElementData) {
    this.fetchObj['organizationId'] = 1
    this.fetchObj['groupId'] = 1
    this.fetchObj['institutionId'] = 1
    this.fetchObj['id'] = tableElementData.id
    this.http.post(globals.DepartmentMaster.getDepartment, JSON.stringify(this.fetchObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.departDetails = data['result']
          this.departmentType = this.departDetails['departmentType']
          this.departmentName = this.departDetails['departmentName']
          this.departmentStatus = this.departDetails['departmentStatus']
          this.departmentShortName = this.departDetails['departmentShortName']
          this.id = this.departDetails['id']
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

  /**
   * function to update department data
   */

  departDetailsObj: any = {}
  updateDepartdetails() {
    this.updateDepartmentButton = true;
    if (!this.departmentType ||!this.departmentName || !this.departmentShortName || !this.departmentStatus) {
      this.toastr.error("Please Fill All Mandatory Fields")
      this.updateDepartmentButton = false;
    } else {
      if (this.id) {
        this.departDetailsObj['organizationId'] = 1
        this.departDetailsObj['groupId'] = 1
        this.departDetailsObj['institutionId'] = 1
        this.departDetailsObj['id'] = this.id
        this.departDetailsObj['departmentType'] = this.departmentType
        this.departDetailsObj['departmentCode'] = this.departmentShortName
        this.departDetailsObj['departmentShortName'] = this.departmentShortName
        this.departDetailsObj['departmentName'] = this.departmentName
        this.departDetailsObj['departmentStatus'] = this.departmentStatus
        this.departDetailsObj['userId'] = "LMS0001"
        this.departDetailsObj['formCode'] = "PG0001"
        this.spinner.show();
        this.http.post(globals.DepartmentMaster.updatedepart, JSON.stringify(this.departDetailsObj), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            this.spinner.show();
            if (data['error'] == false) {
              Swal.fire({
                title: data['message'],
                icon: 'success',
              })
              this.router.navigateByUrl('/master/department-master-list')
              this.updateDepartmentButton = true;
              this.spinner.show();
            }
            else {
              this.spinner.hide();
              this.updateDepartmentButton = false;
              Swal.fire({
                title: data['message'],
                icon: 'error',
              })
            }
          }
        )
      }
    }
  }

  /**
   * clearing entered fields
   */

  onclick() {
    this.departchild = [],
      this.departobj = []
  }


  onChangeDepartmentShortCode(e) {
    let departmentObject = {
      organizationId: this.localStorageUserDetails.organizationId,
      groupId: this.localStorageUserDetails.groupId,
      institutionId: this.localStorageUserDetails.institutionId,
      departmentCode: e.target.value
    }
    this.http.post(globals.DepartmentMaster.checkExistingDepartmentCode, JSON.stringify(departmentObject), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'warning'
          })
          this.departobj.departmentShortName = ''
        }
      })
  }
}
