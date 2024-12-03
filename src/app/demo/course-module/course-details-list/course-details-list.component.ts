import { Component, OnInit } from '@angular/core';
import * as globals from '../../../global'
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseDetailsService } from '../courseDetail.service'
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-course-details-list',
  templateUrl: './course-details-list.component.html',
  styleUrls: ['./course-details-list.component.scss']
})
export class CourseDetailsListComponent implements OnInit {


  localStorageData: any = {};
  academicYear: any;
  graduationType: any;
  departmentCode: any;
  courseCode: any;
  streamCode: any;
  year: any;
  semester: any;
  section: any;
  subjectCode: any;
  chapter: any;
  constructor(private toastr: ToastrService, private http: HttpClient, private Router: Router, private courseDetailsService: CourseDetailsService, private EncrDecr: EncrDecrService, private spinner: NgxSpinnerService) {

  }

  ngOnInit(): void {
    this.localStorageData = globals.fetchDataFromLocalStore();
    this.getCourse();
    this.getYear();
  }

  onClickRoute() {
    if (this.localStorageData.isSuperAdmin == '1') {
      this.Router.navigate(['/course/course-wise-subject-list']);
    } else {
      this.Router.navigate(['/course-wise-subject-list']);
    }
  }


  /**
   * GETTING GRADUATION TYPE FROM SYSTEM CODE
   */

  courseList: any;
  getCourse() {
    let temp = [];
    let tempGraduation = {
      'organizationId': this.localStorageData.organizationId,
      'groupId': this.localStorageData.groupId,
      'institutionId': this.localStorageData.institutionId,
      'codeId': "CR"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempGraduation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.courseList = data['result'];

        }
      }
    )
  }

  /**
  * GETTING CLASS/YEAR FROM SYSTEM CODE
  */

  yearList: any;
  getYear() {
    let tempYear = {
      'organizationId': this.localStorageData.organizationId,
      'groupId': this.localStorageData.groupId,
      'institutionId': this.localStorageData.institutionId,
      'codeId': "CLS"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempYear), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.yearList = data['result'].filter((item: any) => item.applicationCode !== 'CLS0007');
        }
      }
    )
  }

  /**
   * GETTING SUBJECT BASED ON YEAR
   */

  subjectDeatails: any;
  onChangeYear(e) {
    this.spinner.show()
    let tempYear = {
      'organizationId': this.localStorageData.organizationId,
      'groupId': this.localStorageData.groupId,
      'institutionId': this.localStorageData.institutionId,
      'year': e.applicationCode
    }
    this.http.post(globals.SyllabusMaster.syllabusSubjectDetail, JSON.stringify(tempYear), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.subjectDeatails = data['result'];
          this.spinner.hide()
        }
      }
    )
  }

  chapterDetailsArray: any; chapterNewDeatils: any;
  encryptionKey: any;
  onClickSearch() {
    this.spinner.show();

    // localStorage.setItem("CompleteTopicDetails", JSON.stringify(this.chapterDetailsArray))
    this.chapterDetailsArray
    let temp = {
      // "encryptionKey": this.encryptionKey,
      "organizationId": this.localStorageData.organizationId,
      "groupId": this.localStorageData.groupId,
      "institutionId": this.localStorageData.institutionId,
      // "departmentCode": this.departmentCode,
      "courseCode": this.courseCode,
      // "semester": this.semester,
      "year": this.year,
      // "graduationType": this.graduationType,
      // "streamCode": this.streamCode,
      // "academicYear": this.academicYear,
      // "section": this.section,
      "subjectCode": this.subjectCode,
      // "chapter": this.chapter
    }
    // this.chapterNewDeatils = temp;
    // let tempNew = {
    //   fileObj: temp
    // }
    // this.Router.navigate(['/course/course-detail']);
    // var encrypted = this.EncrDecr.set('123456$#@$^@1ERF', JSON.stringify(temp));
    // this.Router.navigate(['/course/course-detail'], { queryParams: { encrypted } });
    this.http.post(globals.SyllabusMaster.onlyChapterDetails, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['result']) {
          this.chapterDetailsArray = data['result'];
          this.spinner.hide();
        }
      })
  }
  onChangeSession() {
    if (!this.courseCode) {
      this.toastr.warning('Please select Course');
      return;
    }
    if (!this.year) {
      this.toastr.warning('Please select Year');
      return;
    }
    if (!this.subjectCode) {
      this.toastr.warning('Please select Subject');
      return;
    }
    if (!this.chapter) {
      this.toastr.warning('Please select Competency');
      return;
    }
    localStorage.removeItem('Annotatedimages')
    localStorage.removeItem('homeAnnotatedimages')
    localStorage.removeItem('canvasImage')
    let temp = {
      "organizationId": this.localStorageData.organizationId,
      "groupId": this.localStorageData.groupId,
      "institutionId": this.localStorageData.institutionId,
      "courseCode": this.courseCode,
      "year": this.year,
      "subjectCode": this.subjectCode,
      "chapter": this.chapter
    }
    if (this.year == 'CLS0001' || this.year == 'CLS0003') {
      if (this.localStorageData.isSuperAdmin == '1') {
        this.Router.navigate(['/course/course-detail']);
      } else {
        this.Router.navigate(['/course-detail']);
      }
    } else {
      if (this.localStorageData.isSuperAdmin == '1') {
        this.Router.navigate(['/course/new-course-detail']);
      } else {
        this.Router.navigate(['/new-course-detail']);
      }
    }
    var encrypted = this.EncrDecr.set('123456$#@$^@1ERF', JSON.stringify(temp));

    if (this.year == 'CLS0001' || this.year == 'CLS0003') {
      if (this.localStorageData.isSuperAdmin == '1') {
        this.Router.navigate(['/course/course-detail'], { queryParams: { encrypted } });
      } else {
        this.Router.navigate(['/course-detail'], { queryParams: { encrypted } });
      }
    } else {
      if (this.localStorageData.isSuperAdmin == '1') {
        this.Router.navigate(['/course/new-course-detail'], { queryParams: { encrypted } });
      } else {
        this.Router.navigate(['/new-course-detail'], { queryParams: { encrypted } });
      }
    }
  }
}



