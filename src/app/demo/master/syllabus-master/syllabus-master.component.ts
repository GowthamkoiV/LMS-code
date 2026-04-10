import { Component, ElementRef, ViewChild, Renderer2 } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
// import { EncryptionService } from "../../../encryption.service";
import Swal from 'sweetalert2';
import { HttpClient } from '@angular/common/http';
import * as globals from '../../../global'
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import * as XLSX from 'xlsx';
import { error } from 'jquery';


@Component({
  selector: 'app-syllabus-master',
  templateUrl: './syllabus-master.component.html',
  styleUrls: ['./syllabus-master.component.scss']
})
export class SyllabusMasterComponent {

  departmentCode: any
  graduationType: any
  graduation: any
  year: any
  academicYear: any
  semester: any
  subjectCode: any
  section: any
  courseCode: any
  chapter: any
  subject: any
  encryptionKey: any
  streamCode: any
  uploadbutton: boolean
  @ViewChild('closefileupload') closefileupload: ElementRef;
  syllabusMaster: FormGroup;
  syllabusForm: UntypedFormGroup
  syllabusObject: any = {};
  syllabusArray: any = [];
  topicDetailsObject: any = {};
  topicDetailsArray: any = [];
  hideCreateFolder: boolean = false
  hideupload: boolean = true
  newArray: any = []
  isReadOnly: boolean = false;
  fileName: any = [];
  items: any = [{}];
  itemsAsObjects: any;
  chapterThumbnail: any
  folderCodeValue: string  // to store folder name
  @ViewChild('closebuttonMCQmodel') closebuttonMCQmodel;
  @ViewChild('closebuttonchapter') closebuttonchapter;
  @ViewChild('uploadButton') uploadButton: ElementRef;
  folderId: any;
  constructor(private toastr: ToastrService, private fb: FormBuilder, private http: HttpClient, private activatedRouter: ActivatedRoute, private router: Router, private spinner: NgxSpinnerService, private renderer: Renderer2) {
    this.syllabusForm = fb.group({
      departmentCode: [0, Validators.required],
      academicYear: [0, Validators.required],
      graduationType: [0, Validators.required],
      courseCode: [0, Validators.required],
      year: [0, Validators.required],
      semester: [0, Validators.required],
      section: [0, Validators.required],
      chapter: [0, Validators.required],
      subjectCode: [0, Validators.required],
      streamCode: [0, Validators.required],
      encryptionKey: [0, Validators.required],
    })
    this.newArray = globals.fetchDataFromLocalStore()
    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.getSubjectdetails(this.id);
      }
    })
  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
    this.academicyear();
    this.getContentType();
    this.onChangeSection()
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
    console.log(tempAcademic)
    this.http
      .post(
        globals.SyllabusMaster.courseDetails,
        JSON.stringify(tempAcademic),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.acdemicYearArray = data['result'];
          this.academicYear = this.acdemicYearArray[0].academicYear
          if (!this.id) {
            this.onChangeAcademicYear(this.acdemicYearArray);
            this.onChangeGraduation(this.graduationDetailArray);
            this.onChangeDepartmentType(this.departmentArray);
            this.onChangeCourse(this.courseDetailsArray);
            this.onChangeStream(this.streamDetailsArray);
            this.onChangeClass(this.yearDetailsArray);
            this.onChangeSemester(this.sectionDetailsArray);
          }
          // this.onChangeSection(this.sectionDetailsArray);
        }
      })
  }

  /**
* getting department list from master screen
*/

  graduationDetailArray: any = []
  onChangeAcademicYear(e) {

    // this.subjectDetailsArray = [];
    let tempAcademic = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.academicYear
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempAcademic), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.graduationDetailArray = data['result'];
          this.graduationType = this.graduationDetailArray[0].graduationType
          this.onChangeGraduation(this.graduationDetailArray)
        }
      })
  }

  /**
 * getting education list based on department
 */

  departmentArray = [];
  onChangeGraduation(e) {

    let tempDepartment = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "academicYear": this.academicYear,
      "graduationType": this.graduationType,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempDepartment), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.departmentArray = data['result'].filter(y => y.departmentStatus == "DPST0001");
          this.departmentCode = this.departmentArray[0].departmentCode
          this.onChangeDepartmentType(this.departmentArray)
        }
      })
  }

  /**
 * getting course list based on education
 */

  courseDetailsArray = [];
  onChangeDepartmentType(e) {
    // this.courseCode = null;
    // this.streamCode = null;
    // this.year = null;
    // this.semester = null;
    // this.section = null;
    // this.subjectCode = null;
    // this.courseDetailsArray = [];
    // this.streamDetailsArray = [];
    // this.yearDetailsArray = [];
    // this.semesterDetailsArray = [];
    // this.sectionDetailsArray = [];
    // this.subjectDetailsArray = [];

    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      'codeId': "CR",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.courseDetailsArray = data['result'];
          this.onChangeCourse(this.courseDetailsArray)
        }
      })
  }

  /**
 * getting class list based on course
 */

  streamDetailsArray: any = [];
  onChangeCourse(e) {

    let tempstream = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "academicYear": this.academicYear,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempstream), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.streamDetailsArray = data['result'];
          this.streamCode = this.streamDetailsArray[0].streamCode
          this.onChangeStream(this.streamDetailsArray)
        }
      })
  }

  yearDetailsArray: any = [];
  onChangeStream(e) {

    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      'codeId': "CLS",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        console.log(data)
        if (data['error'] == false) {
          this.yearDetailsArray = data['result'];
          this.onChangeClass(this.yearDetailsArray)
        }
      })
  }

  /**
 * getting semester list based on class
 */

  semesterDetailsArray: any = [];
  onChangeClass(e) {


    let tempSemester = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "streamCode": this.streamCode,
      "year": this.year,
      "academicYear": this.academicYear,
    }
    console.log(tempSemester)
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempSemester), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.semesterDetailsArray = data['result'];
          this.semester = this.semesterDetailsArray[0].semester;
          this.onChangeSemester(this.semesterDetailsArray)
        }
      })
  }

  /**
 * getting section list based on semester
 */

  sectionDetailsArray: any = [];
  onChangeSemester(e) {

    let tempsection = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "graduationType": this.graduationType,
      "courseCode": this.courseCode,
      "year": this.year,
      "streamCode": this.streamCode,
      "semester": this.semester,
      "academicYear": this.academicYear,
    }
    this.http.post(globals.SyllabusMaster.courseDetails, JSON.stringify(tempsection), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.sectionDetailsArray = data['result'];
          this.section = this.sectionDetailsArray[0].section
          // this.onChangeSection(this.sectionDetailsArray)
        }
      })
  }

  /**
   * getting subject list based on section
   */
  subjectDetailsArray: any = []
  onChangeSection() {

    let tempEducation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      'codeId': "SUB",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempEducation), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        console.log(data)
        if (data['error'] == false) {
          this.subjectDetailsArray = data['result']
        }
      })
  }

  disableCreateButton: boolean = false
  syllabusIdDetail: any = []
  syllabusFolderId: any
  createCode(value) {
    this.disableCreateButton = true;
    this.section = "SC0001";
    this.semester = "SM0001";
    console.log(value)
    if (!this.courseCode || !this.year || !this.subjectCode || !this.chapter || !this.chapterThumbnailData || !this.encryptionKey) {
      this.disableCreateButton = false
      Swal.fire({
        text: "Please enter all mandatory fields to create folder",
        icon: "warning"
      })
    } else {
      value['organizationId'] = this.newArray.organizationId
      value['groupId'] = this.newArray.groupId
      value['institutionId'] = this.newArray.institutionId
      value['chapterThumbnail'] = this.chapterThumbnailData
      value['userId'] = "LMS0001"
      value['formCode'] = "PG0001"
      value['section'] = this.section ? this.section : ""
      value['semester'] = this.semester ? this.semester : ""
      console.log(value)
      this.http.post(globals.SyllabusMaster.createFolder, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          console.log(data)
          if (data['error'] == false) {
            this.syllabusIdDetail = data['result']
            this.syllabusFolderId = this.syllabusIdDetail['syllabusId']
            this.subject = this.syllabusIdDetail['subjectValue']
            this.hideCreateFolder = true
            this.disableCreateButton = true
            this.hideupload = false
            Swal.fire({
              text: "Folder Created Successfully, \n Upload Your Files",
              icon: "success"
            })
          } else {
            Swal.fire({
              text: "Folder Creation Failed",
              icon: "warning"
            })
            this.disableCreateButton = false
            this.hideCreateFolder = false
            this.hideupload = true
          }
        }
      )
    }
  }

  uploadedfile: any
  uploadedfileData: any
  // onFileinput(file) {

  //   this.uploadedfile = file
  //   this.topicDetailsObject.documentName = file.target.files[0].name;
  //   this.topicDetailsObject.filePath = file.target.value;
  //   this.topicDetailsObject.fileType = file.target.files[0].type;
  //   this.topicDetailsObject.file = file.target.files[0];
  //   this.uploadedfileData = file.target.files[0];
  // }

  base64String: any
  onFileinput(file) {

    if (this.topicDetailsObject.contentType) {
      this.uploadedfile = file
      console.log("selected file type")
      console.log(file)
      this.topicDetailsObject.documentName = file.target.files[0].name;
      this.topicDetailsObject.filePath = file.target.value;
      this.topicDetailsObject.fileType = file.target.files[0].type;
      this.topicDetailsObject.file = file.target.files[0];
      this.uploadedfileData = file.target.files[0];
      // const fileType = file.target.files[0].type
      // // video, dissection video
      // if (this.topicDetailsObject.contentType === 'CNTT0001' ||
      //   this.topicDetailsObject.contentType === 'CNTT0007') {
      //   if (!fileType.startsWith('video')) {
      //     file = null
      //     this.topicDetailsObject.filePath = []
      //     Swal.fire({
      //       text: "Only Video files are allowed",
      //       icon: "info"
      //     })
      //     return
      //   } else {
      //     this.uploadedfile = file
      //     this.topicDetailsObject.documentName = file.target.files[0].name;
      //     this.topicDetailsObject.filePath = file.target.value;
      //     this.topicDetailsObject.fileType = file.target.files[0].type;
      //     this.topicDetailsObject.file = file.target.files[0];
      //     this.uploadedfileData = file.target.files[0];
      //   }
      // }
      // // ppt
      // else if (this.topicDetailsObject.contentType == 'CNTT0003') {
      //   if (fileType !== 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
      //     this.topicDetailsObject.filePath = []
      //     Swal.fire({
      //       text: "Only PPt files are allowed",
      //       icon: "info"
      //     })
      //     this.topicDetailsObject.filePath = null

      //     return
      //   } else {
      //     this.uploadedfile = file
      //     this.topicDetailsObject.documentName = file.target.files[0].name;
      //     this.topicDetailsObject.filePath = file.target.value;
      //     this.topicDetailsObject.fileType = file.target.files[0].type;
      //     this.topicDetailsObject.file = file.target.files[0];
      //     this.uploadedfileData = file.target.files[0];
      //   }
      // }
      // // Notes
      // else if (this.topicDetailsObject.contentType == 'CNTT0004') {
      //   if (fileType !== ('application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 'application/pdf')) {
      //     this.topicDetailsObject.filePath = []
      //     Swal.fire({
      //       text: "Only Word and PDF files are allowed",
      //       icon: "info"
      //     })
      //     this.topicDetailsObject.filePath = null
      //     return
      //   } else {
      //     this.uploadedfile = file
      //     this.topicDetailsObject.documentName = file.target.files[0].name;
      //     this.topicDetailsObject.filePath = file.target.value;
      //     this.topicDetailsObject.fileType = file.target.files[0].type;
      //     this.topicDetailsObject.file = file.target.files[0];
      //     this.uploadedfileData = file.target.files[0];
      //   }
      // }
      // // MCQ
      // else if (this.topicDetailsObject.contentType == 'CNTT0006') {
      //   if (fileType !== ('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
      //     this.topicDetailsObject.filePath = []
      //     Swal.fire({
      //       text: "Only Excel files are allowed",
      //       icon: "info"
      //     })
      //     this.topicDetailsObject.filePath = null
      //     return
      //   } else {
      //     this.uploadedfile = file
      //     this.topicDetailsObject.documentName = file.target.files[0].name;
      //     this.topicDetailsObject.filePath = file.target.value;
      //     this.topicDetailsObject.fileType = file.target.files[0].type;
      //     this.topicDetailsObject.file = file.target.files[0];
      //     this.uploadedfileData = file.target.files[0];
      //   }
      // }
    } else {
      Swal.fire({
        text: "Please Select FIle Type",
        icon: "warning"
      })
      this.topicDetailsObject.filePath = []
      return
    }
  }

  chapterObj: any = {}
  chapterChildArray: any[] = []
  addchapterItem() {
    this.showfileField = 0
    if (this.chapterObj.subTopicName && this.chapterObj.oldSubTopicid && this.chapterObj.startTime && this.chapterObj.thumbNailImage) {
      this.chapterChildArray.push(this.chapterObj);
      this.chapterObj = {};
      this.chapterObj = {
        subTopicName: "",
        oldSubTopicid: "",
        startTime: "",
        endTime: "",
        thumbNailImage: ""
      };
    }
    else {
      Swal.fire({
        text: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }
  }

  isActive: number;
  isDeleted: number
  removechapterItem(i, list) {
    if (list.isActive == 0) {
      this.isActive = 1
      this.isDeleted = 0
    } else {
      this.isActive = 0
      this.isDeleted = 1
    }
    if (this.chapterChildArray[0].id) {
      let deleteChildTopic = {
        organizationId: this.newArray.organizationId,
        groupId: this.newArray.groupId,
        institutionId: this.newArray.institutionId,
        isActive: this.isActive,
        isDeleted: this.isDeleted,
        syllabusId: this.syllabusId,
        topicId: list.topicId,
        topicCode: list.topicCode,
        subTopicId: list.subTopicId,
      }
      this.http.post(globals.SyllabusMaster.removeSubTopics, JSON.stringify(deleteChildTopic), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: 'success'
            })
            this.chapterChildArray.splice(i, 1);
            this.getSubTopicDetails(list);
          } else {
            Swal.fire({
              text: data['message'],
              icon: 'error'
            })
          }
        }
      )
    } else {
      this.chapterChildArray.splice(i, 1);
    }
  }

  editChapterItem(i, item) {

  }

  subTopicDetails: any
  getSubTopicDetails(data) {
    this.spinner.show()
    this.subTopicDetails = data
    let subtopicObj = {
      organizationId: this.newArray.organizationId,
      groupId: this.newArray.groupId,
      institutionId: this.newArray.institutionId,
      syllabusId: this.syllabusId,
      topicId: data.topicId,
      topicCode: data.topicCode,
    }
    this.http.post(globals.SyllabusMaster.fetchSubtopicDetails, JSON.stringify(subtopicObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.chapterChildArray = data['result']
          this.spinner.hide()
        } else {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
          this.spinner.hide()
        }
      }
    )
  }

  //subtopic thumbnail Upload
  onFileChangeSubTopic(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.chapterObj.thumbNailImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  //subtopic thumbnail Upload
  thumImage: any;
  onFileChangeChildSubTopic(event, j) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.thumImage = e.target.result
        this.chapterChildArray[j].thumbNailImage = this.thumImage
      };
      reader.readAsDataURL(file);
    }
  }

  showfileField: number = 0
  onFileChangeChapter(event: any) {
    this.showfileField = 1;
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const range = XLSX.utils.decode_range(worksheet['!ref']);
      const rows = [];
      for (let R = range.s.r + 1; R <= range.e.r; ++R) {
        const rowData = [];
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = { c: C, r: R };
          const cellRef = XLSX.utils.encode_cell(cellAddress);
          const cell = worksheet[cellRef];
          rowData.push(cell ? cell.w : '');
        }
        rows.push(rowData);
      }
      // Append new data to the existing chapterChildArray
      const newChapters = rows.map(row => ({
        subTopicName: row[0],
        oldSubTopicid: row[1],
        startTime: row[2],
        endTime: row[3],
        chapterThumbnail: row[4]
      }));
      this.chapterChildArray = [...this.chapterChildArray, ...newChapters];
    };
    reader.readAsArrayBuffer(file);
  }


  showQuestionfileField: number = 0
  onFileChangeQuestion(event: any) {
    this.showQuestionfileField = 1
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      // Assuming your data is in a specific range, like A2:F10
      const range = XLSX.utils.decode_range(worksheet['!ref']);
      const rows = [];
      for (let R = range.s.r + 1; R <= range.e.r; ++R) {
        const rowData = [];
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cellAddress = { c: C, r: R };
          const cellRef = XLSX.utils.encode_cell(cellAddress);
          const cell = worksheet[cellRef];
          rowData.push(cell ? cell.w : '');
        }
        rows.push(rowData);
      }
      // Assuming each row corresponds to a chapterChildArray item
      this.mcqArray = rows.map(row => ({
        question: row[0],
        questionImage: row[1],
        options: row[2],
        answerName: row[3],
        remarks: row[4],
        remarksImage: row[5]
      }));
    };
    reader.readAsArrayBuffer(file);
  }

  convertToSeconds(timeString: string): number {
    let seconds = 0;
    if (timeString.includes(':')) {
      const parts = timeString.split(':');
      if (parts.length === 2) {
        seconds += parseInt(parts[0]) * 60;
        seconds += parseInt(parts[1]);
      }
    } else if (timeString.includes('m')) {
      const minutes = parseInt(timeString.replace('m', ''));
      seconds += minutes * 60;
    } else {
      seconds = parseInt(timeString);
    }
    return seconds;
  }

  validateTimeFormat(timeStr) {
    const pattern = /^\d{1,2}(:\d{2}m)?$/;
    return pattern.test(timeStr);
  }
  updateFromTime(event) {
    if (!this.validateTimeFormat(event.target.value)) {
      this.chapterObj.startTime = this.convertToSeconds(this.chapterObj.startTime).toString();
    } else {
      Swal.fire({
        text: "Time Formate should be 25m or 25:35m",
        icon: "warning"
      })
      this.chapterObj.endTime = null
    }
  }

  updateToTime(event) {
    if (!this.validateTimeFormat(event.target.value)) {
      this.chapterObj.endTime = this.convertToSeconds(this.chapterObj.endTime).toString();
    } else {
      Swal.fire({
        text: "Time Formate should be 25m or 25:35m",
        icon: "warning"
      })
      this.chapterObj.endTime = null
    }
  }

  StartTimeFormateErrorValidation: any = ""
  EndTimeFormateErrorValidation: any = ""
  validateInputStartTimeFormate(val) {
    if (!globals.timeValidator(val)) {
      this.StartTimeFormateErrorValidation = "Time formate should be HH:MM:SS";
      this.chapterObj.endTime = null;
      this.chapterObj.startTime = null
    } else {
      this.StartTimeFormateErrorValidation = "";
    }
  }

  validateInputEndTimeFormate(val) {
    if (!globals.timeValidator(val)) {
      this.EndTimeFormateErrorValidation = "Time formate should be HH:MM:SS";
      this.chapterObj.endTime = null;
    } else {
      this.EndTimeFormateErrorValidation = "";
    }
  }

  convertToTime(timeString: string): Date {
    const [hours, minutes, seconds] = timeString.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes, seconds, 0);
    return date;
  }

  validateTotime(e) {
    if (this.chapterObj.endTime && this.chapterObj.startTime) {
      const startTime = this.convertToTime(this.chapterObj.startTime);
      const endTime = this.convertToTime(e);

      if (startTime > endTime) {
        this.chapterObj.endTime = null;
        Swal.fire({
          text: "Start time should be less than end time",
          icon: "warning"
        });
      }
    }

  }

  showFile: any = 0
  showuploadfile() {
    this.showFile = 1
  }

  clearchapter() {
    this.showFile = 0
    this.showfileField = 0
    this.chapterChildArray = []
    this.chapterObj = []
  }

  SubmitSubTopic() {
    if (this.chapterChildArray.length < 1) {
      Swal.fire({
        text: "Please add Subtopics",
        icon: "warning"
      })
      return;
    } else if (this.chapterChildArray.some(x => x.thumbNailImage == null || x.thumbNailImage == undefined)) {
      Swal.fire({
        text: "Seems you have missed uploading Thumbnail Image(s), Please Upload.",
        icon: "warning"
      })
      return;
    }
    else {
      this.showFile = 0
      this.showfileField = 0
      let SubjectTopicObj = {
        organizationId: this.newArray.organizationId,
        groupId: this.newArray.groupId,
        institutionId: this.newArray.institutionId,
        userId: this.newArray.userId,
        formCode: 'Topic',
        topicId: this.subTopicDetails.topicId,
        topicCode: this.subTopicDetails.topicCode,
        documentId: this.syllabusId,
        subtopicDetails: this.chapterChildArray.map(x => ({
          subTopicName: x.subTopicName,
          oldSubTopicid: x.oldSubTopicid,
          thumbNailImage: x.thumbNailImage,
          startTime: x.startTime,
          endTime: x.endTime,
          id: x.id,
          subTopicId: x.subTopicId,
        }))
      }

      this.http.post(globals.SyllabusMaster.createSubTopics, JSON.stringify(SubjectTopicObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              text: data['message'],
              icon: "success"
            })
            this.getSubjectdetails(this.id)
            this.getSubTopicDetails(this.subTopicDetails)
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

  ImageView: any;
  ViewUpload(value) {

    if (this.fileDetails.files) {
      value = this.fileDetails.files;
    }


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

  downloadchapterExcel(): void {

    this.http.post(globals.SyllabusMaster.downloadchapterExcel, { headers: globals.HeaderValue1 }).subscribe(
      data => {
        const headerRow = data['result'];

        const ExcelworksheetData = [headerRow]; // Combine header and detail rows
        const Excelworksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(ExcelworksheetData, { skipHeader: true });

        const Excelworkbook: XLSX.WorkBook = { Sheets: { 'samplechapterMaster': Excelworksheet }, SheetNames: ['samplechapterMaster'] };
        const ExcelBuffer: any = XLSX.write(Excelworkbook, { bookType: 'xlsx', type: 'array' });

        this.saveAsExcelFile(ExcelBuffer, 'samplechapterMaster');
      })
  }

  getAcceptTypes(): string {
    const contentTypeMap: { [key: string]: string } = {
      'CNTT0001': 'video/mp4, .mov, .avi, .wmv, .flv, .mkv, .webm, .mpeg, .mpg', // Video
      'CNTT0002': '.JPG, .PNG, .SVG/, .jpeg, .gif, .webp, .tiff, .tif, .bmp, .heif, .heic, .raw, .cr2, .nef, .arw', // Clinical Images
      'CNTT0003': '.pdf, .ps, .xfdf, .fdf', // PDF
      'CNTT0004': '.pdf, .ps, .xfdf, .fdf', // Video Notes
      'CNTT0006': '.xls, .xlsx, .ods, .xml, .txt, .xltm, .xltx, .xlsb, .csv', // MCQ
      'CNTT0007': 'video/mp4, .mov, .avi, .wmv, .flv, .mkv, .webm, .mpeg, .mpg', // Dissection Video
      // 'CNTT0008': '.xls, .xlsx, .ods, .xml, .txt, .xltm, .xltx, .xlsb, .csv', // Questions 
      'CNTT0009': '.pdf, .ps, .xfdf, .fdf', // PDF
    };

    return contentTypeMap[this.topicDetailsObject.contentType] || ''; // Default to empty string
  }

  fileDetails: any = {}
  onFileinputThumnail(imageFile) {
    if (imageFile.target.files && imageFile.target.files[0]) {
      const newFileData = imageFile.target.files;
      if (newFileData[0].size > 200000000000) {
        Swal.fire({
          text: 'Image Size should not exceed 20Mb',
          icon: 'error'
        });
      } else {
        // Clear previous file details
        this.fileDetails = {};

        for (let i = 0; i < newFileData.length; i++) {
          let TemFiles: any = [];
          this.fileDetails = {
            name: '',
            size: '',
            type: '',
            files: ''
          };
          var reader = new FileReader();
          reader.onload = (imageFile: any) => {
            TemFiles.push(imageFile.target.result);
          }
          reader.readAsDataURL(newFileData[i]);
          this.fileDetails['name'] = newFileData[i].name;
          this.fileDetails['size'] = newFileData[i].size;
          this.fileDetails['type'] = newFileData[i].type;
          this.fileDetails['files'] = TemFiles;
        }
      }
    }
  }

  contentType: any;
  contentTypeName: any;
  onChangeContentType(e) {
    this.contentType = e.applicationCode
    this.contentTypeName = e.applicationCodeDesc
  }

  topicDetailsArrayNew: any;
  onClickAddOfContent() {
    this.topicDetailsArrayNew = [];
    if (this.topicDetailsObject.topicName && this.topicDetailsObject.filePath) {
      const fileExtension = this.topicDetailsObject.file.type.split('/')[1];
      const newItem = {

        topicName: this.topicDetailsObject.topicName,
        documentName: this.topicDetailsObject.file.name,
        fileType: fileExtension,
        filePath: this.topicDetailsObject.filePath,
        file: this.topicDetailsObject.file,
        contentType: this.topicDetailsObject.contentType ? this.topicDetailsObject.contentType : "",
        contentTypeName: this.contentTypeName,
        thumbNailImage: this.fileDetails.files ? this.fileDetails.files[0] : ""
      };
      this.topicDetailsArray.push(newItem);
      this.topicDetailsArrayNew.push(newItem);
      this.onChangeFile()
      this.topicDetailsObject = {}
      this.uploadedfile = []
    } else {
      Swal.fire({
        title: "Please Enter All Mandatory fields",
        icon: "info"
      })
    }
  }
  @ViewChild('fileInput', { static: false }) fileInput: ElementRef;

  fileobj: any = {}
  updatedTopicArray: any = []
  onChangeFile() {
    if (this.topicDetailsArray.length <= 0) {
      Swal.fire({
        text: "Please Upload File",
        icon: 'warning'
      })
    }
    else {
      this.fileobj['departmentCode'] = this.departmentCode;
      this.fileobj['institutionId'] = this.newArray.institutionId;
      this.fileobj['organizationId'] = this.newArray.organizationId;
      this.fileobj['groupId'] = this.newArray.groupId;
      this.fileobj['academicYear'] = this.academicYear;
      this.fileobj['graduationType'] = this.graduationType;
      this.fileobj['courseCode'] = this.courseCode;
      this.fileobj['year'] = this.year;
      this.fileobj['semester'] = this.semester;
      this.fileobj['section'] = this.section;
      this.fileobj['subjectCode'] = this.subjectCode;
      this.fileobj['chapter'] = this.chapter;
      this.fileobj['encryptionKey'] = this.encryptionKey;
      this.fileobj['contentType'] = this.topicDetailsObject.contentType ? this.topicDetailsObject.contentType : "";
      if (this.topicDetailsArrayNew && this.topicDetailsArrayNew.length > 0) {
        this.topicDetailsArrayNew.forEach(item => {
          this.spinner.show();

          if (item.file) {
            const selectedFile = item.file;

            // Create a new FormData object
            const formData: FormData = new FormData();
            formData.append("fileObj", JSON.stringify(this.fileobj));
            formData.append("file", selectedFile);
            console.log(this.fileobj);
            console.log(selectedFile);

            // Create a new XMLHttpRequest object
            const xhr = new XMLHttpRequest();
            this.toastr.info('File uploading in progress please wait for success pop-up', 'info', {
              progressBar: true, // Show a progress bar
            });
            // Set up the XMLHttpRequest to track the progress and handle events
            xhr.upload.addEventListener('progress', (event) => {
              if (event.lengthComputable) {
                const percent = (event.loaded / event.total) * 100;
                // You can update a progress bar or perform other UI updates here
              }
            });

            xhr.onreadystatechange = () => {
              if (xhr.readyState === XMLHttpRequest.HEADERS_RECEIVED) {
                // The request is in the process of being sent
                this.spinner.show()
              } else if (xhr.readyState === XMLHttpRequest.DONE) {
                // The request is complete
              }
              if (xhr.readyState === XMLHttpRequest.DONE) {

                if (xhr.status === 200) {
                  // File upload successful
                  const responseData = JSON.parse(xhr.responseText);
                  this.folderCodeValue = responseData.folderCode;
                  console.log(this.folderCodeValue)
                  this.toastr.success('File Uploaded Successfully');
                  this.topicDetailsArrayNew = []
                  this.spinner.hide();

                } else {
                  // File upload failed
                  this.spinner.hide();
                  this.toastr.error('File Upload Failed, Please Retry Again.');
                }
              }
            };

            // Open the connection and send the FormData with the file
            xhr.open('POST', globals.SyllabusMaster.contentEncryptData_new, true);
            xhr.send(formData);
          }
        });
      }
    }
  }

  onclickUpload() {
    this.closefileupload.nativeElement.click();
  }

  showQstuploadfile: any = 0;
  showQuestionuploadfile() {
    this.showQstuploadfile = 1;
  }
  //fileUpload
  chapterThumbnailData: string
  onFileChange(event) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.chapterThumbnailData = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onFileChangeQuestionimg(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.topicDetailsObject.questionImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onFileChangeAnswerImg(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.topicDetailsObject.remarksImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }


  viewthumbNail(imageValue: string) {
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
        <object data="${imageValue}" width="100%" height="501" style="height: 100vh;"></object>
        </body>
          </html>`);
    popupWin.document.close();

  }

  id: any
  syllabusObj: any = {}
  chapThumbnail: any
  disableSubmitButton: any = false
  submitSyllabus(value) {
    if (!this.courseCode || !this.year || !this.subjectCode || !this.chapter || !this.encryptionKey || (!this.chapterThumbnailData && !this.chapterThumbnail)) {
      Swal.fire({
        text: "Please Fill All Mandatory Fields",
        icon: 'warning'
      })
      return
    }
    // else if (this.topicDetailsArray.length == 0 || this.topicDetailsArray.length == undefined) {
    //   Swal.fire({
    //     title: "Please Upload Document",
    //     icon: 'warning'
    //   })
    // }
    else {
      console.log(this.syllabusFolderId);
      this.disableSubmitButton = true
      if (!this.id) {
        if (!this.syllabusFolderId) {
          Swal.fire({
            text: "Please create folder before submitting",
            icon: "warning"
          })
          return
        }
        value['syllabusId'] = this.syllabusFolderId
      } else {
        value['id'] = this?.syllabusDetails['id']
        value['syllabusId'] = this.syllabusId
      }
      value['foldercodevalue'] = this.folderCodeValue
      value['organizationId'] = this.newArray.organizationId
      value['groupId'] = this.newArray.groupId
      value['institutionId'] = this.newArray.institutionId
      value['chapterThumbnail'] = this.chapterThumbnailData
      value['userId'] = "LMS0001"
      value['formCode'] = "PG0001"
      value['mcqData'] = this.mcqArray.map(x => {
        return {
          answer: x.answer,
          options: x.options,
          questions: x.question,
          questionImage: x.questionImage,
          remarks: x.remarks,
          remarksImage: x.remarksImage,
          contentType: x.contentType
        }
      })
      // value['mcqData'] = this.mcqArray
      if (this.id) {
        value['documentDetails'] = this.topicDetailsArray.map(x => {
          return {
            topicName: x.topicName ? x.topicName : "",
            fileType: x.fileType ? x.fileType : "",
            filePath: x.filePath ? x.filePath : "",
            documentName: x.documentName ? x.documentName : "",
            id: x.id,
            contentType: x.contentType ? x.contentType : "",
            thumbNailImage: x.thumbNailImage ? x.thumbNailImage : ""
          }
        })
      } else if (!this.id) {
        value['documentDetails'] = this.topicDetailsArray.map(x => {
          return {
            topicName: x.topicName ? x.topicName : "",
            fileType: x.fileType ? x.fileType : "",
            filePath: x.filePath ? x.filePath : "",
            documentName: x.documentName ? x.documentName : "",
            contentType: x.contentType ? x.contentType : "",
            thumbNailImage: x.thumbNailImage ? x.thumbNailImage : ""
          }
        })
      }
      console.log(value);
      this.http.post(globals.SyllabusMaster.createSyllabus_new, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['error'] == false) {
            Swal.fire({
              title: data['message'],
              icon: 'success'
            })
            this.router.navigate(['/master/syllabus-list'])
          } else {
            this.disableSubmitButton = false
            Swal.fire({
              title: data['message'],
              icon: 'error'
            })
          }
        }
      )
    }
  }

  syllabusId: any
  topicId: any
  topicCode: any
  sylId: any
  syllabusDetails: any = {}
  details: any = {}
  documentDetails: any = {};
  filteredTopicDetailsArray: any = []
  getSubjectdetails(id) {
    this.spinner.show()
    this.details['organizationId'] = this.newArray.organizationId
    this.details['groupId'] = this.newArray.groupId
    this.details['institutionId'] = this.newArray.institutionId
    this.details['id'] = id
    this.http.post(globals.SyllabusMaster.getSyllabusDetails, JSON.stringify(this.details), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        console.log(data);
        if (data['error'] == false) {
          this.isReadOnly = true;
          this.hideCreateFolder = true
          this.hideupload = false
          this.syllabusDetails = data['result']
          this.academicYear = this?.syllabusDetails['academicYear']
          this.onChangeAcademicYear(this.academicYear);
          this.graduationType = this?.syllabusDetails['graduationType']
          // this.graduation = this?.syllabusDetails['graduation']
          this.onChangeGraduation(this.graduationType);
          this.departmentCode = this?.syllabusDetails['departmentCode']
          // this.onChangeDepartmentType(this.departmentCode);
          this.courseCode = this?.syllabusDetails['courseCode']
          this.onChangeCourse(this.courseCode);
          this.streamCode = this?.syllabusDetails['streamCode']
          this.onChangeStream(this.streamCode);
          this.year = this?.syllabusDetails['year']
          this.onChangeClass(this.year);
          this.semester = this?.syllabusDetails['semester']
          this.onChangeSemester(this.semester);
          this.section = this?.syllabusDetails['section']
          this.onChangeSection();
          this.subjectCode = this?.syllabusDetails['subjectCode']
          this.chapter = this?.syllabusDetails['chapter']
          this.syllabusId = this?.syllabusDetails['syllabusId']
          this.topicId = this?.syllabusDetails['topicId']
          this.topicCode = this?.syllabusDetails['topicCode']
          this.chapterThumbnail = this?.syllabusDetails['chapterThumbnail']
          this.encryptionKey = this?.syllabusDetails['encryptionKey']
          this.folderId = this?.syllabusDetails['folderId']
          this.id = this?.syllabusDetails['syllabusId']
          this.topicDetailsArray = this?.syllabusDetails['details'];

          // Filter topicDetailsArray to remove elements with empty MCQsDetailsArray
          // this.topicDetailsArray = this?.syllabusDetails['details'].filter(topicDetail => {
          //   if (topicDetail.contentType === 'CNTT0006' && topicDetail.mcqdata.length > 0) {
          //     return true;
          //   }
          //   if (topicDetail.contentType === 'CNTT0008' && topicDetail.questionDetails.length > 0) {
          //     return true;
          //   }
          //   if ((topicDetail.contentType !== 'CNTT0008' || topicDetail.contentType !== 'CNTT0006') && (!topicDetail.questionDetails && !topicDetail.mcqdata)) {
          //     return true;
          //   }
          //   return false;
          // });
          // console.log("topicDetailsArray", this.topicDetailsArray);

          // for (let i = 0; i < this.topicDetailsArray.length; i++) {
          //   const element = this.topicDetailsArray[i];
          //   if(element.mcqdata){
          //     let mcq = element.mcqdata
          //     for (let i = 0; i < mcq.length; i++) {
          //       const mcqElement = mcq[i];

          //       if (mcqElement.topicCode == element.topicCode) {
          //         this.MCQsDetailsArray = mcq
          //         console.log("mcq,",mcq);
          //       }
          //     }
          //   }
          // }
          // console.log("MCQsDetailsArray", this.MCQsDetailsArray);
          // console.log("topicDetailsArray", this.topicDetailsArray);

          // this.MCQsDetailsArray.forEach(obj => {
          //   // Check if options is a string
          //   if (typeof obj.options === 'string') {
          //     // Split the string into an array using comma as delimiter
          //     let optionsArray = obj.options.split(',');

          //     // Map each value to an object with id and name properties
          //     obj.options = optionsArray.map((value, index) => ({
          //       id: `option ${index + 1}`,
          //       name: value.trim() // Trim extra spaces
          //     }));
          //   }
          // })
          // this.filteredTopicDetailsArray = this.topicDetailsArray.filter(item => {
          //   return !(item.contentType === "CNTT0006" && item.mcqdata.length === 0);
          // });
          // console.log('filteredTopicDetailsArray',this.filteredTopicDetailsArray);

          for (let i = 0; i < this.syllabusDetails['details'].length; i++) {
            if (Array.isArray(this.contentTypeArray)) {
              this.contentTypeArray.forEach(x => {
                if (x.applicationCode === this.syllabusDetails['details'][i].contentType) {
                  this.syllabusDetails['details'][i].contentTypeName = x.applicationCodeDesc;
                } x
              });
            }
          }

          this.arrayDetails = this?.syllabusDetails['details']
          this.subject = this?.syllabusDetails['subjectName']
          this.getContentPath()
          this.spinner.hide()
        }
        else {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          });
          this.spinner.hide()
        }
      },
    );
  }

  itemsData: any
  deleteVideosMCQs(data) {
    this.itemsData = data
    if (data.contentType == 'CNTT0006' || data.contentType == 'CNTT0008') {
      this.deleteAllMCQs(this.itemsData)
    } else {
      this.removeitems(this.itemsData)
    }
  }

  arrayDetails: any = []
  docName: any
  uploadedFilePathdoc: any
  removeitems(data) {
    this.docName = data.documentName.split('.')[0];
    for (let i = 0; i < this.fileNameInData.length; i++) {
      const fileName = this.fileNameInData[i].substring(this.fileNameInData[i].lastIndexOf('\\') + 1).replace(/\.[^/.]+$/, '');
      console.log(this.docName, "doc")
      console.log(fileName, "filw")
      if (this.docName === fileName) {
        // Matching condition, you can use fileNameInData here
        this.uploadedFilePathdoc = this.fileNameInData[i]
      }
    }
    let deleteUpload = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'id': data.id,
      'syllabusId': this.syllabusId,
      'topicId': data.topicId,
      'topicCode': data.topicCode,
      'uploadedFilePath': this.uploadedFilePathdoc,
    }
    console.log(deleteUpload)
    this.http.post(globals.SyllabusMaster.inactivateUploadedFile, JSON.stringify(deleteUpload), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          this.getSubjectdetails(this.id)
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  deleteAllMCQs(data) {
    this.spinner.show()
    let deleteAllMCQ = {
      'organizationId': this.newArray.organizationId,
      'institutionId': this.newArray.institutionId,
      'groupId': this.newArray.groupId,
      'syllabusId': this.syllabusId,
      'topicCode': data.topicCode,
      'isActive': 0,
      'isDeleted': 1,
    }

    this.http.post(globals.SyllabusMaster.InActiveAllMCQs, JSON.stringify(deleteAllMCQ), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          this.spinner.hide()
          this.getSubjectdetails(this.id)
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
        this.spinner.hide()
      }
    )
  }

  deleteSingleMCQs(data, i) {
    let mainMcqData = data
    let deleteParMCQ = {
      'organizationId': this.newArray.organizationId,
      'institutionId': this.newArray.institutionId,
      'groupId': this.newArray.groupId,
      'questionId': data.questionId,
      'syllabusId': this.syllabusId,
      'topicCode': data.topicCode,
      'isActive': 0,
      'isDeleted': 1,
    }

    this.http.post(globals.SyllabusMaster.inActiveParMCQ, JSON.stringify(deleteParMCQ), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          // .then(() => {
          // // After closing the popup, trigger the upload button click
          //   // this.renderer.selectRootElement(this.uploadButton.nativeElement).click();
          // });
          this.MCQsDetailsArray.splice(i, 1);
          this.getSubjectdetails(this.id)
          // this.getMcqQstDetails(this.mcqQstData)
          if (this.MCQsDetailsArray.length == 0) {
            this.deleteAllMCQs(mainMcqData)
            this.closebuttonMCQmodel.nativeElement.click();
          }
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  MCQsDetailsArray: any = []
  mcqQstData: any
  getMcqQstDetails(data) {
    this.mcqQstData = data
    this.MCQsDetailsArray = []
    this.topicDetailsArray.forEach(topicDetail => {

      if (topicDetail.topicCode === this.mcqQstData.topicCode) {
        if (topicDetail.contentType === 'CNTT0006' && topicDetail.mcqdata) {
          this.MCQsDetailsArray.push(...topicDetail.mcqdata);
        } else if (topicDetail.contentType === 'CNTT0008' && topicDetail.questionDetails) {
          this.MCQsDetailsArray.push(...topicDetail.questionDetails);
        }
      }
    });

    this.MCQsDetailsArray.forEach(obj => {
      // Check if options is a string
      if (typeof obj.options === 'string') {
        // Split the string into an array using comma as delimiter
        let optionsArray = obj.options.split(',');

        // Map each value to an object with id and name properties
        obj.options = optionsArray.map((value, index) => ({
          id: `option ${index + 1}`,
          name: value.trim() // Trim extra spaces
        }));
      }
    })
  }

  onclick() {
    this.topicDetailsArray = []
    this.topicDetailsObject = []
    this.syllabusForm.reset()
    this.hideCreateFolder = false
    this.hideupload = true
  }

  resetUpload() {
    if (this.id) {
      this.topicDetailsArray = this.syllabusDetails['details']
      this.topicDetailsObject.topicName = null
      this.topicDetailsObject.filePath = null
    } else {
      this.topicDetailsArray = []
      this.topicDetailsObject = []
    }
    this.closefileupload.nativeElement.click();
  }

  fileNameInData: any = []
  uploadedFilePath: any
  getContentPath() {
    let temp = {
      "encryptionKey": this.encryptionKey,
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "departmentCode": this.departmentCode,
      "courseCode": this.courseCode,
      "year": this.year,
      "semester": this.semester,
      "section": this.section,
      "subjectCode": this.subjectCode,
      "chapter": this.chapter
    }
    let tempNew = {
      fileObj: temp
    }
    console.log(temp)
    this.http.post(globals.SyllabusMaster.getContent, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        console.log(data)
        if (data['result']) {
          this.fileNameInData = data['result']
        }
      }
    );
  }

  contentTypeArray: any;
  contentTypeArrayList: any = []
  getContentType() {
    let temp = [];
    let contentTemp = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "CNTT",
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(contentTemp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        console.log(data)
        if (data['error'] == false) { }
        this.contentTypeArrayList = data['result']
        // Filter contentTypeArray based on the presence of syllabusId
        if (this.id) {
          this.contentTypeArray = this.contentTypeArrayList
        } else (
          this.contentTypeArray = this.contentTypeArrayList.filter(item => item.applicationCode !== 'CNTT0006' && item.applicationCode !== 'CNTT0008')
        )
      }
    )
  }


  mcqArray: any = [];;
  onClickAddMCQ() {
    // if(){
    //   if(this.topicDetailsObject.question && ){

    //   }
    // }
    for (let i = 0; i < this.itemsAsObjects.length; i++) {
      this.itemsAsObjects[i].id = "option " + (i + 1);
    }
    this.itemsAsObjects.forEach(x => {
      if (x.name == this.topicDetailsObject.answer) {
        this.topicDetailsObject.answer = x.id
        this.topicDetailsObject.answerName = x.name
      }
    })
    this.topicDetailsObject.options = this.itemsAsObjects
    this.topicDetailsObject.contentType = this.contentType
    this.mcqArray.push(this.topicDetailsObject)
    this.topicDetailsArray.push(this.topicDetailsObject)
    this.topicDetailsObject = {};
    this.itemsAsObjects = []
  }

  downloadExcel() {
    this.http.post(globals.SyllabusMaster.downloadMCqExcel, { headers: globals.HeaderValue1 }).subscribe(
      data => {
        // for (let i = 0; i < data['result'].result.length; i++) {
        //   let temp={
        //     'MCQ-syllabusId':'',
        //     'MCQ-questionId':'',
        //     'MCQ-questions':'',
        //     'MCQ-options':'',
        //     'MCQ-answer':'',
        //     'MCQ-remarks':'',
        //   }
        // }
        const headerRow = data['result'];
        // const detailRow = data['result'].dummyRow;

        const worksheetData = [headerRow]; // Combine header and detail rows
        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(worksheetData, { skipHeader: true });

        const workbook: XLSX.WorkBook = { Sheets: { 'sampleMCQ': worksheet }, SheetNames: ['sampleMCQ'] };
        const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

        this.saveAsExcelFile(excelBuffer, 'sampleMCQ');
      })
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a: HTMLAnchorElement = document.createElement('a');
    const url: string = window.URL.createObjectURL(data);
    a.href = url;
    a.download = `${fileName}.xlsx`;
    a.click();

    window.URL.revokeObjectURL(url);
    a.remove();
  }

  validUpload() {
    if (!this.topicDetailsObject.contentType) {
      Swal.fire({
        text: "Please Enter Content Type",
        icon: 'warning'
      })
    } else if (!this.topicDetailsObject.topicName) {
      Swal.fire({
        text: "Please Enter Topic Name",
        icon: 'warning'
      })
    } else {

    }
  }

  file: any; documentType: any; DocFileArray: any = [];
  onFileChangeMCQ(event) {
    if (event.target.files && event.target.files[0]) {
      var fileData = event.target.files;
      for (let i = 0; i < fileData.length; i++) {
        let TemFiles: any = [];
        let fileDetails = {};
        var reader = new FileReader();

        reader.onload = (event: any) => {
          TemFiles.push(event.target.result);
        }
        reader.readAsDataURL(event.target.files[i]);
        fileDetails['name'] = fileData[i].name;
        this.file = fileData[i].name;
        fileDetails['size'] = fileData[i].size;
        fileDetails['type'] = fileData[i].type;
        this.documentType = fileData[i].type;
        fileDetails['files'] = TemFiles;
        this.DocFileArray.push(fileDetails);
      }
    }
  }

  @ViewChild('closebuttonUpload') closebuttonUpload;

  uploadSubmit() {
    let value: any = {};
    this.file
    value['file'] = this.DocFileArray;
    value['formCode'] = "PG0008";
    //value['docId'] = this.newArray.userId;
    value['organizationId'] = this.newArray.organizationId;
    value['institutionId'] = this.newArray.institutionId;
    value['groupId'] = this.newArray.groupId;
    value['userId'] = this.newArray.loginId;
    value['contentType'] = this.topicDetailsObject.contentType;
    value['topicName'] = this.topicDetailsObject.topicName;

    // value['url'] = globals.OriginGlobal;
    value['syllabusId'] = this.syllabusFolderId ? this.syllabusFolderId : this.syllabusId;
    this.http.post(globals.SyllabusMaster.uploadMCQFile, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
          this.DocFileArray = [];
          this.closebuttonUpload.nativeElement.click();
          this.file = ""
          this.getSubjectdetails(this.id)

        }
        else {
          this.file = "";
          this.DocFileArray = [];
          this.closebuttonUpload.nativeElement.click();
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });

        }
      }
    )
  }

  clear() {

  }
}
