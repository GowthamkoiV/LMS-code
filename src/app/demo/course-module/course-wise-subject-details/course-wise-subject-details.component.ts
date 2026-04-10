import { Component, Renderer2, ElementRef, ViewChild } from '@angular/core';
import * as globals from '../../../global';
import { Router } from '@angular/router'
import { HttpClient } from "@angular/common/http"
import { FormBuilder } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import Swal from 'sweetalert2';
import * as XLSX from 'xlsx';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import { MarkerService } from '../../../marker.service';
import * as markerjs2 from 'markerjs2';
import html2canvas from 'html2canvas';
import { PdfService } from '../../../pdf.service';
import {
  CanvasWhiteboardComponent,
  CanvasWhiteboardService,
  CanvasWhiteboardUpdate,
  CanvasWhiteboardOptions,
  CanvasWhiteboardShapeService,
  CircleShape,
  SmileyShape,
  StarShape,
  LineShape,
  RectangleShape
} from "ng2-canvas-whiteboard";

@Component({
  selector: 'app-course-wise-subject-details',
  templateUrl: './course-wise-subject-details.component.html',
  styleUrls: ['./course-wise-subject-details.component.scss']
})
export class CourseWiseSubjectDetailsComponent {
  /**
   * Subject Details
   *
   * Author = Pooja
   *
   * 11-04-2024
   */

  chapterName: any
  whiteBoard: any
  browseDTfiles: any
  viewHome: any = 1
  viewRepo: any
  viewQuestions: any
  fileInput: any;
  newArray: any = [];
  year: any;
  referenceHead: any
  selectedTabBackground: any = "Url('assets/images/Group 1000002614.png')"
  hideImage: boolean = false
  @ViewChild('fileInput') fileInputRef: ElementRef;
  @ViewChild('closebuttonImgmodel') closebuttonImgmodel;
  canvasWhiteboardComponent: CanvasWhiteboardComponent;

  canvasOptions: CanvasWhiteboardOptions = {
    drawButtonEnabled: true,
    drawButtonClass: "fas fa-pencil-alt",
    // drawButtonText: "Draw",
    clearButtonEnabled: true,
    clearButtonClass: "fas fa-eraser",
    // clearButtonText: "Clear",
    undoButtonEnabled: true,
    undoButtonClass: "fas fa-undo",
    // undoButtonText: "Undo",
    redoButtonEnabled: true,
    redoButtonClass: "fas fa-redo",
    // redoButtonText: "Redo",
    colorPickerEnabled: true,
    fillColorPickerText: "Fill",
    strokeColorPickerText: "Stroke",
    saveDataButtonEnabled: true,
    // saveDataButtonText: "Save",
    saveDataButtonClass: "fas fa-save"
  };
  screenshotUrl: string | undefined;


  constructor(private fb: FormBuilder,
    private http: HttpClient,
    private renderer: Renderer2,
    private Router: Router,
    private toastr: ToastrService,
    private EncrDecr: EncrDecrService,
    private spinner: NgxSpinnerService,
    private pdfService: PdfService,
    private markerService: MarkerService,
    private canvasWhiteboardService: CanvasWhiteboardService,
    private canvasWhiteboardShapeService: CanvasWhiteboardShapeService) {
  }