// acdemicYearArray: any = []
// getAcademicYear() {
//   let tempAcademic = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//   }
//   this.http
//     .post(
//       globals.SyllabusMaster.syllabusDetail,
//       JSON.stringify(tempAcademic),
//       { headers: globals.HeaderValue1 }
//     )
//     .subscribe((data) => {
//       if (data['error'] == false) {
//         this.acdemicYearArray = data['result']
//       }
//     })
// }

// graduationDetailArray: any = []
// onChangeAcademicYear() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   this.semester = null;
//   this.year = null;
//   this.streamCode = null;
//   this.courseCode = null
//   this.departmentCode = null;
//   this.graduationType = null;
//   let tempAcademic = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "academicYear": this.academicYear
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempAcademic), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.graduationDetailArray = data['result']
//       }
//     })
// }

// departmentArray: any = [];
// onChangeGraduation() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   this.semester = null;
//   this.year = null;
//   this.streamCode = null;
//   this.courseCode = null
//   this.departmentCode = null;
//   let tempDepartment = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "academicYear": this.academicYear,
//     "graduationType": this.graduationType
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempDepartment), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.departmentArray = data['result']
//       }
//     })
// }

// courseDetailsArray: any = [];
// onChangeDepartmentType() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   this.semester = null;
//   this.year = null;
//   this.streamCode = null;
//   this.courseCode = null;
//   let tempEducation = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "academicYear": this.academicYear,
//     "graduationType": this.graduationType,
//     "departmentCode": this.departmentCode,
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.courseDetailsArray = data['result']
//       }
//     })
// }

// streamDetailsArray: any = [];
// onChangeCourse() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   this.semester = null;
//   this.year = null;
//   this.streamCode = null;

//   let tempstream = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "academicYear": this.academicYear,
//     "departmentCode": this.departmentCode,
//     "graduationType": this.graduationType,
//     "courseCode": this.courseCode,
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempstream), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.streamDetailsArray = data['result']
//       }
//     })
// }

// yearDetailsArray: any = [];
// onChangeStream() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   this.semester = null;
//   this.year = null;
//   let tempyear = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "departmentCode": this.departmentCode,
//     "graduationType": this.graduationType,
//     "academicYear": this.academicYear,
//     "courseCode": this.courseCode,
//     "streamCode": this.streamCode,
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempyear), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.yearDetailsArray = data['result']
//       }
//     })
// }


