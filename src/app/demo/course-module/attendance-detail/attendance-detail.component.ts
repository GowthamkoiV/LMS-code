// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-attendance-detail',
//   templateUrl: './attendance-detail.component.html',
//   styleUrls: ['./attendance-detail.component.scss']
// })
// export class AttendanceDetailComponent {

// }
import { Component, ElementRef, ViewChild, TemplateRef, ChangeDetectionStrategy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, UntypedFormGroup } from '@angular/forms';
import { VideoProcessingService } from '../../../video-processing-service';
import { MarkerService } from '../../../marker.service';
import * as global from '../../../global'
import * as globals from '../../../global';
import Swal from 'sweetalert2';
import { ToastrService } from "ngx-toastr";
import { Router } from '@angular/router';
import {
  startOfDay,
  endOfDay,
  subDays,
  addDays,
  endOfMonth,
  isSameDay,
  isSameMonth,
  addHours,
  startOfMonth,
  eachDayOfInterval,
  startOfYear,
  endOfYear
} from 'date-fns';
import { Subject } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {
  CalendarEvent,
  CalendarEventAction,
  CalendarEventTimesChangedEvent,
  CalendarView,
} from 'angular-calendar';
import { EventColor } from 'calendar-utils';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';

const colors: Record<string, EventColor> = {
  red: {
    primary: '#ad2121',
    secondary: '#FAE3E3',
  },
  blue: {
    primary: '#1e90ff',
    secondary: '#D1E8FF',
  },
  yellow: {
    primary: '#e3bc08',
    secondary: '#FDF1BA',
  },
};

/**
 * Attendance details for Student
 * 
 * author = Girishkumar
 * 
 * 
 */
