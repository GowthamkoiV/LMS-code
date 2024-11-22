import { Component } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from '@angular/common/http';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-course-master',
  templateUrl: './course-master.component.html',
  styleUrls: ['./course-master.component.scss']
})
export class CourseMasterComponent {

  /**
   * Course Master 
   *
   * Author = Pooja
   *
   * 05-12-2023
   */

  courseForm: UntypedFormGroup
  departobj: any = {}
  courseobj: any = {}
  departchild: any = []
  coursechild: any = []
  departmentName: any
  hidecourse: boolean = true
  departmentCode: any;
  academicYear: any;
  courseCode: any;
  year: any;
  semester: any;
  section: any;
  subjectCode: any;
  fromDate: any;
  toDate: any;
  graduationType: any;
  submitCourseMaster: any;
  updateCourseMaster: any;
  newArray: any = []
  isReadonly: boolean = true
  // spinner: any;
  constructor(private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private toastr: ToastrService,
    private activatedRouter: ActivatedRoute,
    private spinner: NgxSpinnerService) {

    this.courseForm = fb.group({
      departmentCode: ['', Validators.required],
      academicYear: ['', Validators.required],
      courseCode: ['', Validators.required],
      streamCode: ['', Validators.required],
      year: ['', Validators.required],
      semester: ['', Validators.required],
      section: ['', Validators.required],
      subjectCode: ['', Validators.required],
      fromDate: ['', Validators.required],
      toDate: ['', Validators.required],
      graduationType: ['', Validators.required],
    })

    this.newArray = globals.fetchDataFromLocalStore()
    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.getDetails(tableElementData);
      }
    })
  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
    this.spinner.hide();
    this.subCourselist();
    this.departList()
    this.graduatType()
    this.subjectlist()
    this.courselist()
    this.classlist()
    this.semesterlist()
    this.sectionlist()
    this.academicyear()
    this.updateTodate()
  }

  /**
   * Min Today Date
   */
  getToday(): string {
    return new Date().toISOString().split('T')[0]
  }

  minToDate: any
  //for min todate
  updateTodate() {
    this.toDate = ''
    if (this.fromDate) {
      const openDate = new Date(this.fromDate);
      openDate.setDate(openDate.getDate());
      this.minToDate = openDate.toISOString().split('T')[0];
    } else {
      this.minToDate = this.getToday();
    }
  }

  /**
   * getting courseCode type from system codes
   */

  gdtypeValue: any = []; gdTypeList: any = [];
  gdTypeObj: any = {}
  graduatType() {
    let temp = [];
    this.gdTypeObj['organizationId'] = this.newArray.organizationId
    this.gdTypeObj['groupId'] = this.newArray.groupId
    this.gdTypeObj['institutionId'] = this.newArray.institutionId
    this.gdTypeObj['codeId'] = "GDTY"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.gdTypeObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.gdtypeValue = data['result'];
          if (this.gdtypeValue.length > 0) {
            this.gdtypeValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.gdTypeList = temp;
          }
        }
      }
    )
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
   * getting Sub Course list from system codes
   */

  subCourseValue: any = []; subCourseList: any = [];
  subCourseObj: any = {}; streamCode: any;
  subCourselist() {
    let temp = [];
    this.subCourseObj['organizationId'] = this.newArray.organizationId
    this.subCourseObj['groupId'] = this.newArray.groupId
    this.subCourseObj['institutionId'] = this.newArray.institutionId
    this.subCourseObj['codeId'] = "SCL"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.subCourseObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.subCourseValue = data['result'];
          if (this.subCourseValue.length > 0) {
            this.subCourseValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.subCourseList = temp;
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
          this.gdtypeValue = data['result'];
          if (this.gdtypeValue.length > 0) {
            this.gdtypeValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc })
            });
            this.courseList = temp;
          }
        }
      }
    )
  }

  /**
   * get academic year list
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
        globals.AcademicYearMaster.listAcademicYear,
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
    this.departlistObj['departmentStatusVal'] = "Active"
    this.http.post(globals.DepartmentMaster.listDepart, JSON.stringify(this.departlistObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.departlistValue = data['result'];
          if (this.departlistValue.length > 0) {
            this.departlistValue.forEach(element => {
              if (element.departmentName != null) {
                temp.push({ id: element.departmentCode, text: element.departmentName, departmentName: element.departmentName })
              }
            });
            this.departmentlist = []
            this.departmentlist = temp;

          }
        }
      })
  }

  /**
   * adding course line items
   */

  department: any
  addcourseItems() {
    const requiredFields = [
      'academicYear', 'graduationType', 'year', 'semester', 'courseCode',
      'streamCode', 'section', 'subjectCode', 'departmentCode', 'fromDate',
    ];

    const isFieldsPresent = requiredFields.every(field => this.courseobj[field]);

    if (isFieldsPresent) {
      const newObj = {
        academicYear: this.courseobj.academicYear,
        graduationType: this.courseobj.graduationType,
        year: this.courseobj.year,
        semester: this.courseobj.semester,
        courseCode: this.courseobj.courseCode,
        streamCode: this.courseobj.streamCode,
        section: this.courseobj.section,
        subjectCode: this.courseobj.subjectCode,
        departmentCode: this.courseobj.departmentCode,
        fromDate: this.courseobj.fromDate,
        toDate: this.courseobj.toDate,
      };

      this.coursechild.push(newObj);
      // Reset courseobj, preserving the department
      this.courseobj = {};
    } else {
      // Display a more informative error message
      Swal.fire({
        title: "Please fill all the mandatory fields",
        icon: "info",
      });
    }
  }


  /**
   * removing course line items
   * @param i 
   */

  removecourseitems(i) {
    this.coursechild.splice(i, 1);
  }

  /**
   * creating course details linking with depart
   */

  CourseObj: any = {}
  onSubmit() {
    if (this.coursechild.length <= 0) {
      Swal.fire({
        title: "Please Enter Line Item To Submit",
      });
      return;
    }
    this.submitCourseMaster = true
    this.CourseObj['organizationId'] = this.newArray.organizationId
    this.CourseObj['groupId'] = this.newArray.groupId
    this.CourseObj['institutionId'] = this.newArray.institutionId
    this.CourseObj['courseDetails'] = this.coursechild
    this.CourseObj['userId'] = "LMS0001"
    this.CourseObj['formCode'] = "PG0001"
    this.spinner.show();
    this.http.post(globals.CourseMaster.createCourse, JSON.stringify(this.CourseObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.spinner.show();
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          })
          this.router.navigateByUrl('/master/course-list')
          this.submitCourseMaster = true;
          this.spinner.show();
        } else {
          this.submitCourseMaster = false
          this.spinner.hide();
          if (data['message'] == "Validation error") {
            Swal.fire({
              title: "The course has already been created.",
              icon: 'error'
            })
          } else {
            Swal.fire({
              title: data['message'],
              icon: 'error'
            })
          }
        }
      }
    )
  }

  updateCourseObj: any = {}
  updateCourseDetails(value) {
    if (this.courseForm.invalid) {
      this.toastr.error("Please Enter All Mandatory Fields")
      return;
    }
    this.updateCourseMaster = true;
    value['organizationId'] = this.newArray.organizationId
    value['groupId'] = this.newArray.groupId
    value['institutionId'] = this.newArray.institutionId
    value['userId'] = "LMS0001"
    // value['formCode'] = "PG0001"
    value['id'] = this.id
    this.spinner.show();
    this.http.post(globals.CourseMaster.updateCourse, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.spinner.show();
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          })
          this.router.navigateByUrl('/master/course-list')
          this.updateCourseMaster = true;
          this.spinner.show();
        }
        else {
          this.spinner.hide();
          this.updateCourseMaster = false;
          if (data['message'] == "Validation error") {
            Swal.fire({
              title: "The course has already been created.",
              icon: 'error'
            })
          } else {
            Swal.fire({
              title: data['message'],
              icon: 'error'
            })
          }
        }
      }
    )
  }

  details: any = {}
  id: any
  courseDetails: any = {}
  getDetails(tableElementData) {
    this.details['organizationId'] = this.newArray.organizationId
    this.details['groupId'] = this.newArray.groupId
    this.details['institutionId'] = this.newArray.institutionId
    this.details['id'] = this.id;

    this.http.post(globals.CourseMaster.getCourseDetails, JSON.stringify(this.details), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.courseDetails = data['result']
          this.academicYear = this.courseDetails['academicYear']
          this.subjectCode = this.courseDetails['subjectCode']
          this.departmentCode = this.courseDetails['departmentCode']
          this.streamCode = this.courseDetails['streamCode']
          this.graduationType = this.courseDetails['graduationType']
          this.courseCode = this.courseDetails['courseCode']
          this.year = this.courseDetails['year']
          this.semester = this.courseDetails['semester']
          this.section = this.courseDetails['section']
          // this.fromDate = this.courseDetails['fromDate']
          this.fromDate = moment(this.courseDetails['fromDate']).format("YYYY-MM-DD");
          this.toDate = moment(this.courseDetails['toDate']).format("YYYY-MM-DD");
          this.id = this.courseDetails['id']
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }

  validateToDate(fromDate, ToDate) {
    if (ToDate < fromDate) {
      this.toDate = null
      this.courseobj.toDate = null
      this.toastr.error("To Date can't be less than From Date")
    }
  }

  /**
   * clearing fields for depart and course
   */

  onclick() {
    this.departmentName = ""
    this.coursechild = []
    this.courseobj = []
    this.courseForm.reset()
  }


  onChangeAcademicYear() {
    this.courseobj.graduationType = null;
    this.courseobj.departmentCode = null;
    this.courseobj.courseCode = null;
    this.courseobj.streamCode = null;
    this.courseobj.year = null;
    this.courseobj.semester = null;
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }

  onChangeGraduation() {
    this.courseobj.departmentCode = null;
    this.courseobj.courseCode = null;
    this.courseobj.streamCode = null;
    this.courseobj.year = null;
    this.courseobj.semester = null;
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }

  onChangeDepartment() {
    this.courseobj.courseCode = null;
    this.courseobj.streamCode = null;
    this.courseobj.year = null;
    this.courseobj.semester = null;
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }

  onChangeCourse(){
    this.courseobj.streamCode = null;
    this.courseobj.year = null;
    this.courseobj.semester = null;
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }
  
  onChangeSubCourse(){
    this.courseobj.year = null;
    this.courseobj.semester = null;
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }

  onChangeYear(){
    this.courseobj.semester = null;
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }

  onChangeSemester(){
    this.courseobj.section = null;
    this.courseobj.subjectCode = null;
  }

  onChangeSection(){  
    this.courseobj.subjectCode = null;
  }
}
