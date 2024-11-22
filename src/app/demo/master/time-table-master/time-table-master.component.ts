import { Component, OnInit, ViewChild } from '@angular/core';
import * as global from '../../../global'
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, UntypedFormArray, UntypedFormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';
import { data } from 'jquery';
import { error } from 'console';
import e from 'cors';


@Component({
  selector: 'app-time-table-master',
  templateUrl: './time-table-master.component.html',
  styleUrls: ['./time-table-master.component.scss']
})
export class TimeTableMasterComponent implements OnInit {
  @ViewChild('closeButtonperiod') closeButtonperiod;
  timeTableForm: FormGroup;
  academicYear: string;
  courseCode: string;
  departmentCode: string;
  semester: string;
  year: string;
  section: string;
  fromDate: string;
  toDate: string;
  duration: any;
  numberofPeriods: number;
  numberofBreaks: any;
  weekArray: any = [];
  weeksArray: any = [];
  graduationType: any
  periodBreakArray: any = []
  editTimeTable: boolean = false;
  hideTable: boolean = false;
  newArray: any = []
  combinedArray: any[][] = []
  addperiodform: UntypedFormGroup
  tableid: any;
  periodfromDate: any;
  periodDuration: any;
  fromTime: any;
  toTime: any;
  day: any;
  tutorCode: any;
  subjectCode: any;
  extrasubjectCode: any
  period: any;
  periodtoDate: any;
  streamCode: any;
  disableButton: boolean = false;
  constructor(private changeDetectorRef: ChangeDetectorRef, private fb: FormBuilder, private http: HttpClient, private toastr: ToastrService, private EncrDecr: EncrDecrService, private datePipe: DatePipe, private activatedRouter: ActivatedRoute, private router: Router) {
    this.timeTableForm = fb.group(
      {
        academicYear: [{ value: null, disabled: false }, Validators.required],
        departmentCode: [{ value: null, disabled: false }, Validators.required],
        graduationType: [{ value: null, disabled: false }, Validators.required],
        courseCode: [{ value: null, disabled: false }, Validators.required],
        semester: [{ value: null, disabled: false }, Validators.required],
        year: [{ value: null, disabled: false }, Validators.required],
        section: [{ value: null, disabled: false }, Validators.required],
        fromDate: [{ value: null, disabled: false }, Validators.required],
        // toDate: [{value: null, disabled: false}, Validators.required],
        duration: [{ value: null, disabled: false }, Validators.required],
        numberofPeriods: [{ value: null, disabled: false }, Validators.required],
        startTime: [{ value: null, disabled: false }, Validators.required],
        numberofBreaks: [{ value: null, disabled: false }, Validators.required],
        streamCode: [{ value: null, disabled: false }, Validators.required]
      })
    this.weekArray = [
      { id: "time", name: 'Time', perioad: [] },
      { id: "mon", name: 'Monday', perioad: [] },
      { id: "tue", name: 'Tuesday', perioad: [] },
      { id: "wed", name: 'Wednesday', perioad: [] },
      { id: "thu", name: 'Thursday', perioad: [] },
      { id: "fri", name: 'Friday', perioad: [] },
      { id: "sat", name: 'Saturday', perioad: [] },
    ]

    this.weeksArray = [
      { id: "mon", name: 'Monday' },
      { id: "tue", name: 'Tuesday' },
      { id: "wed", name: 'Wednesday' },
      { id: "thu", name: 'Thursday' },
      { id: "fri", name: 'Friday' },
      { id: "sat", name: 'Saturday' },
    ]

    this.newArray = global.fetchDataFromLocalStore()

    // Initialize the combinedArray based on the size of weekArray and periodArray
  }
  decryptedArray: any;
  decryptedObject: any;
  decrecptObjectJason: any;
  ngOnInit(): void {
    this.checkConditionBreaks = false;
    this.updateTodate()
    this.getTutorList()
    this.getDurationDetails();
    this.getAcademicYear();
    this.getBreak();
    this.enableControls();
    this.newArray = global.fetchDataFromLocalStore();
    if (localStorage.getItem("timeTableUpdate")) {
      this.decryptedObject = localStorage.getItem("timeTableUpdate");
    }
    if (this.decryptedObject) {
      this.getTimeTableDetails(this.decryptedObject);
    }
    this.disableButton = false;
  }

