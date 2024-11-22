import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';
import * as globals from '../../../global'
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-fee-package',
  templateUrl: './fee-package.component.html',
  styleUrls: ['./fee-package.component.scss']
})
export class FeePackageComponent {

  /**
* Fee Package
*
* Author = Pooja
*
* 16-01-2023
*/

  feePackageForm: UntypedFormGroup
  departmentCode: any
  graduationType: any
  graduation: any
  year: any
  academicYear: any
  semester: any
  subjectCode: any
  courseCode: any
  feePackageObj: any = {}
  updateDepartmentButton: boolean
  feePackagechild: any = []
  totalAmount: any
  packageName: any
  id: any
  Submitmaster: boolean = false
  streamCode: any
  edepartmentCode: any;
  egraduationType: any;
  ecourseCode: any;
  estreamCode: any;
  eyear: any;
  esemester: any;
  isReadOnly: boolean = false
  isActive: number;
  isDeleted: number;

  constructor(private toastr: ToastrService, private fb: FormBuilder, private http: HttpClient, private activatedRouter: ActivatedRoute, private router: Router) {
    this.feePackageForm = fb.group({
      departmentCode: [0, Validators.required],
      academicYear: [0, Validators.required],
      graduationType: [0, Validators.required],
      courseCode: [0, Validators.required],
      streamCode: [0, Validators.required],
      year: [0, Validators.required],
      semester: [0, Validators.required],
      packageName: [0, Validators.required],
      // totalAmount: [0, Validators.required],
    })

    this.newArray = globals.fetchDataFromLocalStore();
    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.getfeedetails(tableElementData);
      }
    })
  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore();
    this.academicyear()
    this.feetypeList()
  }

  /**
   * fetching fee details to update
   */

  feeDetails: any = {}
  details: any = {}
  documentDetails: any = {}
  packageCode: any
  getfeedetails(data) {
    this.details['organizationId'] = this.newArray.organizationId
    this.details['groupId'] = this.newArray.groupId
    this.details['institutionId'] = this.newArray.institutionId
    this.details['id'] = data.id
    this.http.post(globals.feePackage.getFeePackageDetails, JSON.stringify(this.details), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.feeDetails = data['result']
          this.academicYear = this.feeDetails['academicYear']
          this.onChangeAcademicYear()
          this.graduationType = this.feeDetails['graduationType']
          this.egraduationType = this.feeDetails['graduationType']
          this.onChangeGraduation()
          this.departmentCode = this.feeDetails['departmentCode']
          this.edepartmentCode = this.feeDetails['departmentCode']
          this.onChangeDepartmentType()
          this.courseCode = this.feeDetails['courseCode']
          this.ecourseCode = this.feeDetails['courseCode']
          this.onChangeCourse()
          this.streamCode = this.feeDetails['streamCode']
          this.estreamCode = this.feeDetails['streamCode']
          this.onChangeStream()
          this.year = this.feeDetails['year']
          this.eyear = this.feeDetails['year']
          this.onChangeClass()
          this.semester = this.feeDetails['semester']
          this.esemester = this.feeDetails['semester']
          this.packageName = this.feeDetails['packageName']
          this.packageCode = this.feeDetails['packageCode']
          this.feePackagechild = this.feeDetails['packageDetails']
          this.totalAmount = this.feeDetails['totalAmount']
          this.id = this.feeDetails['id']
        }
        else {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }

  /**
   * creating and updating fee package
   * @param value 
   */

  submitfeePackage(value) {
    if (this.feePackageForm.invalid) {
      this.Submitmaster = false
      Swal.fire({
        text: "Please Fill All Mandatory Fields",
        icon: "warning"
      })
    }
    else if (this.feePackagechild.length <= 0 || this.feePackagechild.length == undefined) {
      Swal.fire({
        text: "Please Add Package",
        icon: "warning"
      })
    }
    else if (!this.Submitmaster) {
      this.Submitmaster = true
      value['organizationId'] = this.newArray.organizationId
      value['groupId'] = this.newArray.groupId
      value['institutionId'] = this.newArray.institutionId
      value['userId'] = this.newArray.loginId
      value['formCode'] = "PG0001"
      value['totalAmount'] = this.totalAmount
      value['packageDetails'] = this.feePackagechild.map(x => {
        return {
          feeType: x.feeType,
          feeGroup: x.feeGroup,
          feeClass: x.feeClass,
          feeCode: x.feeCode,
          rate: x.rate,
          id: x.id
        }
      })
      if (this.id == undefined) {
        this.http.post(globals.feePackage.createFeePackage, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            if (data['error'] == false) {
              Swal.fire({
                text: data['message'],
                icon: "success"
              })
              this.router.navigate(['/master/fee-package-list'])
            } else {
              Swal.fire({
                text: data['message'],
                icon: "warning"
              })
              this.Submitmaster = false

            }
          }
        )
      }
      else {
        value['id'] = this.id
        value['packageCode'] = this.packageCode
        this.http.post(globals.feePackage.updateFeePackage, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            if (data['error'] == false) {
              Swal.fire({
                text: data['message'],
                icon: "success"
              })
              this.router.navigate(['/master/fee-package-list'])
            } else {
              Swal.fire({
                text: data['message'],
                icon: "warning"
              })
            }
          }
        )
      }
    }
  }

  // Calculate total amount 
  calculateTotalAmount() {
    let total = 0;
    if (this.feePackageObj.rate) {
      total += parseFloat(this.feePackageObj.rate);
    }
    for (const child of this.feePackagechild) {
      if (child.rate) {
        total += parseFloat(child.rate);
      }
    }
    this.totalAmount = total.toFixed();
  }

  // Calculate total amount in children
  calculatechildTotalAmount() {
    let total = 0;
    this.totalAmount = 0;
    for (const child of this.feePackagechild) {
      if (child.rate) {
        total += parseFloat(child.rate);
      }
    }
    this.totalAmount = total.toFixed(2);
  }

  onChangeRate() {
    this.calculatechildTotalAmount();
    // this.calculateTotalAmount();
  }


  // get fee type list from fee master list
  feeTypeList: any = []; newArray: any = []
  feeListObj: any = {}; feelistArray: any = []
  feetypeList() {
    let temp = []
    this.feeListObj['organizationId'] = this.newArray.organizationId;
    this.feeListObj['institutionId'] = this.newArray.institutionId;
    this.feeListObj['groupId'] = this.newArray.groupId;
    this.http.post(globals.feePackage.listfeeMaster, JSON.stringify(this.feeListObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data && data.result && data.result.length !== undefined && data.result.length !== null && data.result.length !== 0) {
          this.feelistArray = data['result'];
          if (this.feelistArray.length > 0) {
            this.feelistArray.forEach(element => {
              if (element.feeTypeVal != null) {
                temp.push({
                  feeName: element.feeName, id: element.feeCode, text: element.feeName, feeGroup: element.feeGroup,
                  feeClass: element.feeClass, rate: element.rate, feeCode: element.feeCode, feeType: element.feeType, rateEditable: element.rateEditable
                });
              }
            });
            this.feeTypeList = temp;
          }
        }
      }
    );
  }

  /**
   * fetching rate,fee group, fee code and fee class based on fee type and 
   * @param e 
   */

  getFeeRate(e) {
    if (e) {
      this.feePackageObj.rate = e.rate;
      this.feePackageObj.feeGroup = e.feeGroup;
      this.feePackageObj.feeClass = e.feeClass;
      this.feePackageObj.feeType = e.feeType;
      this.feePackageObj.rateEditable = e.rateEditable;
    }
    if (this.feePackageObj.rateEditable == 1) {
      this.isReadOnly = false
    } else {
      this.isReadOnly = true
    }
  }

  getchildFeeRate(e, i) {
    if (e) {
      this.feePackagechild[i].rate = e.rate;
      this.feePackagechild[i].feeGroup = e.feeGroup;
      this.feePackagechild[i].feeClass = e.feeClass;
      this.feePackagechild[i].feeType = e.feeType;
      this.feePackagechild[i].rateEditable = e.rateEditable;
    } else {
      this.feePackagechild[i].rate = [];
    }
    if (this.feePackagechild[i].rateEditable == 1) {
      this.isReadOnly = false
      this.calculatechildTotalAmount();
    } else {
      this.isReadOnly = true
    }
  }

  /**
   * adding fee details line items
   */

  feeCode: any
  feeGroup: any
  feeClass: any
  addFeeItems() {
    if (this.feePackageObj.feeCode && this.feePackageObj.rate) {
      const isfeeTypeExists = this.feePackagechild.some(items => items.feeCode == this.feePackageObj.feeCode)
      if (isfeeTypeExists) {
        Swal.fire({
          text: "Fee Name Already Exists",
          icon: "warning"
        });
      }
      else {
        const feeItem = {
          feeType: this.feePackageObj.feeType,
          rate: this.feePackageObj.rate,
          feeCode: this.feePackageObj.feeCode,
          feeGroup: this.feePackageObj.feeGroup,
          feeClass: this.feePackageObj.feeClass,
        };
        this.calculateTotalAmount()
        this.feePackagechild.push(feeItem)
        this.feePackageObj = {}
      }
    } else {
      Swal.fire({
        text: "Please Enter All Mandatory Fields",
        icon: "warning"
      })
    }
  }

  /**
   * deleting fee package line items
   * @param i 
   */

  removeFeeitems(data, i) {
    if (data.isActive == 0) {
      this.isActive = 1
      this.isDeleted = 0
    } else {
      this.isActive = 0
      this.isDeleted = 1
    }
    if (this.feePackagechild[0].id) {
      let deleteChildPackage = {
        organizationId: this.newArray.organizationId,
        groupId: this.newArray.groupId,
        institutionId: this.newArray.institutionId,
        packageCode: this.packageCode,
        id: data.id,
        serialNumber: data.serialNumber,
        isActive: this.isActive,
        isDeleted: this.isDeleted,
      }
      this.http.post(globals.feePackage.inactiveFeeDetails, JSON.stringify(deleteChildPackage), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            })
            this.feePackagechild.splice(i, 1);
            this.onChangeRate();
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            })
          }
        }
      )
    } else {
      this.feePackagechild.splice(i, 1);
    }
  }

  /**
   * getting package name based on course and class
   */

  getPackageName() {
    // Set packageName based on the selected course and class
    const selectedCourse = this.courseDetailsArray.find(course => course.courseCode === this.courseCode);
    const selectedYear = this.yearDetailsArray.find(year => year.year === this.year);

    if (selectedCourse && selectedYear) {
      this.packageName = `${selectedCourse.courseVal} - ${selectedYear.yearVal}`;
    }
  }

  /**
 * get academic year from academic master
 */

  acdemicYearArray: any = []
  academicyear() {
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
    this.graduationType = null
    let tempAcademic = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.academicYear
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempAcademic), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.graduationDetailArray = data['result']
        }
      })
  }

  /**
 * getting education list based on department
 */

  departmentArray: any = [];
  onChangeGraduation() {
    this.departmentCode = null
    if (this.graduationType == null) {
      this.graduationType = this.egraduationType;
    }
    let tempDepartment = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.academicYear,
      "graduationType": this.graduationType
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempDepartment), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.departmentArray = data['result'].filter(y => y.departmentStatus == "DPST0001")
        }
      })
  }

  /**
  * getting course list based on education
  */

  courseDetailsArray: any = [];
  onChangeDepartmentType() {
    this.courseCode = null
    if (this.departmentCode == null || this.graduationType == null) {
      this.departmentCode = this.edepartmentCode;
      this.graduationType = this.egraduationType;
    }
    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.academicYear,
      "graduationType": this.graduationType,
      "departmentCode": this.departmentCode,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.courseDetailsArray = data['result']
        }
      })
  }

  /**
  * getting class list based on course
  */

  streamDetailsArray: any = [];
  onChangeCourse() {
    this.streamCode = null
    if (this.courseCode == null || this.graduationType == null || this.departmentCode == null) {
      this.departmentCode = this.edepartmentCode;
      this.graduationType = this.egraduationType;
      this.courseCode = this.ecourseCode;
    }
    let tempstream = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.academicYear,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempstream), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.streamDetailsArray = data['result']
        }
      })
  }

  yearDetailsArray: any = [];
  onChangeStream() {
    this.year = null
    if (this.streamCode == null || this.courseCode == null || this.graduationType == null || this.departmentCode == null) {
      this.departmentCode = this.edepartmentCode;
      this.graduationType = this.egraduationType;
      this.courseCode = this.ecourseCode;
      this.streamCode = this.estreamCode;
    }
    let tempyear = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "academicYear": this.academicYear,
      "courseCode": this.courseCode,
      "streamCode": this.streamCode,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempyear), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.yearDetailsArray = data['result']
        }
      })
  }

  /**
  * getting semester list based on class
  */

  semesterDetailsArray: any = [];
  onChangeClass() {
    this.semester = null
    if (this.streamCode == null || this.courseCode == null || this.graduationType == null || this.departmentCode == null || this.year == null) {
      this.departmentCode = this.edepartmentCode;
      this.graduationType = this.egraduationType;
      this.streamCode = this.estreamCode;
      this.courseCode = this.ecourseCode;
      this.year = this.eyear;
    }
    let tempSemester = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "academicYear": this.academicYear,
      "streamCode": this.streamCode,
      "year": this.year,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempSemester), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.semesterDetailsArray = data['result']
        }
      })
  }

  /**
   * clearing data clicking on cancel
   */

  clearData() {
    this.feePackageObj = []
    this.feePackagechild = []
    this.feePackageForm.reset()
  }

}