  chapterData: any
  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
    this.chapterData = JSON.parse(localStorage.getItem("chapterData"))
    // this.getSubjectDetails();
    this.getYear()
    // this.getchapterDetails()
  }
  OpenBrowseFiles() {
    this.selectedTabBackground = "url('assets/images/Group 1000002614.png')";
    this.browseDTfiles = 1
    this.whiteBoard = 0
    this.viewHome = 0
    this.viewRepo = 0
    this.viewQuestions = 0
    this.browseDTfiles = true;
    setTimeout(() => {
      const fileInput = document.getElementById('fileInput');
      // Trigger click event on the file input
      fileInput.click();
    }, 0);
  }

  OpenWhiteboard() {
    this.browseDTfiles = 0
    this.whiteBoard = 1
    this.viewHome = 0
    this.viewRepo = 0
    this.viewQuestions = 0
    this.selectedTabBackground = "url('assets/images/Group 1000002617.png')";
  }

  OpenHomes() {
    this.browseDTfiles = 0
    this.whiteBoard = 0
    this.viewHome = 1
    this.viewRepo = 0
    this.viewQuestions = 0
    // this.getSubjectDetails()
    this.selectedTabBackground = "url('assets/images/Group 1000002614.png')";
  }

  OpenGeneralRepo() {
    this.browseDTfiles = 0
    this.whiteBoard = 0
    this.viewHome = 0
    this.viewRepo = 1
    this.viewQuestions = 0
    this.selectedTabBackground = "url('assets/images/Group 1000002614.png')";
    this.getGeneralSubjs()
  }

  OpenQuestionPapers() {
    this.browseDTfiles = 0
    this.whiteBoard = 0
    this.viewHome = 0
    this.viewRepo = 0
    this.viewQuestions = 1
    this.selectedTabBackground = "url('assets/images/Group 1000002614.png')";
    this.getQuestionPapers()
  }

  topicId: any
  topicCode: any
  PdfArrayDetails: any = []
  subj: any
  getGeneralRepoDetails(subjectCode) {
    this.spinner.show()
    this.subj = subjectCode
    let generalRepoObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'subjectCode': subjectCode,
      'isGeneral': 1
    }
    this.http.post(globals.SyllabusMaster.getGeneralRepo, JSON.stringify(generalRepoObj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.PdfArrayDetails = data['result'];
          this.spinner.hide()
          this.getRepo()
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  getGeneralDetails(subject) {
    this.topicId = null
    this.spinner.show();
    let generalRepoObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'subjectCode': this.subj,
      'topicId': subject.id,
      'topicCode': subject.topicCode,
      'isGeneral': 1
    }
    this.http.post(globals.SyllabusMaster.getGeneralRepo, JSON.stringify(generalRepoObj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.PdfArrayDetails = data['result'];
          this.spinner.hide();
          // this.getRepo()
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  repoDetails: any
  repoValue: any
  getRepo() {
    this.spinner.show();
    let temp = []
    let generalRepoObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'subjectCode': this.subj,
      'isGeneral': 1
    }
    this.http.post(globals.SyllabusMaster.getGeneralRepo, JSON.stringify(generalRepoObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        this.spinner.hide();
        if (data.result.lenght != 0) {
          this.repoValue = data['result'];
          if (this.repoValue.length > 0) {
            this.repoValue.forEach(element => {
              temp.push({ id: element.topicId, text: element.topicName, topicCode: element.topicCode, topicName: element.topicName, documentName: element.documentName })
            });
            this.repoDetails = temp;
          }
        }
      }
    )
  }

  qstPdfArrayDetails: any = []
  subject: any
  getQstPaperDetails(subjectCode) {
    this.spinner.show()
    this.subject = subjectCode
    let qstObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'subjectCode': subjectCode,
      'isGeneral': 0
    }
    this.http.post(globals.SyllabusMaster.getGeneralRepo, JSON.stringify(qstObj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.qstPdfArrayDetails = data['result'];
          this.spinner.hide()
          this.getQst()
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  getQestionDetails(subject) {
    this.topicId = null
    this.spinner.show();
    let papersObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'subjectCode': this.subject,
      'topicId': subject.id,
      'topicCode': subject.topicCode,
      'isGeneral': 0
    }
    this.http.post(globals.SyllabusMaster.getGeneralRepo, JSON.stringify(papersObj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.qstPdfArrayDetails = data['result'];
          this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  qstDetails: any
  qstValue: any
  getQst() {
    this.spinner.show();
    let temp = []
    let generalRepoObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'subjectCode': this.subject,
      'isGeneral': 0
    }
    this.http.post(globals.SyllabusMaster.getGeneralRepo, JSON.stringify(generalRepoObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        this.spinner.hide();
        if (data.result.lenght != 0) {
          this.qstValue = data['result'];
          if (this.qstValue.length > 0) {
            this.qstValue.forEach(element => {
              temp.push({ id: element.topicId, text: element.topicName, topicCode: element.topicCode, topicName: element.topicName, documentName: element.documentName })
            });
            this.qstDetails = temp;
          }
        }
      }
    )
  }

  onClickScreenshot() {
    const documentContainer = document.getElementById('documentContainer');

    html2canvas(documentContainer).then((canvas) => {
      // Convert canvas to image data URL
      const screenshotDataURL = canvas.toDataURL('image/png');
      this.screenshotUrl = screenshotDataURL
      if (this.screenshotUrl) {
        const imageInput = document.getElementById('myImageElementId');
        // Trigger click event on the file input
        imageInput.click();
      }
      // Do something with the screenshotDataURL, like displaying it or uploading it
    }).catch((error) => {
      console.error('Error capturing screenshot:', error);
    });
  }

  AllAnnotatedImage: any = [];
  onClickImage(target) {
    if (target) {
      const markerArea = new markerjs2.MarkerArea(target);
      // add all marker types
      markerArea.availableMarkerTypes = markerArea.ALL_MARKER_TYPES;

      // enable redo, notes, zoom, and clear buttons (hidden by default)
      markerArea.uiStyleSettings.redoButtonVisible = true;
      markerArea.uiStyleSettings.notesButtonVisible = true;
      markerArea.uiStyleSettings.zoomButtonVisible = true;
      markerArea.uiStyleSettings.zoomOutButtonVisible = true;
      markerArea.uiStyleSettings.clearButtonVisible = true;
      markerArea.settings.displayMode = 'popup';
      markerArea.settings.popupMargin = 75
      markerArea.addEventListener("beforeclose", (event) => {
        if (!confirm("Do you want to discard changes?")) {
          event.preventDefault();
        }
      });
      markerArea.addEventListener("render", (event) => {
        target.src = event.dataUrl;
        let temp = {
          image: event.dataUrl
        }

        this.AllAnnotatedImage.push(temp)

        // Convert the array to a JSON string
        var saveimageDataJSON = JSON.stringify(this.AllAnnotatedImage);
        localStorage.setItem('homeAnnotatedimages', saveimageDataJSON);
      });
      markerArea.show();
    } else {
      console.error("Target element is undefined.");
    }
  }

  DocFileArray: any = []; fileDetails: any = {}; imageUrls: any; fileData: any;
  onFileChange(event) {
    const file = event.target.files[0];
    if (file) {
      const fileType = file.type;
      const reader = new FileReader();
      reader.onload = (e: any) => {
        const documentContainer = document.getElementById('documentContainer');
        if (fileType.startsWith('image')) {
          // For images, display as an image
          const img = document.createElement('img');
          img.src = e.target.result;
          img.style.width = '100%'
          img.style.height = '100%'
          documentContainer.innerHTML = '';
          documentContainer.appendChild(img);
        } else if (fileType === 'application/pdf') {
          // For PDF files, display in an iframe
          const pdfIframe = document.createElement('iframe');
          pdfIframe.src = e.target.result;
          pdfIframe.width = '100%';
          pdfIframe.height = '700px'; // Adjust height as needed
          documentContainer.innerHTML = '';
          documentContainer.appendChild(pdfIframe);
        } else if (fileType.startsWith('video')) {
          // For video files, display in a video tag
          const video = document.createElement('video');
          video.src = e.target.result;
          video.style.width = '100%'; // Set the width of the video player
          video.style.height = '100%'; // Set the width of the video player
          video.controls = true; // Enable player controls
          documentContainer.innerHTML = '';
          documentContainer.appendChild(video);
        } else if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
          // For Excel files, parse and display as HTML table
          try {
            // For Excel files, parse and display as HTML table
            const workbook = XLSX.read(e.target.result, { type: 'binary' });
            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];
            const htmlTable = XLSX.utils.sheet_to_html(sheet);

            // Wrap the HTML table with a <div> for styling
            const tableContainer = document.createElement('div');
            tableContainer.innerHTML = htmlTable;

            // Apply CSS styling to the table elements to add borders
            const tables = tableContainer.getElementsByTagName('table');
            if (tables.length > 0) {
              const table = tables[0];
              table.style.borderCollapse = 'collapse'; // Collapse borders
              const rows = table.getElementsByTagName('tr');
              for (let i = 0; i < rows.length; i++) {
                const cells = rows[i].getElementsByTagName('td');
                for (let j = 0; j < cells.length; j++) {
                  cells[j].style.border = '1px solid black'; // Add border to cells
                }
              }
            }
            // Update the documentContainer with the styled HTML table
            const documentContainer = document.getElementById('documentContainer');
            if (documentContainer) {
              documentContainer.innerHTML = ''; // Clear previous content
              documentContainer.appendChild(tableContainer);
            }
          } catch (error) {
            console.error('Error parsing XLSX file:', error);
            // Display an error message or handle the error accordingly
          }

        } else {
          // For other file types, display a download link
          const downloadLink = document.createElement('a');
          downloadLink.href = e.target.result;
          downloadLink.textContent = 'Download ' + file.name;
          documentContainer.innerHTML = '';
          documentContainer.appendChild(downloadLink);
        }
      };
      if (fileType === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
        reader.readAsBinaryString(event.target.files[0]);
      } else {

        reader.readAsDataURL(file);
      }
    }
  }

  subjectDeatails: any;
  onChangeYear(e) {
    this.spinner.show();
    this.chapterArray = [];
    let tempYear = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'isGeneral': 0
      // 'year': "CLS0001"
    }
    this.http.post(globals.SyllabusMaster.syllabusSubjectDetail, JSON.stringify(tempYear), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          console.log("subjectDetails", data['result']);
          this.subjectDetailsArray = data['result'];
          this.spinner.hide();
          this.chapterDetails(this.subjectDetailsArray[0].subjectCode)
          this.fetchchapterDetails(this.subjectDetailsArray[0].subjectCode)
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  generalSubjectDetailsArray: any = []
  getGeneralSubjs() {
    this.spinner.show();
    let tempSubj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'isGeneral': 1
    }
    this.http.post(globals.SyllabusMaster.syllabusSubjectDetail, JSON.stringify(tempSubj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.generalSubjectDetailsArray = data['result'];
          this.getGeneralRepoDetails(this.generalSubjectDetailsArray[0].subjectCode)
          // this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  questionPapersDetailsArray: any = []
  getQuestionPapers() {
    this.spinner.show();
    let tempSubj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'isGeneral': 2
    }
    this.http.post(globals.SyllabusMaster.syllabusSubjectDetail, JSON.stringify(tempSubj), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.questionPapersDetailsArray = data['result'];
          this.getQstPaperDetails(this.questionPapersDetailsArray[0].subjectCode)
          // this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  clear() {
    this.chapterName = null
  }

  subjectDetailsArray: any = []
  subjectCode: any = []
  getSubjectDetails() {
    this.spinner.show();
    let subjectObj = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
    }
    this.http.post(globals.SyllabusMaster.subjectDetails, JSON.stringify(subjectObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.subjectDetailsArray = data['result'];
          this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )

  }

  chapterArray: any = []
  selectedSubject: any
  activateTab: number = 0
  subCode: any
  chapterDetails(subjectCode) {
    this.subCode = subjectCode
    this.spinner.show();
    this.activateTab = 1
    this.selectedSubject = subjectCode;
    let tempChapter = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "subjectCode": subjectCode ? subjectCode : this.fetchselectedSubject,
      "chapter": this.chapterName
    }
    this.http.post(globals.SyllabusMaster.onlyChapterDetails, JSON.stringify(tempChapter), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        console.log("chapterDetails", data);
        if (data['error'] == false) {
          this.chapterArray = data['result']
          this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      })
  }

  fetchselectedSubject: any
  chaptersListArray: any = []
  fetchchapterDetails(subjectCode) {
    this.spinner.show();
    this.activateTab = 1
    this.fetchselectedSubject = subjectCode;
    let tempChapter = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "subjectCode": subjectCode,
      // "chapter": this.chapterName
    }
    this.http.post(globals.SyllabusMaster.onlyChapterDetails, JSON.stringify(tempChapter), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        console.log("chapterDetails", data);
        if (data['error'] == false) {
          this.chapterArray = data['result']
          this.chaptersListArray = data['result']
          this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      })
  }

  chapterArrayList: any = []
  getchapterDetails() {
    this.spinner.show();
    this.activateTab = 1
    // this.selectedSubject = subjectCode;
    let tempChapter = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "subjectCode": this.subjectCode,
      "chapter": this.chapterName
    }
    this.http.post(globals.SyllabusMaster.onlyChapterDetails, JSON.stringify(tempChapter), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.chapterArrayList = data['result']
          this.spinner.hide();
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      })
  }

  getChapterDetails(data) {
    let chapterTemp = {
      "departmentCode": data.departmentCode,
      "courseCode": data.courseCode,
      "semester": data.semester,
      "year": data.year,
      "graduationType": data.graduationType,
      "streamCode": data.streamCode,
      "academicYear": data.academicYear,
      "section": data.section,
      "subjectCode": data.subjectCode,
      "chapter": data.chapter
    }
    var encrypted = this.EncrDecr.set('123456$#@$^@1ERF', JSON.stringify(chapterTemp));
    this.Router.navigate(['/course-detail'], { queryParams: { encrypted } });
  }


  onClickBack() {
    localStorage.removeItem("chapterData")
    localStorage.removeItem("showChapter")
    Swal.fire({
      title: "Are you sure you want to Exit",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        if (this.newArray.isSuperAdmin == '1') {
          this.Router.navigate(['/course/course-list']);
        } else {
          this.Router.navigate(['/course-list']);
        }
      }
      if (result.dismiss === Swal.DismissReason.cancel) {
      }
    })
  }

  /**
  * GETTING CLASS/YEAR FROM SYSTEM CODE
  */

  yearList: any;
  getYear() {
    let tempYear = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "CLS"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempYear), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          console.log("yearList", data['result']);
          this.yearList = data['result'];
          this.year = 'CLS0001';
          this.onChangeYear(this.yearList.find(y => y.applicationCode === 'CLS0001'))
        }
      }
    )
  }

  showChapter: number = 0
  onClickRoute() {
    this.showChapter = 1;
    localStorage.setItem("showChapter", JSON.stringify(this.showChapter));
    if (this.newArray.isSuperAdmin === '1') {
      this.Router.navigate(['/course/course-detail']);
    } else {
      this.Router.navigate(['/course-detail']);
    }
  }

  PPTdocumentPath: any
  onClickPerticular(data) {
    console.log("data",data);
    // const generalRepoPath = data.folderId;
    // const fullPath = `D:\\lms-video\\${generalRepoPath}\\`;
    this.pdfService.getPdf(data.documentName, data.directoryPath).subscribe(
      // this.pdfService.getPdf(data.documentName, fullPath).subscribe(
      (blob) => {
        const objectURL = URL.createObjectURL(blob);
        this.PPTdocumentPath = (objectURL);
      },
    );
  }

  onClickScreenShot() {
    if (this.viewRepo == 1) {
      const pdfViewerElement = document.querySelector('pdf-viewer') as HTMLElement;

      if (!pdfViewerElement) {
        console.error('PDF viewer element not found or not initialized.');
        return;
      }

      html2canvas(pdfViewerElement).then(canvas => {
        // Convert canvas to base64 image
        const imageData = canvas.toDataURL('image/png');
        this.screenshotUrl = imageData;
        if (imageData) {
          const imageInput = document.getElementById('myImageElementId');
          // Trigger click event on the file input
          imageInput.click();
        }
        this.closebuttonImgmodel.nativeElement.click()

        // Create a new window to display the screenshot
        // const screenshotWindow = window.open();
        // screenshotWindow.document.write('<img src="' + imageData + '" alt="Screenshot">');
      }).catch(error => {
        console.error('Error capturing screenshot:', error);
      });
    }
  }

  takeScreenshot() {

    const pdfViewerElement = document.querySelector('pdf-viewer') as HTMLElement;

    if (!pdfViewerElement) {
      console.error('PDF viewer element not found or not initialized.');
      return;
    }

    html2canvas(pdfViewerElement).then(canvas => {
      // Convert canvas to base64 image
      const imageData = canvas.toDataURL('image/png');
      // Create a new window to display the screenshot
      // const screenshotWindow = window.open();
      // screenshotWindow.document.write('<img src="' + imageData + '" alt="Screenshot">');
    }).catch(error => {
      console.error('Error capturing screenshot:', error);
    });

  }
}