// semesterDetailsArray: any = [];
// onChangeClass() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   this.semester = null;
//   let tempSemester = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "departmentCode": this.departmentCode,
//     "graduationType": this.graduationType,
//     "courseCode": this.courseCode,
//     "academicYear": this.academicYear,
//     "streamCode": this.streamCode,
//     "year": this.year,
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempSemester), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.semesterDetailsArray = data['result']
//       }
//     })
// }

// sectionDetailsArray: any = [];
// onChangeSemester() {
//   this.chapter = null;
//   this.subjectCode = null;
//   this.section = null;
//   let tempsection = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "departmentCode": this.departmentCode,
//     "graduationType": this.graduationType,
//     "academicYear": this.academicYear,
//     "courseCode": this.courseCode,
//     "year": this.year,
//     "streamCode": this.streamCode,
//     "semester": this.semester
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempsection), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.sectionDetailsArray = data['result']
//       }
//     })
// }

// subjectDetailsArray: any = []
// onChangeSection() {
//   this.chapter = null;
//   this.subjectCode = null;
//   let tempSubject = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "departmentCode": this.departmentCode,
//     "graduationType": this.graduationType,
//     "academicYear": this.academicYear,
//     "courseCode": this.courseCode,
//     "year": this.year,
//     "semester": this.semester,
//     "streamCode": this.streamCode,
//     "section": this.section
//   }
//   this.http.post(globals.SyllabusMaster.syllabusDetail, JSON.stringify(tempSubject), { headers: globals.HeaderValue1 }).subscribe(
//     (data) => {
//       if (data['error'] == false) {
//         this.subjectDetailsArray = data['result']
//       }
//     })
// }

// chapterArray: any = [];
// onChangeSubject() {
//   this.chapter = null;
//   let tempSubject = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "departmentCode": this.departmentCode,
//     "courseCode": this.courseCode,
//     "semester": this.semester,
//     "year": this.year,
//     "graduationType": this.graduationType,
//     "streamCode": this.streamCode,
//     "academicYear": this.academicYear,
//     "section": this.section,
//     "subjectCode": this.subjectCode
//   }
//   this.http
//     .post(
//       globals.SyllabusMaster.chapterDetails,
//       JSON.stringify(tempSubject),
//       { headers: globals.HeaderValue1 }
//     )
//     .subscribe((data) => {
//       if (data['error'] == false) {
//         this.chapterArray = data['result']
//       }
//     })
// }

// topicDetailsArray: any = []; folderId: any; imageDetailsArray: any = []; mcqDetailsArray: any = []; notesArrayDetails: any = []; videoListArray: any = [];
// onChangeChapter(e) {
//   this.folderId = e.folderId;
//   this.encryptionKey = e.encryptionKey;
//   let tempSubject = {
//     "organizationId": this.localStorageData.organizationId,
//     "groupId": this.localStorageData.groupId,
//     "institutionId": this.localStorageData.institutionId,
//     "departmentCode": this.departmentCode,
//     "courseCode": this.courseCode,
//     "semester": this.semester,
//     "year": this.year,
//     "graduationType": this.graduationType,
//     "streamCode": this.streamCode,
//     "academicYear": this.academicYear,
//     "section": this.section,
//     "subjectCode": this.subjectCode,
//     "chapter": e.chapter
//   }
//   this.http
//     .post(
//       globals.SyllabusMaster.chapterDetails,
//       JSON.stringify(tempSubject),
//       { headers: globals.HeaderValue1 }
//     )
//     .subscribe((data) => {
//       if (data['error'] == false) {
//         this.chapterDetailsArray = data['result']
//         this.courseDetailsService.setChapterDetails(this.chapterDetailsArray);

//         this.topicDetailsArray = data['result'][0].topicDetails;
//         this.imageDetailsArray = data['result'][0].imageList;
//         this.mcqDetailsArray = data['result'][0].MCQdetails;
//         this.notesArrayDetails = data['result'][0].notesList;
//         this.videoListArray = data['result'][0].videoList;
//         this.mcqDetailsArray.forEach(obj => {
//           // Check if options is a string
//           if (typeof obj.options === 'string') {
//             // Split the string into an array using comma as delimiter
//             let optionsArray = obj.options.split(',');

//             // Map each value to an object with id and name properties
//             obj.options = optionsArray.map((value, index) => ({
//               id: `option ${index + 1}`,
//               name: value.trim() // Trim extra spaces
//             }));
//           }
//         });
//       }
//     })
// }