  hideProceedButton: boolean = false;
  enableControls() {
    this.hideProceedButton = false;
    this.timeTableForm.get('academicYear')?.enable();
    this.timeTableForm.get('departmentCode')?.enable();
    this.timeTableForm.get('graduationType')?.enable();
    this.timeTableForm.get('courseCode')?.enable();
    this.timeTableForm.get('semester')?.enable();
    this.timeTableForm.get('year')?.enable();
    this.timeTableForm.get('section')?.enable();
    this.timeTableForm.get('fromDate')?.enable();
    this.timeTableForm.get('duration')?.enable();
    this.timeTableForm.get('numberofPeriods')?.enable();
    this.timeTableForm.get('startTime')?.enable();
    this.timeTableForm.get('numberofBreaks')?.enable();
    this.timeTableForm.get('streamCode')?.enable();
  }

  disableControls() {
    this.hideProceedButton = true;
    this.timeTableForm.get('academicYear')?.disable();
    this.timeTableForm.get('departmentCode')?.disable();
    this.timeTableForm.get('graduationType')?.disable();
    this.timeTableForm.get('courseCode')?.disable();
    this.timeTableForm.get('semester')?.disable();
    this.timeTableForm.get('year')?.disable();
    this.timeTableForm.get('section')?.disable();
    this.timeTableForm.get('fromDate')?.disable();
    this.timeTableForm.get('duration')?.disable();
    this.timeTableForm.get('numberofPeriods')?.disable();
    this.timeTableForm.get('startTime')?.disable();
    this.timeTableForm.get('numberofBreaks')?.disable();
    this.timeTableForm.get('streamCode')?.disable();
  }

  checkForDuplicate(index: any) {
    const selectedPeriod = index.periodName;
    const isDuplicate = this.periodBreakArray.some(item => item !== index && item.periodName === selectedPeriod);

    if (isDuplicate) {
      index.periodName = "";
      this.period = "";
      Swal.fire({
        text: "Break Already Provided For The Period ",
        icon: 'warning',
      })
      selectedPeriod == ""
      index.periodName = undefined;

    }
  }

  // checkForDuplicate(index: any) {
  //   const selectedPeriod = index.periodName;
  //   const isDuplicate = this.periodBreakArray.some(item => 
  //     item !== index && item.periodName === selectedPeriod
  //   );

  //   if (isDuplicate) {
  //     index.periodName = null;
  //     this.period = "";
  //     Swal.fire({
  //       text: "After Periods Can't Be ",
  //       icon: 'warning',
  //     });
  //   }
  // 

  /**
   * getting periods for adding extra periods 
   */

  addperiods: number = 0
  addperiod() {
    this.addperiods = 1
    this.period = Number(this.numberofPeriods) + 1;
    // this.periodfromDate = "";
    this.periodtoDate = "";
    this.periodDuration = "";
    // this.fromTime = this.fromTime;
    this.toTime = "";
    this.periodday = [];
    this.tutorCode = [];
    this.subjectCode = [];
    this.extrasubjectCode = null;
  }