@Component({
  selector: 'app-attendance-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      h3 {
        margin: 0 0 10px;
      }

      pre {
        background-color: #f5f5f5;
        padding: 15px;
      }
    `,
  ],
  templateUrl: './attendance-detail.component.html',
  styleUrls: ['./attendance-detail.component.scss']

})
export class AttendanceDetailComponent {
  // events: CalendarEvent[] = [];
  @ViewChild('closeButton') closeButton;
  @ViewChild('videoElement') videoElement: ElementRef;
  @ViewChild('modalContent', { static: true }) modalContent: TemplateRef<any>;
  attendanceSynctForm: UntypedFormGroup;
  view: CalendarView = CalendarView.Month;

  CalendarView = CalendarView;

  viewDate: Date = new Date();

  modalData: {
    action: string;
    event: CalendarEvent;
  };


  // actions: CalendarEventAction[] = [
  //   {
  //     label: '<i class="fas fa-fw fa-pencil-alt"></i>',
  //     a11yLabel: 'Edit',
  //     onClick: ({ event }: { event: CalendarEvent }): void => {
  //       this.handleEvent('Edited', event);
  //     },
  //   },
  //   {
  //     label: '<i class="fas fa-fw fa-trash-alt"></i>',
  //     a11yLabel: 'Delete',
  //     onClick: ({ event }: { event: CalendarEvent }): void => {
  //       this.events = this.events.filter((iEvent) => iEvent !== event);
  //       this.handleEvent('Deleted', event);
  //     },
  //   },
  // ];


  refresh = new Subject<void>();





  events: CalendarEvent[] = [];
  activeDayIsOpen: boolean = false;
  courceDetailForm: FormGroup;
  academicYear: any;
  course: any;
  class: any;
  semester: any;
  section: string;
  subject: any;
  selectedCar: any;
  chapter: any;
  departmentCode: any;
  courseCode: any;
  year: any;
  studentStatus; any;
  studentInTime: any;
  studentSubject: any;
  studentubjectTiming: any;
  usnNumber: any;
  public thumbnailData: string;
  fromDateSync: any;
  toDateSync: any;
  SubmitAttendanceSync: boolean;
  isReadonly: boolean = true;
  refreshButton: boolean = false;
  getAttendanceButton: boolean = false;
  maxDate: string;

  constructor(private fb: FormBuilder, private http: HttpClient, private videoService: VideoProcessingService, private markerService: MarkerService, private el: ElementRef, private modal: NgbModal, private sanitizer: DomSanitizer, private toastr: ToastrService, private router: Router,) {
    this.maxDate = new Date().toISOString().split('T')[0];
    // this.generateEventsForYears(50);

    this.courceDetailForm = fb.group({
      academicYear: [0, Validators.required],
      course: [0, Validators.required],
      class: [0, Validators.required],
      semester: [0, Validators.required],
      section: [0, Validators.required],
      subject: [0, Validators.required],
      chapter: [0, Validators.required],
      departmentCode: ["", Validators.required],
      courseCode: ["", Validators.required],
      year: ["", Validators.required],
      usnNumber: ["", Validators.required],
      fromDate: ["", Validators.required],
      toDate: ["", Validators.required],
    });
    this.attendanceSynctForm = fb.group(
      {
        fromDateSync: ["", Validators.required],
        toDateSync: ["", Validators.required],
      });
  }
  


  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {

    if (isSameMonth(date, this.viewDate)) {
      if (
        (isSameDay(this.viewDate, date) && this.activeDayIsOpen === true) ||
        events.length === 0
      ) {
        this.activeDayIsOpen = false;
      } else {
        this.activeDayIsOpen = true;
      }
      this.viewDate = date;
    }
  }

  eventTimesChanged({
    event,
    newStart,
    newEnd,
  }: CalendarEventTimesChangedEvent): void {
    this.events = this.events.map((iEvent) => {
      if (iEvent === event) {
        return {
          ...event,
          start: newStart,
          end: newEnd,
        };
      }
      return iEvent;
    });
    this.handleEvent('Dropped or resized', event);
  }

  handleEvent(action: string, event: CalendarEvent): void {
    this.modalData = { event, action };
    this.modal.open(this.modalContent, { size: 'lg' });
  }

  addEvent(): void {
    this.events = [
      ...this.events,
      {
        title: 'New event',
        start: startOfDay(new Date()),
        end: endOfDay(new Date()),
        // color: colors.red,
        draggable: true,
        resizable: {
          beforeStart: true,
          afterEnd: true,
        },
      },
    ];
  }

  deleteEvent(eventToDelete: CalendarEvent) {
    this.events = this.events.filter((event) => event !== eventToDelete);
  }

  setView(view: CalendarView) {
    this.view = view;
  }

  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }
  newArray: any = []
  ngOnInit(): void {
    this.getCompleteStudentDetails();
    this.newArray = globals.fetchDataFromLocalStore();
  }

  onSubmitCourse(value) {

  }


  completeStudentDetail: any = []; displayName: any;
  getCompleteStudentDetails() {

    this.newArray = globals.fetchDataFromLocalStore();
    let studentDetailObj = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "userType": "R0001",
      "institutionId": this.newArray.institutionId,
      "isDropdown": 1
    }
    this.http
      .post(
        global.EmployeeMaster.employeeList,
        JSON.stringify(studentDetailObj),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.completeStudentDetail = data['result']
          this.displayName = data['result']['displayName']
        }
      })
  }


  studentDetailArray: any = []; studentDetial: any = []; eventee: any = []; disableAttandanceForStudent: boolean = false;
  studentName: any;
  getStudentDetailsForCalendarView() {
    this.disableAttandanceForStudent = true;
    if (this.fromDateSync == "" || this.fromDateSync == null || this.fromDateSync == undefined) {
      this.disableAttandanceForStudent = false;
      this.toastr.error("Please Select the From Date");
      $('html,body').animate({
        scrollTop: $(".fromDateSync").offset().top - 70
      },
        'slow');
      this.fromDateSync.selectRootElement(".fromDateSync").focus();
      return;
    }
    if (this.toDateSync == "" || this.toDateSync == null || this.toDateSync == undefined) {
      this.disableAttandanceForStudent = false;
      this.toastr.error("Please Select the To Date");
      $('html,body').animate({
        scrollTop: $(".toDateSync").offset().top - 70
      },
        'slow');
      this.toDateSync.selectRootElement(".toDateSync").focus();
      return;
    }
    if (this.usnNumber == "" || this.usnNumber == null || this.usnNumber == undefined) {
      this.disableAttandanceForStudent = false
      this.toastr.error("Please Select Student Registration Id");
      $('html,body').animate({
        scrollTop: $(".usnNumber").offset().top - 70
      },
        'slow');
      this.usnNumber.selectRootElement(".usnNumber").focus();
      return;
    }
    this.getAttendanceButton = true;
    this.newArray = globals.fetchDataFromLocalStore();
    let studentDetails = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "userId": this.newArray.userTypeId,
      "stdRegnId": this.usnNumber,
      "FromDate": this.fromDateSync,
      "ToDate": this.toDateSync
    }
    this.http
      .post(global.attendanceDetail.studentAttendanceDetail,
        JSON.stringify(studentDetails),
        { headers: global.HeaderValue1 }
      )

      .subscribe((data) => {
        if (data['error'] == false) {
          this.studentDetailArray = data['result'];
          this.studentDetial = data['result'][0].viewWiseDate;
          function checkEmptyArrays(obj) {
            for (const key in obj) {
              if (obj.hasOwnProperty(key) && obj[key].length > 0) {
                return false; // If any array is not empty, return false
              }
            }
            return true; // All arrays are empty
          }
      
          // Check if all arrays are empty
          if (checkEmptyArrays(this.studentDetial)) {
            Swal.fire({
              text:"No Punch Found",
              icon:'warning'
            })
          } else {
            console.log("Arrays contain some data.");
          }
          this.disableAttandanceForStudent = true;
          this.studentName = data['result'][0].Name;
          this.isReadonly = true;

          const eventColors: EventColor[] = [
            { primary: 'red', secondary: 'pink' },
            { primary: 'blue', secondary: 'lightblue' },
            { primary: 'green', secondary: 'lightgreen' },
            { primary: 'yellow', secondary: 'lightyellow' },
            { primary: 'purple', secondary: 'violet' }
          ];

          let colorIndex = 0;

          this.studentDetailArray.forEach(student => {
            Object.keys(student.viewWiseDate).forEach(date => {
              const dailyEvents = student.viewWiseDate[date];
              dailyEvents.forEach(event => {
                const eventTitle = `
                <span style="color:${eventColors[(colorIndex % eventColors.length)].primary}">Student Status:</span>
                <span style="color:${eventColors[(colorIndex + 1) % eventColors.length].secondary}">${event.status}</span>
                <span style="color:${eventColors[(colorIndex + 2) % eventColors.length].primary}"> | Student Subject:</span>
                <span style="color:${eventColors[(colorIndex + 3) % eventColors.length].secondary}">${event.subject}</span>
                <span style="color:${eventColors[(colorIndex + 4) % eventColors.length].primary}"> | Subject Timing:</span>
                <span style="color:${eventColors[(colorIndex + 5) % eventColors.length].secondary}">${event.subjectTiming}</span>
                <span style="color:${eventColors[(colorIndex + 6) % eventColors.length].primary}"> | Student In-Time:</span>
                <span style="color:${eventColors[(colorIndex + 7) % eventColors.length].secondary}">${event.inTime}</span>
              `;

                const eventObject: CalendarEvent = {
                  start: new Date(`${date}T${event.subjectTiming}`),
                  title: 'Student Status:' + event.status + ' ||   Student Subject: ' + event.subject + ' || Subject Timing: ' + event.subjectTiming + ' || Student In-Time: ' + (event.inTime ? event.inTime : "Absent"),
                  allDay: true,
                  resizable: {
                    beforeStart: true,
                    afterEnd: true,
                  },
                  draggable: true,
                  cssClass: 'calendar-event',
                  meta: {
                    colorPrimary: eventColors[colorIndex % eventColors.length].primary,
                    colorSecondary: eventColors[colorIndex % eventColors.length].secondary,
                  }
                };

                this.events.push(eventObject);
                colorIndex += 8; // Increment the colorIndex by 8 for each event part
              });
            });
          });
        } if (data['error'] == true) {
          this.disableAttandanceForStudent = false
          Swal.fire({
            title: 'No Data Found',
            icon: 'warning',
            // text: "Ok",
            showCancelButton: true,
            confirmButtonText: "Yes",
            // cancelButtonText: "Cancel",
            allowOutsideClick: false,
          }).then((result) => {
            if (result.isConfirmed) {
              // this.dayClicked({ date, events }: { date: Date; events: CalendarEvent[] })
              // User pressed 'Yes'
              this.disableAttandanceForStudent = false;
            }
          })
        }
      });
  }

  fromDateSyncModel:any;toDateSyncModel:any;
  onSubmitSyncAttendance(value) {
    // this.SubmitAttendanceSync = true;
    if (this.fromDateSyncModel == "" || this.fromDateSyncModel == null || this.fromDateSyncModel == undefined) {
      this.toastr.error("Please Select the From Date");
      $('html,body').animate({
        scrollTop: $(".fromDateSyncModel").offset().top - 70
      },
        'slow');
      this.fromDateSyncModel.selectRootElement(".fromDateSyncModel").focus();
      return;
    }
    if (this.toDateSyncModel == "" || this.toDateSyncModel == null || this.toDateSyncModel == undefined) {
      this.toastr.error("Please Select the To Date");
      $('html,body').animate({
        scrollTop: $(".toDateSyncModel").offset().top - 70
      },
        'slow');
      this.toDateSyncModel.selectRootElement(".toDateSyncModel").focus();
      return;
    }
    value['fromDate'] = this.fromDateSyncModel
    value['toDate'] = this.toDateSyncModel
    this.http
      .post(
        global.attendanceDetail.syncAttendanceDetail,
        JSON.stringify(value),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          })
          this.closeButton.nativeElement.click();
          // this.SubmitAttendanceSync = true;
          this.isReadonly = false;
          // this.fromDateSync = "";
          // this.toDateSync = "";
        }
        else {
          this.isReadonly = true;
          // this.SubmitAttendanceSync = false;
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
        }
      })
  }
  refreshButtonState() {
    this.refreshButton = !this.refreshButton; // Toggle the state to trigger the refresh
  }
  getOtherAttendance() {
    // this.getStudentDetailsForCalendarView();
    // window.location.reload();
    // this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(["course/attendance-detail"]);
    // });
  }
  ClearAll() {
    this.closeButton.nativeElement.click();
    this.fromDateSync = "";
    this.toDateSync = "";
  }
  fromDateValidation() {
    if (this.fromDateSync > this.maxDate) {
      Swal.fire({
        text: "Can Not select future Dates",
        icon: "error"
      })
      this.fromDateSync = ""
    }
  }
  toDateValidation() {
    if (this.toDateSync > this.maxDate) {
      Swal.fire({
        text: "Can Not select future Dates",
        icon: "error"
      })
      this.toDateSync = ""
    }
  }

}



