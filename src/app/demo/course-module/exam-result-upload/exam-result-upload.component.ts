import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';
import * as globals from '../../../global'
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { PdfViewerModule } from 'ng2-pdf-viewer';

@Component({
  selector: 'app-exam-result-upload',
  templateUrl: './exam-result-upload.component.html',
  styleUrls: ['./exam-result-upload.component.scss']
})
export class ExamResultUploadComponent {

  class: any
  section: any
  examType: any
  studentId: any
  grade: any
  remarks: any
  academicYear: number;
  departmentCode: any
  graduationType: any
  courseCode: any
  semester: any
  totalMarks: any
  marksSecured: any
  resultfile: any
  examResultForm: UntypedFormGroup
  documentDescription: any;
  documentType: any;
  streamCode: any
  newArray: any = []

  

  showPdfViewer = false;
  pdfSrc = 'assets/images/pdf.pdf'; // Updated path

  togglePdfViewer() {
    this.showPdfViewer = !this.showPdfViewer;
  }


  constructor(private toastr: ToastrService, private fb: FormBuilder, private http: HttpClient, private activatedRouter: ActivatedRoute, private router: Router) {
    this.examResultForm = fb.group({
      academicYear: [0, Validators.required],
      departmentCode: [0, Validators.required],
      graduationType: [0, Validators.required],
      streamCode: [0, Validators.required],
      courseCode: [0, Validators.required],
      class: [0, Validators.required],
      semester: [0, Validators.required],
      section: [0, Validators.required],
      studentId: [0, Validators.required],
      examType: [0, Validators.required],
      totalMarks: [0, Validators.required],
      remarks: [0, Validators.required],
      grade: [0, Validators.required],
      marksSecured: [0, Validators.required],
    })

    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.getExamdetails(tableElementData);
      }
    })
  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
    this.examtypelist()
    this.getAcademicYear()
  }

  /**
* getting section list from system codes
*/

  examValue: any = []; examtypeList: any = [];
  examObj: any = {}
  examtypelist() {
    let temp = [];
    this.examObj['organizationId'] = 1
    this.examObj['groupId'] = 1
    this.examObj['institutionId'] = 1
    this.examObj['codeId'] = "EXAM"
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(this.examObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data.result.lenght != 0) {
          this.examValue = data['result'];
          if (this.examValue.length > 0) {
            this.examValue.forEach(element => {
              temp.push({ id: element.applicationCode, text: element.applicationCodeDesc, exam: element.applicationCodeDesc })
            });
            this.examtypeList = temp;
          }
        }
      }
    )
  }

  examTypeDesc: any
  getExamtype(e) {
    if (this.examValue.length > 0) {
      for (let i = 0; i < this.examtypeList.length; i++) {
        if (e) {
          if (this.examtypeList[i].id == e) {
            this.examTypeDesc = this.examtypeList[i].exam
          }
        }
      }
    }
  }

  cancleForm() {
    this.examResultForm.reset();
  }

  /**
 * getting academic year list from master screen
 */

  acdemicYearArray: any = []
  getAcademicYear() {
    let tempAcademic = {
      "organizationId": 1,
      "groupId": 1,
      "institutionId": 1,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempAcademic), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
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
    this.graduationType = null;
    this.departmentCode = null;
    this.courseCode = null;
    this.streamCode = null;
    this.class = null;
    this.semester = null;
    this.section = null;
    this.graduationDetailArray = [];
    this.departmentArray = [];
    this.courseDetailsArray = [];
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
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

  departmentArray = [];
  onChangeGraduation() {
    this.departmentCode = null;
    this.courseCode = null;
    this.streamCode = null;
    this.class = null;
    this.semester = null;
    this.section = null;
    this.departmentArray = [];
    this.courseDetailsArray = [];
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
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

  courseDetailsArray = [];
  onChangeDepartmentType() {
    this.courseCode = null;
    this.streamCode = null;
    this.class = null;
    this.semester = null;
    this.section = null;
    this.courseDetailsArray = [];
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "graduationType": this.graduationType,
      "academicYear": this.academicYear,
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
    this.streamCode = null;
    this.class = null;
    this.semester = null;
    this.section = null;
    this.streamDetailsArray = [];
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    let tempstream = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "academicYear": this.academicYear,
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
    this.semester = null;
    this.section = null;
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
    let tempSemester = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "streamCode": this.streamCode,
      "academicYear": this.academicYear,
      "year": this.class,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempSemester), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.semesterDetailsArray = data['result']
        }
      })
  }

  /**
 * getting Student Info
 */


  feesCollectioListMonth: any; selectMonth: any; studentCode: any; packageCode: any;
  getStudentIdInfo() {
    if (!this.studentId) {
      this.toastr.error("Please Enter student id");
      return;
    }
    let temp = {
      'studentId': this.studentId
    }
    this.http.post(globals.feesCollection.getStudentInfo, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
        } else {
          this.toastr.error(data['message']);
          this.studentId = "";
        }
      })
  }



  /**
 * getting section list based on semester
 */

  sectionDetailsArray: any = [];
  onChangeSemester() {
    let tempsection = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "year": this.class,
      "streamCode": this.streamCode,
      "academicYear": this.academicYear,
      "semester": this.semester
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempsection), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.sectionDetailsArray = data['result']
        }
      })
  }

  validateTotalmarks() {
    if (this.totalMarks > 1000) {
      this.totalMarks = ""
      Swal.fire({
        text: "Maximum Limit is 1000",
        icon: 'warning'
      })
    }
  }

  validatesecuredMarks() {
    if (this.marksSecured > this.totalMarks) {
      this.marksSecured = ""
      Swal.fire({
        text: "Secured Marks Can't Be Greater Than Total Marks",
        icon: 'warning'
      })
    }
  }

  DocFileArray: any = []; fileDetails: any = {}; imageUrls: any; fileData: any;
  onFileChange(event) {
    if (event.target.files && event.target.files[0]) {
      const newFileData = event.target.files;
      // if (newFileData[0].size > 1500000) { // 1.5 MB in bytes
      //   Swal.fire({
      //     text: 'Image Size should not exceed 1.5 MB',
      //     icon: 'warning'
      //   });
      // }
      // else {
        // Clear previous file details
        this.fileDetails = {};
        this.DocFileArray = [];

        for (let i = 0; i < newFileData.length; i++) {
          let TemFiles: any = [];
          this.fileDetails = {
            name: '',
            size: '',
            type: '',
            files: ''
          };
          var reader = new FileReader();
          reader.onload = (event: any) => {
            TemFiles.push(event.target.result);
          }
          reader.readAsDataURL(newFileData[i]);
          this.fileDetails['name'] = newFileData[i].name;
          this.documentDescription = newFileData[i].name;
          this.fileDetails['size'] = newFileData[i].size;
          this.fileDetails['type'] = newFileData[i].type;
          this.documentType = newFileData[i].type;
          this.fileDetails['files'] = TemFiles;
          this.DocFileArray.push(this.fileDetails);
        }
      // }
    }
  }

  markSheet: any
  viewsheet() {
    // this.ImageView = this.fileDetails.files;
    // this.ImageView = this.sanitizer.bypassSecurityTrustResourceUrl(this.fileDetails.files);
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
        <object data="${this.fileDetails.files}" width="100%" height="501" style="height: 100vh;"></object>
        </body>
          </html>`);
    popupWin.document.close();

  }


  //view documents
  ImageView: any;
  ViewUpload(value, imageName) {

    if (this.fileDetails.files) {
      value = this.fileDetails.files;
    }
    else {
      value = this.markSheetData;
    }

    this.ImageView = value;

    console.log(value)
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

  submitExamResult(value) {
    if (this.examResultForm.invalid) {
      Swal.fire({
        text: "Please Enter All Mandatory Fields",
        icon: "warning"
      })
    }
    else if ((!this.fileDetails.files || this.fileDetails.files.length === 0) && !this.markSheetData) {
      Swal.fire({
        text: "Please Upload Mark Sheet",
        icon: "warning"
      })
    }
    else {
      if (this.id) {
        value['id'] = this.id
        value['uploadMarkSheet'] = (this.fileDetails.files && this.fileDetails.files.length > 0 ? this.fileDetails.files[0] : "") ?
          this.fileDetails.files && this.fileDetails.files.length > 0 ? this.fileDetails.files[0] : "" : this.markSheetData
      }
      else if (!this.id) {
        value['uploadMarkSheet'] = this.fileDetails.files && this.fileDetails.files.length > 0 ? this.fileDetails.files[0] : ""
      }
      value['organizationId'] = 1
      value['groupId'] = 1
      value['institutionId'] = 1
      value['userId'] = "LMS0001"
      value['formCode'] = "PG0001"
      this.http.post(globals.examResult.createExamResult, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              title: data['message'],
              icon: 'success'
            })
            this.router.navigate(['/course/exam-result-list'])
          } else {
            if (data['message'] == "Validation error") {
              Swal.fire({
                title: `Exam Results Already Uploaded For ${this.examTypeDesc}`,
                icon: 'error'
              })
            }
            else {
              Swal.fire({
                title: data['message'],
                icon: 'error'
              })
            }
          }
        }
      )
    }
  }

  id: any
  syllabusDetails: any = {}
  details: any = {}
  documentDetails: any = {}
  markSheetData: string
  getExamdetails(data) {
    this.details['organizationId'] = 1
    this.details['groupId'] = 1
    this.details['institutionId'] = 1
    this.details['id'] = data.id
    this.http.post(globals.examResult.getExamResult, JSON.stringify(this.details), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.syllabusDetails = data['result']
          this.academicYear = this.syllabusDetails[0]['academicYear']
          this.onChangeAcademicYear();
          this.graduationType = this.syllabusDetails[0]['graduationType']
          this.onChangeGraduation()
          this.departmentCode = this.syllabusDetails[0]['departmentCode']
          this.onChangeDepartmentType()
          this.courseCode = this.syllabusDetails[0]['courseCode']
          this.onChangeCourse()
          this.streamCode = this.syllabusDetails[0]['streamCode']
          this.onChangeStream()
          this.class = this.syllabusDetails[0]['class']
          this.onChangeClass()
          this.semester = this.syllabusDetails[0]['semester']
          this.onChangeSemester()
          this.section = this.syllabusDetails[0]['section']
          this.examType = this.syllabusDetails[0]['examType']
          this.id = this.syllabusDetails[0]['id']
          this.marksSecured = this.syllabusDetails[0]['marksSecured']
          this.totalMarks = this.syllabusDetails[0]['totalMarks']
          this.remarks = this.syllabusDetails[0]['remarks']
          this.grade = this.syllabusDetails[0]['grade']
          this.studentId = this.syllabusDetails[0]['studentId']
          this.markSheetData = this.syllabusDetails[0]['uploadMarkSheet']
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

}