  /**
   * getting tutor list from employee master
   */
  tutorList: any = []
  tutorValue: any = []
  getTutorList() {
    let temp = []
    let tutorObj = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      userType: "Employee"
    }
    this.http.post(global.EmployeeMaster.employeeList, JSON.stringify(tutorObj), { headers: global.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data['error'] == false) {
          this.tutorValue = data['result']
          if (this.tutorValue.length > 0) {
            this.tutorValue.forEach(element => {
              temp.push({ id: element.employeeId, text: element.displayName })
            })
            this.tutorList = temp
          }
        }
      }
    )
  }

  /**
   * getting line items for adding break details based on number of breaks
   */

  getbreakitems() {
    if (!this.decryptedObject && this.numberofPeriods
      && this.academicYear && this.departmentCode && this.graduationType && this.courseCode
      && this.year && this.semester && this.section && this.fromDate && this.duration &&
      this.numberofPeriods && this.numberofBreaks) {
      this.periodBreakArray = Array(Number(this.numberofBreaks)).fill({}).map(() => ({
        breakName: null,
        periodName: null,
        duration: null,
      }));
    }
  }

  breakNameValue: any
  onChangebreaks(i, e) {
    this.periodBreakArray[i].breakName = e.applicationCodeDesc;
    // this.hideTable = false;
    // this.weekArray = [];
    // this.breakNameValue = e.applicationCodeDesc
    // for( let i = 0 ; i < this.periodBreakArray.length; i++){
    //   this.periodBreakArray[i].breakName = this.breakNameValue
    // }

  }
  onclick() {
    // window.location.reload()
    this.timeTableForm.reset();
    this.periodBreakArray = [];
    this.weekArray = [
      { id: "time", name: 'Time', perioad: [] },
      { id: "mon", name: 'Monday', perioad: [] },
      { id: "tue", name: 'Tuesday', perioad: [] },
      { id: "wed", name: 'Wednesday', perioad: [] },
      { id: "thu", name: 'Thursday', perioad: [] },
      { id: "fri", name: 'Friday', perioad: [] },
      { id: "sat", name: 'Saturday', perioad: [] },
    ]
    this.timeTableForm.reset();
    this.disableButton = false;
    this.hideTable = false;
    this.enableControls();
  }

  validateToTime() {
    if (this.fromTime < this.toTime) {
      this.toTime = ""
      this.toastr.warning("End Time Can't Be More Than Start Time", 'Error');
    }
  }

  // getting today date 
  getToday(): string {
    return new Date().toISOString().split("T")[0];
  }

  /**
   * getting min todate from fromdate
   */

  minToDate: any
  //for todate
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
   * getting min periodtodate from periodfromdate
   */

  minAddToDate: any
  updateAddTodate() {
    this.periodtoDate = ''
    if (this.periodfromDate) {
      const openDate = new Date(this.periodfromDate);
      openDate.setDate(openDate.getDate());
      this.minAddToDate = openDate.toISOString().split('T')[0];
    } else {
      this.minAddToDate = null;
    }
  }

  validateBreaktime(index: any) {
    if (index.duration > 90) {
      index.duration = null;
      Swal.fire(
        {
          text: "Maximum Break Duration Is 90 Mins",
          icon: "warning"
        }
      )
    }
  }

  /**
   * validating input of periods 
   */

  validateperiods() {
    if (this.numberofPeriods > 12) {
      this.numberofPeriods = null
      Swal.fire({
        text: "Periods Can't Be More Than 12",
        icon: 'warning',
      })
    } else {
      return
    }
  }

  /**
   * validating input of breaks 
   * @returns 
   */

  validatebreaks() {
    if (this.numberofBreaks > 4) {
      this.numberofBreaks = ""
      Swal.fire({
        text: "Breaks Can't Be More Than 4",
        icon: 'warning',
      })
    } else {
      return
    }
  }
  validPeriod() {
    if (this.numberofPeriods) {
      if (Number(this.numberofBreaks) > Number(this.numberofPeriods)) {
        this.numberofBreaks = null;
        this.periodBreakArray = [];
        Swal.fire({
          text: "Breaks Cannot Be More Than Periods",
          icon: 'warning',
        })
      } else {
        return
      }
    }
    else {
      this.numberofBreaks = null;
      this.periodBreakArray = [];
      Swal.fire({
        text: "Please Check Periods",
        icon: 'warning',
      })
    }
  }

  /**
   * fetching time table details to update time table
   */

  timetablecode: any; extraPeriodFromTime: any
  timeTableDetailArray: any = []; timeTableDetailArrayNew: any = [];
  getTimeTableDetails(data) {
    this.timetablecode = data
    let temp = {
      "timetableCode": data,
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId
    }
    this.http
      .post(
        global.timeTable.getTimeTableDetails,
        JSON.stringify(temp),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.hideTable = true;
          this.disableControls();
          this.editTimeTable = true;
          this.academicYear = data['result'].academicYear
          this.onChangeAcademicYear(this.academicYear)
          this.graduationType = data['result'].graduationType;
          this.onChangeGraduation(this.graduationType)
          this.departmentCode = data['result'].departmentCode;
          this.onChangeDepartmentType(this.departmentCode)
          this.courseCode = data['result'].courseCode;
          this.onChangeCourse(this.courseCode)
          this.streamCode = data['result'].streamCode;
          this.onChangeStream(this.streamCode)
          this.year = data['result'].year;
          this.onChangeClass(this.year)
          this.semester = data['result'].semester;
          this.onChangeSemester(this.semester)
          this.section = data['result'].section;
          this.onChangeSection()
          this.fromDate = this.datePipe.transform(data['result'].fromDate, "yyyy-MM-dd");
          // this.periodfromDate = this.datePipe.transform(data['result'].fromDate, "yyyy-MM-dd");
          this.toDate = this.datePipe.transform(data['result'].toDate, "yyyy-MM-dd");
          this.periodtoDate = this.datePipe.transform(data['result'].toDate, "yyyy-MM-dd");
          this.getDurationDetails();
          this.duration = data['result'].duration;
          this.onChangeDuration(this.duration);
          this.numberofPeriods = data['result'].numberofPeriods;
          this.numberofBreaks = data['result'].numberofBreaks;
          this.startTime = data['result'].startTime;
          this.tableid = data['result'].id;
          this.timetablecode = data['result'].timetableCode;
          const groupedData = data['result'].timeTableDetail.reduce((result, perioad) => {
            // Check if there is already a group for the current category
            if (!result[perioad.day]) {
              // If not, create a new group
              result[perioad.day] = [];
            }
            // Add the current item to the group
            result[perioad.day].push(perioad);

            return result;
          }, {});
          // Convert the grouped data into an array if needed
          const groupedArray = Object.keys(groupedData).map(key => ({
            name: key,
            perioad: groupedData[key],
          }));
          for (let i = 0; i < groupedArray.length; i++) {
            if (groupedArray[i].name == "mon") {
              groupedArray[i].name = "Monday"
            }
            if (groupedArray[i].name == "tue") {
              groupedArray[i].name = "Tuesday"
            }
            if (groupedArray[i].name == "wed") {
              groupedArray[i].name = "Wednesday"
            }
            if (groupedArray[i].name == "thu" || groupedArray[i].name == "thur") {
              groupedArray[i].name = "Thursday"
            }
            if (groupedArray[i].name == "fri") {
              groupedArray[i].name = "Friday"
            }
            if (groupedArray[i].name == "sat") {
              groupedArray[i].name = "Saturday"
            }
            if (groupedArray[i].name == "time") {
              groupedArray[i].name = "Time"
            }
          }
          this.weekArray = groupedArray;
        }
        for (let i = 0; i < this.weekArray.length; i++) {
          this.fromTime = this.weekArray[this.weekArray.length - 1].perioad[this.weekArray[this.weekArray.length - 1].perioad.length - 1].toTime;
          this.extraPeriodFromTime = this.weekArray[this.weekArray.length - 1].perioad[this.weekArray[this.weekArray.length - 1].perioad.length - 1].toTime;
        }
      })
  }

  /**
   * academic list
   */

  acdemicYearArray: any = []
  getAcademicYear() {
    let tempAcademic = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
    }
    this.http
      .post(
        global.SyllabusMaster.courseDetails,
        JSON.stringify(tempAcademic),
        { headers: global.HeaderValue1 }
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
  onChangeAcademicYear(e) {
    this.graduationType = null;
    this.departmentCode = null;
    this.courseCode = null;
    this.streamCode = null;
    this.year = null;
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
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempAcademic), { headers: global.HeaderValue1 }).subscribe(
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
  onChangeGraduation(e) {
    this.departmentCode = null;
    this.courseCode = null;
    this.streamCode = null;
    this.year = null;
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
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempDepartment), { headers: global.HeaderValue1 }).subscribe(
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
  onChangeDepartmentType(e) {
    this.courseCode = null;
    this.streamCode = null;
    this.year = null;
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
      "academicYear": this.academicYear,
      "graduationType": this.graduationType,
      "departmentCode": this.departmentCode,
    }
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempEducation), { headers: global.HeaderValue1 }).subscribe(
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
  onChangeCourse(e) {
    this.streamCode = null;
    this.year = null;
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
      "academicYear": this.academicYear,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
    }
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempstream), { headers: global.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.streamDetailsArray = data['result']
        }
      })
  }

  yearDetailsArray: any = [];
  onChangeStream(e) {
    this.year = null;
    this.semester = null;
    this.section = null;
    this.yearDetailsArray = [];
    this.semesterDetailsArray = [];
    this.sectionDetailsArray = [];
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
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempyear), { headers: global.HeaderValue1 }).subscribe(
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
  onChangeClass(e) {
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
      "academicYear": this.academicYear,
      "streamCode": this.streamCode,
      "year": this.year,
    }
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempSemester), { headers: global.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.semesterDetailsArray = data['result']
        }
      })
  }

  /**
 * getting section list based on semester
 */

  sectionDetailsArray: any = [];
  onChangeSemester(e) {
    this.section = null;
    this.subjectCode = ''
    this.subjectDetailsArray = []
    this.sectionDetailsArray = [];
    let tempsection = {

      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "academicYear": this.academicYear,
      "courseCode": this.courseCode,
      "year": this.year,
      "streamCode": this.streamCode,
      "semester": this.semester
    }
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempsection), { headers: global.HeaderValue1 }).subscribe(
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
    this.subjectCode = [];
    let tempSubject = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "academicYear": this.academicYear,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "year": this.year,
      "semester": this.semester,
      "streamCode": this.streamCode,
      "section": this.section
    }
    this.http.post(global.SyllabusMaster.courseDetails, JSON.stringify(tempSubject), { headers: global.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.subjectDetailsArray = data['result']
        }
      })
  }

  durationArray: any = [];
  getDurationDetails() {
    let tempDuration = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "DUR"
    }
    this.http
      .post(
        global.SystemCodes.getbyidsystemCode,
        JSON.stringify(tempDuration),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.durationArray = data['result'];
        }
      })
  }
  BreakArray: any = [];
  getBreak() {
    let tempBreak = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "TTB"
    }
    this.http
      .post(
        global.SystemCodes.getbyidsystemCode,
        JSON.stringify(tempBreak),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.BreakArray = data['result'];
        }
      })
  }



  periodArray: any = [
    {

    }
  ];


  onChangePeriod(e) {
    this.periodArray = [];
    for (let i = 0; i < e; i++) {
      let temp = {
        period: i + 1,
        periodName: (i + 1) + " Period",
        duration: this.durationVal
      }
      this.periodArray.push(temp)
    }
    for (let i = 0; i < this.weekArray.length; i++) {
      this.weekArray[i].perioad = [];
      for (let n = 0; n < e; n++) {
        let tempNew = {
          duration: this.durationVal,
        }
        this.weekArray[i].perioad.push(tempNew)
      }
    }
  }

  durationcode: any
  durationVal: any;
  onChangeDuration(e) {
    if (!this.decryptedObject) {
      this.durationVal = e.applicationCodeDesc
      this.durationcode = e.applicationCode
    }
  }

  /**
   * creating time table
   * @param value 
   */
  onSubmitTimeTable(value) {
    value['organizationId'] = this.newArray.organizationId;
    value['groupId'] = this.newArray.groupId;
    value['institutionId'] = this.newArray.institutionId;
    value['duration'] = this.durationcode;
    value['userId'] = this.newArray.loginId;
    value['formCode'] = "PG0001";
    if (this.toDate) {
      value['toDate'] = this.toDate
    }
    let temp: any = [];
    for (let i = 0; i < this.weekArray.length; i++) {

      for (let j = 0; j < this.weekArray[i].perioad.length; j++) {
        this.weekArray[i].perioad[j].day = this.weekArray[i].id
        this.weekArray[i].perioad[j].period = this.weekArray[i].perioad[j].periods;
        if (this.weekArray[i].perioad[j].breakName) {
          this.weekArray[i].perioad[j].period = "B"
          this.weekArray[i].perioad[j].subjectCode = this.weekArray[i].perioad[j].breakCode
        }
        temp.push(this.weekArray[i].perioad[j])
      }
    }
    value['children'] = temp.map(({ duration, periods, ...rest }) => rest);

    if (!this.tableid) {
      this.http.post(global.timeTable.createTimeTable, JSON.stringify(value), { headers: global.HeaderValue1 }).subscribe(
        (data) => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.router.navigate(["/master/time-table-list"]);
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        })
    }
    else {
      value['id'] = this.tableid
      value['timetableCode'] = this.timetablecode
      this.http.post(global.timeTable.updateTimeTableDetails, JSON.stringify(value), { headers: global.HeaderValue1 }).subscribe(
        async (data) => {
          if (data['error'] == false) {
            await Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.router.navigate(["/master/time-table-list"]);
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        })
    }
  }


  /**
   * creating extra periods
   */

  children: any = []
  periodday: any;
  onSubmitAddPeriod(value) {
    if (!this.periodday || !this.periodtoDate || !this.periodDuration || !this.extrasubjectCode || !this.period || !this.fromTime || !this.tutorCode) {
      Swal.fire({
        text: "Please Enter All Mandatory Fields",
        icon: 'warning'
      })
    }
    else {
      this.children.push({
        day: this.periodday,
        subjectCode: this.extrasubjectCode,
        period: this.period,
        fromTime: this.fromTime,
        toTime: this.toTime,
        tutorCode: this.tutorCode,
        isExtraPeriod: 1
      })
      value['organizationId'] = this.newArray.organizationId;
      value['groupId'] = this.newArray.groupId;
      value['institutionId'] = this.newArray.institutionId;
      value['duration'] = this.duration;
      value['timetableCode'] = this.timetablecode;
      value['userId'] = "test";
      value['formCode'] = "PG0001";
      value['id'] = this.tableid
      value['isExtraPeriod'] = 1
      value['children'] = this.children;
      this.http.post(global.timeTable.updateTimeTableDetails, JSON.stringify(value), { headers: global.HeaderValue1 }).subscribe(
        async (data) => {
          if (data['error'] == false) {
            await Swal.fire({
              text: data['message'],
              icon: 'success'
            });
            this.children = []
            this.periodtoDate = "";
            this.periodDuration = "";
            // this.fromTime = this.fromTime;
            this.toTime = "";
            this.periodday = [];
            this.tutorCode = [];
            this.extrasubjectCode = [];
            this.closeButtonperiod.nativeElement.click();
            this.getTimeTableDetails(this.timetablecode)
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            });
          }
        })
    }
  }

  onChangeStartTime(event: any) {
    const duration = event.value;
    const startTime = new Date(this.fromTime); // Assuming this.fromTime is a string representing time

    const durationInMinutes = parseInt(this.periodDuration.split('')[0]);

    const startTimeDate = new Date();
    startTimeDate.setHours(startTime.getHours());
    startTimeDate.setMinutes(startTime.getMinutes());

    const endTimeDate = new Date(startTimeDate.getTime() + durationInMinutes * 60 * 1000);
    this.toTime = endTimeDate;

    this.changeDetectorRef.detectChanges();
  }
  /**
   * getting end time of period for extra period based on duration and end time
   */

  toEndTime: any
  updateEndTime() {
    if (this.fromTime < this.extraPeriodFromTime) {
      this.fromTime = ""
      this.toastr.error(`Start time can't be less than ${this.extraPeriodFromTime} `)
    }
    else {
      if (this.fromTime && this.periodDuration) {
        // Convert start time to 24-hour format
        const startTime = new Date(`2000-01-01 ${this.fromTime}`);
        const hours = startTime.getHours();
        const minutes = startTime.getMinutes();

        // Calculate end time
        const endTime = new Date(startTime.getTime() + this.periodDuration * 60000); // Convert duration to milliseconds

        // Format end time in 24-hour format
        const endHours = endTime.getHours();
        const endMinutes = endTime.getMinutes();

        this.toTime = `${endHours}:${endMinutes.toLocaleString('en-US', { minimumIntegerDigits: 2 })}`;

      }
    }
  }

  /**
   * calculating period end time based on start time
   */

  calculatedTime: string = '';
  startTime: string = '';
  calculateNextHour() {
    for (let i = 0; i < this.weekArray.length; i++) {
      for (let j = 0; j < this.weekArray[i].perioad.length; j++) {
        if (j == 0) {
          this.weekArray[i].perioad[j].fromTime = this.startTime;
        }
        if (j > 0) {
          // this.weekArray[i].period[j].breakName = this.breakNames
          const start = new Date('2023-01-01T' + this.weekArray[i].perioad[j - 1].fromTime);
          // Calculate one hour later
          const nextHour = new Date(start.getTime() + Number(this.weekArray[i].perioad[j - 1].duration) * 60 * 1000);

          // Format the result as a string (HH:mm)
          const hours = nextHour.getHours().toString().padStart(2, '0');
          const minutes = nextHour.getMinutes().toString().padStart(2, '0');
          this.weekArray[i].perioad[j].fromTime = `${hours}:${minutes}`;
          this.weekArray[i].perioad[j - 1].toTime = `${hours}:${minutes}`;
          if (j === this.weekArray[i].perioad.length - 1) {
            const start = new Date('2023-01-01T' + this.weekArray[i].perioad[j].fromTime);
            // Calculate one hour later
            const nextHour = new Date(start.getTime() + Number(this.weekArray[i].perioad[j].duration) * 60 * 1000);

            // Format the result as a string (HH:mm)
            const hours = nextHour.getHours().toString().padStart(2, '0');
            const minutes = nextHour.getMinutes().toString().padStart(2, '0');
            this.weekArray[i].perioad[j].toTime = `${hours}:${minutes}`;

          }
        } else {
          // const start = new Date('2023-01-01T' + this.weekArray[i].perioad[j].startTime);
          // // Calculate one hour later
          // const nextHour = new Date(start.getTime() + Number(this.weekArray[i].perioad[j].duration) * 60 * 1000);

          // // Format the result as a string (HH:mm)
          // const hours = nextHour.getHours().toString().padStart(2, '0');
          // const minutes = nextHour.getMinutes().toString().padStart(2, '0');
          // this.weekArray[i].perioad[j].startTime = `${hours}:${minutes}`;
        }
      }
    }
  }


  cancelAddPeriod() {
    this.closeButtonperiod.nativeElement.click();
    this.periodfromDate = "";
    this.periodtoDate = "";
    this.periodDuration = "";
    // this.fromTime = this.fromTime;
    this.fromTime = "";
    this.toTime = "";
    this.periodday = [];
    this.extrasubjectCode = [];
    this.tutorCode = [];
    this.subjectCode = [];
    this.extrasubjectCode = null;
  }

  getNumberArray(n: number): number[] {
    return Array.from({ length: n }, (_, index) => index);
  }

  /**
   * to get time table
   */
  modifiedWeekArray: any = [];
  checkConditionBreaks: boolean = false;
  onClickProceed() {
    if (!this.academicYear || this.academicYear == "" || this.academicYear == undefined || this.academicYear == null
      && !this.departmentCode || this.departmentCode == "" || this.departmentCode == undefined || this.departmentCode == null
      && !this.graduationType || this.graduationType == "" || this.graduationType == undefined || this.graduationType == null
      && !this.courseCode || this.courseCode == "" || this.courseCode == undefined || this.courseCode == null
      && !this.streamCode || this.streamCode == "" || this.streamCode == undefined || this.streamCode == null
      && !this.year || this.year == "" || this.year == undefined || this.year == null
      && !this.semester || this.semester == "" || this.semester == undefined || this.semester == null
      && !this.section || this.section == "" || this.section == undefined || this.section == null
      && !this.fromDate || this.fromDate == "" || this.fromDate == undefined || this.fromDate == null
      && !this.duration || this.duration == "" || this.duration == undefined || this.duration == null
      && !this.numberofPeriods || this.numberofPeriods == undefined || this.numberofPeriods == null
      && !this.numberofBreaks || this.numberofBreaks == "" || this.numberofBreaks == undefined || this.numberofBreaks == null
      && !this.startTime || this.startTime == "" || this.startTime == undefined || this.startTime == null) {
      Swal.fire({
        text: "Please Enter All Mandatory Fields",
        icon: "warning"
      })
      this.checkConditionBreaks = false
      return
    }
    if (Number(this.periodBreakArray.length) == Number(this.numberofBreaks)) {
      for (let i = 0; i < this.periodBreakArray.length; i++) {
        if (!this.periodBreakArray &&
          !this.periodBreakArray[i].breakName || this.periodBreakArray[i].breakName == "" || this.periodBreakArray[i].breakName == null || this.periodBreakArray[i].breakName == undefined
          && !this.periodBreakArray[i].duration || this.periodBreakArray[i].duration == "" || this.periodBreakArray[i].duration == null || this.periodBreakArray[i].duration == undefined
          && !this.periodBreakArray[i].periodName || this.periodBreakArray[i].periodName == "" || this.periodBreakArray[i].periodName == null || this.periodBreakArray[i].periodName == undefined) {
          Swal.fire({
            text: "Please Add Valid Breaks",
            icon: "warning"
          })
          this.hideTable = false;
          return
        }
        else {
          this.checkConditionBreaks = true;
        }
      }
    }
    if (this.checkConditionBreaks) {
      this.disableButton = true;
      this.hideTable = true
      for (let i = 0; i < this.weekArray.length; i++) {
        const currentWeek = this.weekArray[i];
        const modifiedPeriods = [];

        for (let j = 0; j < currentWeek.perioad.length; j++) {
          const currentPeriod = currentWeek.perioad[j];
          currentPeriod.periods = j + 1;

          modifiedPeriods.push(currentPeriod);

          for (let k = 0; k < this.periodBreakArray.length; k++) {
            if (currentPeriod.periods === this.periodBreakArray[k].periodName) {
              modifiedPeriods.push({ ...this.periodBreakArray[k] });
            }
          }
        }

        // Create a new week object with the modified periods
        const modifiedWeek = { ...currentWeek, perioad: modifiedPeriods };

        // Add the modified week to the new array
        this.modifiedWeekArray.push(modifiedWeek);
      }
      this.weekArray = this.modifiedWeekArray;
      this.calculateNextHour();
      this.disableButton = true;
      this.disableControls();
    }
  }

  onChangeCars(e, day) {
  }

  onClickOfEdit(i, data) {
  }

  resetmodel() {
    this.periodfromDate = ""
    this.periodtoDate = ""
    this.periodDuration = ""
    this.fromTime = ""
    this.toTime = ""
    this.periodday = ""
    this.tutorCode = ""
    this.subjectCode = ""
  }
}
