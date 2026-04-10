import { Component, ElementRef, NgZone, ViewChild, ViewChildren, QueryList, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VideoProcessingService } from '../../../video-processing-service';
import { MarkerService } from '../../../marker.service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import * as globals from '../../../global'
import { ToastrService } from "ngx-toastr";
import { Directive, HostListener } from '@angular/core';
import Swal from 'sweetalert2';
import { Router, ActivatedRoute } from '@angular/router';
import PDFAnnotate from 'pdf-annotate'; // If it's exported as named export
import { NavBarComponent } from '../../../theme/layout/admin/nav-bar/nav-bar.component'
import * as XLSX from 'xlsx';
import 'bootstrap-tagsinput';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import { DomSanitizer, SafeResourceUrl, SafeUrl } from '@angular/platform-browser';
import { NgxGalleryOptions, NgxGalleryImage, NgxGalleryAnimation } from '@kolkov/ngx-gallery';
import { ChangeDetectorRef } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';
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
import * as markerjs2 from 'markerjs2';
import html2canvas from 'html2canvas';
import { MasterModule } from '../../master/master.module';
import { VideoStreamService } from '../../../video-stream.service';
import { ImageService } from '../../../image-service';
import { PdfService } from '../../../pdf.service';
import { ScreenshotService } from '../../../screenshot.service';
import { Console } from 'console';

/**
 * Course details for content load
 * 
 * author = raksha
 * 
 * 01-12-2023
 */

declare var $: any;

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.scss'],
  // viewProviders: [CanvasWhiteboardComponent],
  encapsulation: ViewEncapsulation.None // Add this line
})
export class CourseDetailComponent {
  /**
   * Course Detail
   *
   * author = Pooja
   *
   * 04-12-2023
  */
  // @ViewChild('videoElement') videoElement: ElementRef;

  pdfDoc: any; // This will hold the PDF document
  renderOptions = {
    documentId: '1234',
    pdfDocument: null,
    scale: 1.5,
    rotate: 0
  };

  galleryImages: NgxGalleryImage[];
  galleryOptions: NgxGalleryOptions[] = [
    {
      width: '600px',
      height: '400px',
      thumbnailsColumns: 3,
      imageAnimation: NgxGalleryAnimation.Slide
    }
  ];

  // selectedImage = 'path-to-your-image.jpg'; // replace with your image path
  isZoomed = false; // Track the zoom state

  toggleZoom() {
    this.isZoomed = !this.isZoomed; // Toggle zoom state on click
  }

  chapterDetailsArray: any[];
  // url: string = "https://view.officeapps.live.com/op/embed.aspx?src=https://test.vykohms.com/lms-dev-video/SUB0001OM0001/Alcoholic liver disease.pptx";
  url: string
  urlSafe: SafeResourceUrl;
  private videoCurrentTime: number = 0;
  private clinicalVideoCurrentTime: number = 0;
  private dissectionVideoCurrentTime: number = 0;


  notesUrl: string
  notesUrlSafe: SafeResourceUrl
  src = '/assets/video/SUB00015OM001/Medimagic LMS Wireframe.pdf';
  src1 = 'https://test.vykohms.com/lms-dev-video/SUB0001OM0001/DEVELOPMENT OF FEMALE REPRODUCTIVE SYSTEM_Script.pdf';
  videoUrl: SafeUrl;
  videoTypeChecked: boolean = false
  videoType: any

  @ViewChild('screenshotCanvas', { static: false }) screenshotCanvas: ElementRef;
  @ViewChild(CanvasWhiteboardComponent)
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


  @ViewChild('videoPlayer') videoElement: ElementRef;
  @ViewChild('clinicalVideoPlayer') clinicalVideoElement: ElementRef;
  @ViewChild('dissectionVideoPlayer') dissectionVideoElement: ElementRef;
  @ViewChild('pdfViewer', { static: false }) pdfViewer: ElementRef;
  @ViewChild('documentsContainer', { static: false }) documentsContainer: ElementRef;
  @ViewChild('editVideo') editVideo: ElementRef;
  @ViewChild('closebuttonImgmodel') closebuttonImgmodel;


  @ViewChild('mcqElement', { static: false }) mcqElement: ElementRef;
  @ViewChild('pptElement', { static: false }) pptElement: ElementRef;

  tags: string[];
  @ViewChild('iframeElement') iframeElement: ElementRef;
  @ViewChild('pptContent') pptContent: ElementRef;
  @ViewChild('videoPlayer') videoPlayer: ElementRef;
  @ViewChild('clinicalVideoPlayer') clinicalVideoPlayer: ElementRef;
  @ViewChild('dissectionVideoPlayer') dissectionVideoPlayer: ElementRef;
  pdfUrl3: any = 'https://www.africau.edu/images/default/sample.pdf';

  whiteboardOptions = {
    drawButtonEnabled: true,
    drawButtonClass: 'drawButtonClass',
    drawButtonText: 'Draw',
    clearButtonEnabled: true,
    clearButtonClass: 'clearButtonClass',
    clearButtonText: 'Clear',
    undoButtonText: 'Undo',
    undoButtonEnabled: true,
    redoButtonText: 'Redo',
    redoButtonEnabled: true,
    saveDataButtonEnabled: true,
    saveDataButtonText: 'Save',
    lineWidth: 5,
    strokeColor: 'rgb(0,0,0)',
    shouldDownloadDrawing: false
  };
  pptUrl: string = 'https://view.officeapps.live.com/op/embed.aspx?src=https://test.vykohms.com/lms-dev-video/SUB0001OM0001/Alcoholic liver disease.pptx';
  userImage: any;
  displayName: any;
  // @HostListener('touchstart', ['$event'])
  // onTouchStart(event: TouchEvent) {
  //   // Handle touchstart event
  //   event.preventDefault(); // You might have preventDefault() here

  //   // Add { passive: true } to make the event passive
  // }
  courceDetailForm: FormGroup;
  academicYear: any;
  course: any;
  class: any;
  semester: number;
  section: string;
  subjectCode: any;
  selectedCar: any;
  chapter: any;
  taluk: any;
  district: any;
  state: any;
  country: any;
  public thumbnailData: string;
  playVideo: number = 1
  cars = [
    { id: 1, name: 'Volvo' },
    { id: 2, name: 'Saab' },
    { id: 3, name: 'Opel' },
    { id: 4, name: 'Audi' },
    { id: 5, name: 'BMW' },
    { id: 6, name: 'Range Rovar' },
    { id: 7, name: 'Polo' },
    { id: 8, name: 'Kia' },
    { id: 9, name: 'Maruthi' },
  ];

  ContentDetailsArray: any = [];
  departmentCode: any;
  courseCode: any;
  year: any;
  graduationType: any;
  streamCode: any;
  performUserPermission: any;
  videoPlay: boolean = true;
  isWhiteBoardActive: boolean = false;
  pptUrls: any;

  isLoading = true;
  progress = 0;
  progressBarPara: any = "Just a moment.."
  isFullScreen = false;
  IsPreviouslyFullScreen = false;

  constructor(private EncrDecr: EncrDecrService,
    private elementRef: ElementRef,
    private ngZone: NgZone,
    private toastr: ToastrService,
    private http: HttpClient,
    private fb: FormBuilder,
    private videoService: VideoProcessingService,
    private markerService: MarkerService,
    private el: ElementRef,
    private router: Router,
    private activatedRouter: ActivatedRoute,
    private canvasWhiteboardService: CanvasWhiteboardService,
    private canvasWhiteboardShapeService: CanvasWhiteboardShapeService,
    public sanitizer: DomSanitizer,
    private cdr: ChangeDetectorRef,
    private spinner: NgxSpinnerService,
    private videoStreamService: VideoStreamService,
    private imageView: ImageService,
    private pdfService: PdfService,
    private screenshotService: ScreenshotService

    // private courseDetailsService: CourseDetailsService
  ) {

    this.canvasWhiteboardShapeService.unregisterShapes([
      // CircleShape,
      // SmileyShape,
      // StarShape,
      // LineShape,
      // RectangleShape
    ]);
    this.courceDetailForm = fb.group({
      // academicYear: [0, Validators.required],
      // graduationType: [0, Validators.required],
      // courseCode: [0, Validators.required],
      // streamCode: [0, Validators.required],
      // year: [0, Validators.required],
      // semester: [0, Validators.required],
      // section: [0, Validators.required],
      // subjectCode: [0, Validators.required],
      // chapter: [0, Validators.required],
      // departmentCode: [0, Validators.required]
    })
    // this.monitorScreenChanges();
    this.pptUrl = 'assets/images/ertert.pptx';

  }


  // openDialogLink() {
  //   const dialogRef = this.dialog.open(DialogPopupComponent, {
  //     data: {
  //       pdfFile: this.pdfUrl3,
  //     },
  //   });

  //   dialogRef.afterClosed().subscribe((result) => {
  //     console.log(`Dialog result: ${result}`);
  //   });
  // }

  startLoading() {
    this.isLoading = true;
    this.progress = 0;

    const interval = setInterval(() => {
      this.progress += 2;
      if (this.progress > 25) {
        this.progressBarPara = "Preparing for a playback.."
      }
      if (this.progress > 75) {
        this.progressBarPara = "Almost done.."
      }
      if (this.progress >= 100) {
        clearInterval(interval);
        // this.isLoading = false;
      }
    }, 500); // Adjust the speed of the progress
  }

  localStorageData: any = {}
  videoElementNew: HTMLVideoElement;
  recordingDetectionInterval: any;
  topicCompleteDetails: any;
  recordingDetected: boolean = false;
  decryptedData: any
  encryptedData: any
  imagesArray: any = []

  ngOnInit(): void {
    //this.startLoading()

    this.localStorageData = globals.fetchDataFromLocalStore();
    if (localStorage.getItem("Annotatedimages")) {
      // Retrieve the arrays from localStorage and parse them
      const annotatedImages = JSON.parse(localStorage.getItem("Annotatedimages")) || [];
      const homeAnnotatedImages = JSON.parse(localStorage.getItem("homeAnnotatedimages")) || [];
      const canvasImage = JSON.parse(localStorage.getItem("canvasImage")) || [];

      // Concatenate the arrays
      this.imagesArray = annotatedImages.concat(homeAnnotatedImages, canvasImage);
    }
    this.activatedRouter.queryParams.subscribe(params => {
      this.encryptedData = params;
      // Now you have the encrypted data, you can proceed with decryption or further processing
      if (this.encryptedData) {
        // Call your decryption function or perform decryption logic here
        let datatemp = (this.encryptedData.encrypted)
        this.decryptedData = this.EncrDecr.get('123456$#@$^@1ERF', (datatemp));
        this.onChangeChapter(JSON.parse(this.decryptedData))
        console.log("ngOnInit step 1 completed")
        // this.onClickSearch(JSON.parse(this.decryptedData));
      }
      // localStorage.setItem('chapterData', JSON.stringify(this.encryptedData));
    });

    // if user clicks back button in home screen to view previous chapter 
    // if (localStorage.getItem("chapterData")) {
    //   let emcryptedValue = JSON.parse(localStorage.getItem("chapterData"))
    //   let datatemp = (emcryptedValue.encrypted)
    //   this.decryptedData = this.EncrDecr.get('123456$#@$^@1ERF', (datatemp));
    //   this.onChangeChapter(JSON.parse(this.decryptedData))
    //   this.onClickSearch(JSON.parse(this.decryptedData));
    // }

    this.performUserPermission = globals.userPermissionToPerform();
    if (this.videoPath) {

    } else {
      localStorage.removeItem("videoInPictureInPicture")
    }
    console.log("ngOnInit step 2 completed")
    document.body.addEventListener('enterpictureinpicture', (event) => {
    });
    document.body.addEventListener('leavepictureinpicture', (event) => {
    });
    console.log("ngOnInit step 3 completed")
    document.addEventListener('keydown', (event) => {
      // Check if the key combination matches (e.g., Ctrl + S)
      if (event.ctrlKey && event.key === 'a') {
        // Prevent default behavior (e.g., browser save dialog)
        event.preventDefault();

        // Capture screenshot
        this.onClickScreenshot();
      }
    });
    this.videoElementNew = this.elementRef.nativeElement.querySelector('video');

    $('#tagsInput').tagsinput();
    // Define the object structure
    // Define the NoteDetails interface
    // interface NoteDetails {
    //   documentName: string;
    //   documentPath: string;
    //   extension: string;
    //   classExt: string;
    // }


    // // Sample data for document paths
    // let documentPaths = [
    //   '/assets/video/SUB00015OM001/Medimagic LMS Wireframe (1).pdf',
    //   '/assets/video/SUB00015DO001/Medimagic LMS Wireframe (1).pdf',
    //   '/assets/video/SUB00015DO001/Medimagic LMS Wireframe (1).pdf'
    // ];

    // // Populate notesArrayDetails with sample data
    // for (let i = 0; i < documentPaths.length; i++) {
    //   let documentName = `Medimagic LMS Wireframe (${i + 1}).pdf`; // Generate document name dynamically
    //   let extension = 'pdf'; // Assuming all documents have the same extension
    //   let classExt = 'fa-regular fa-file-pdf'; // Assuming all documents have the same class

    //   let note: NoteDetails = {
    //     documentName: documentName,
    //     documentPath: documentPaths[i],
    //     extension: extension,
    //     classExt: classExt
    //   };

    //   this.notesArrayDetails.push(note);

    // }
    this.onClickVideoTab()

    this.galleryOptions = [
      {
        width: '600px',
        height: '400px',
        thumbnailsColumns: 3,
        imageAnimation: 'zoom',
        preview: true
      }
    ];
    document.addEventListener('fullscreenchange', this.onFullscreenChange.bind(this));
    document.addEventListener('webkitfullscreenchange', this.onFullscreenChange.bind(this));
    console.log("ngOnInit final step  completed")
  }

  ngOnDestroy(): void {
    // Remove event listener when component is destroyed
    document.removeEventListener('fullscreenchange', this.onFullscreenChange.bind(this));
    document.removeEventListener('webkitfullscreenchange', this.onFullscreenChange.bind(this));
  }
  @ViewChild('vidCont', { static: true }) vidCont!: ElementRef;


  onFullscreenChange(): void {
    const vidCont = document.getElementById('vid-cont');
    if (!vidCont) {
      // console.error('Element with id "vid-cont" not found!');
      return;
    }

    console.log(vidCont)
    this.isFullScreen = document.fullscreenElement === vidCont;
    console.log(this.isFullScreen)
    if (this.isFullScreen) {
      console.log('Video container is now in full-screen mode');

    } else {
      console.log('Video container has exited full-screen mode');
    }
  }

  deletechapterData() {
    localStorage.removeItem("chapterData");
    localStorage.removeItem("showChapter");
    if (this.localStorageData.isSuperAdmin == '1') {
      this.router.navigate(['/course/course-list']);
    } else {
      this.router.navigate(['/course-list']);
    }
  }

  employeeId: any;
  userLoginDetails: any = []
  getUserProfile() {
    let userDetails = {
      employeeId: this.employeeId,
    }
    this.http.post(globals.EmployeeMaster.getById, JSON.stringify(userDetails), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.userLoginDetails = data['result']
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  // public props
  berryConfig;
  navCollapsed: boolean;
  navCollapsedMob = false;
  windowWidth: number;
  canvasImages: any = [] = []
  click(event: MouseEvent): void {
    // if ((<HTMLElement>event.target).classList.contains('fas') && (<HTMLElement>event.target).classList.contains('fa-save')) {
    if ((<HTMLElement>event.target).classList.contains('fas') && (<HTMLElement>event.target).classList.contains('fa-save')) {
      const canvas = document.querySelector('.canvas_whiteboard') as HTMLCanvasElement; // Assuming your canvas has the class 'canvas_whiteboard'
      const imageData = canvas.toDataURL(); // Get the image data

      let tempImage = {
        image: imageData
      }
      this.canvasImages.push(tempImage);
      // Convert that canvasImages to JSON 
      var imageURLdata = JSON.stringify(this.canvasImages);
      // Store the JSON string in local storage
      localStorage.setItem("canvasImage", imageURLdata);

      // Call detectChanges to ensure the whiteboard is updated
      this.cdr.detectChanges();
    } else {
      // console.log('Whiteboard clicked!');
    }
  }

  getNewWhiteboard() {
    // Clear the whiteboard after saving
    this.canvasWhiteboardComponent.clearCanvas();
  }


  navMobClick() {
    if (this.navCollapsedMob && !document.querySelector('app-navigation.coded-navbar')?.classList.contains('mob-open')) {
      this.navCollapsedMob = !this.navCollapsedMob;
      setTimeout(() => {
        this.navCollapsedMob = !this.navCollapsedMob;
      }, 100);
    } else {
      this.navCollapsedMob = !this.navCollapsedMob;
    }
  }

  extractLastSentence(path) {
    const matches = path.match(/([^\\\/]+)\.[^\\\/]+$/);
    return matches ? matches[1] : null;
  }

  extractLastSentenceBeforeDot(str) {
    const matches = str.match(/([^./]+)\.[^.]+$/);
    return matches ? matches[1] : null;
  }

  extractLastSentenceBeforeFolder(sentence) {
    const index = sentence.indexOf("\\assets\\video\\");
    const extractedPath = sentence.substring(index + 1);
    return extractedPath
  }

  newContentPath: any; topicDetailsHide: boolean = false; courseData: any
  topicDetailsArraylist: any = []; pptxFileNames: any = []
  onClickSearch(data) {
    console.log("onClickSearch")
    console.log(data)
    this.courseData = data
    let temp = {
      "encryptionKey": this.encryptionKey,
      "organizationId": this.localStorageData.organizationId,
      "groupId": this.localStorageData.groupId,
      "institutionId": this.localStorageData.institutionId,
      // "departmentCode": data.departmentCode,
      "courseCode": data.courseCode,
      "year": data.year,
      // "semester": data.semester,
      // "section": data.section,
      "subjectCode": data.subjectCode,
      "chapter": data.chapter
    }
    let tempNew = {
      fileObj: temp
    }

    this.http.post(globals.SyllabusMaster.getContent, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['result']) {
          this.topicDetailsHide = true;
          this.topicDetailsArraylist = data['result'];

          const imageFiles = [];
          // Define the function to check if a file is an image 
          const isImageFile = (filename) => {
            const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
            return imageExtensions.some(extension => filename.toLowerCase().endsWith(extension));
          };

          // Filter the image files
          imageFiles.push(...this.topicDetailsArraylist.filter(isImageFile));

          // Extract directory path (assuming all paths have the same directory)
          if (imageFiles.length > 0) {
            const imagesDir = imageFiles[0].substring(0, imageFiles[0].lastIndexOf('\\') + 1);

            // Extract filenames
            this.filenames = imageFiles.map(path => path.substring(path.lastIndexOf('\\') + 1));

            // Fetch all images at once
            this.fetchImages(this.filenames, imagesDir);
          }
          for (let i = 0; i < data['result'].length; i++) {
            if (this.imageDetailsArray) {
              for (let j = 0; j < this.imageDetailsArray.length; j++) {
                if (this.extractFileName(data['result'][i]) == this.imageDetailsArray[j].documentName) {
                  this.imageDetailsArray[j].imagePath = (data['result'][i])
                }
              }
            }

            let temp = {
              name: data['result'][i],
              videoPart: this.extractLastSentence(data['result'][i])
            }

            this.ContentDetailsArray.push(temp)
          }

          if (this.videoListArray) {
            console.log("this.videoListArray", this.videoListArray);

            for (let i = 0; i < this.videoListArray.length; i++) {
              let documentName = this.videoListArray[i].documentName
              // Check if document name contains "2D" or "3D" and store accordingly
              if (!documentName.includes("3D")) {
                this.D2videosArray.push(this.videoListArray[i]);
                // console.log("this.videoListArray[i]", this.videoListArray[i]);

              }
              if (documentName.includes("3D")) {
                this.D3videosArray.push(this.videoListArray[i]);
              }
            }
          } else {
            this.isLoading = false
          }
          if (this.D2videosArray.length != 0) {
            // console.log("this.D2videosArray.length != 0", this.D2videosArray.length != 0);
            // console.log("this.D2videosArray.length", this.D2videosArray.length);
            this.isLoading = false
            this.videoTab = true
            this.onClickVideo(this.D2videosArray[this.D2videosArray.length - 1]);
          } else if (this.D2videosArray.length == 0 && this.D3videosArray.length != 0) {
            // console.log("this.D2videosArray.length == 0", this.D2videosArray.length == 0);
            // console.log("this.D3videosArray.length != 0", this.D3videosArray.length != 0);
            this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
          } else if (this.D2videosArray.length == 0 && this.D3videosArray.length == 0 && this.dissectionVideo[0]) {
            this.onClickDissectionVideo(this.dissectionVideo[0]);
          }

          // Array to store names of .pptx files
          this.pptxFileNames = [];

          // Loop through each file path
          this.topicDetailsArraylist.forEach(filePath => {
            // Split the file path by '/' to get the file name
            const fileName = filePath.split('/').pop();
            // Check if the file name ends with '.pptx'
            if (fileName.endsWith('.pptx')) {
              // If it does, push the file name to the pptxFileNames array
              this.pptxFileNames.push(fileName.slice(0, -5));
            }
          });

        }
      })
    console.log("onClickSearch completed");
  }


  extractFileName(filePath: string): string {
    // Split the file path by the directory separator (\ in this case)
    const parts = filePath.split('/');
    // Get the last part which represents the file name
    const fileName = parts[parts.length - 1];
    return fileName;
  }

  videoPath: any; videoPathNew: any; subTopicVideos: any;
  deletevideopath: any
  onClickVideo(video) {
    console.log("video", video);

    // if (this.playVideo == 1) {
    this.videoPlay = true;
    // this.videoPath = "";
    // this.disectionVideoPath = "";
    this.clinicalVideoPath = "";
    this.deletevideopath = video.documentName
    let tempDecryptedVideoPath: any
    let video_index_data: any
    let video_encypt_bin: any;
    // video.videoContentNew = this.extractLastSentenceBeforeDot(video.documentName);
    video.videoContentNew = this.removeFileExtension(video.documentName);
    console.log("this.removeFileExtension(video.documentName)", this.removeFileExtension(video.documentName));
    console.log("video.videoContentNew", video.videoContentNew);
    console.log("ContentDetailsArray", this.ContentDetailsArray);

    for (let j = 0; j < this.ContentDetailsArray.length; j++) {
      if (video.videoContentNew === this.ContentDetailsArray[j].videoPart) {
        console.log("video.videoContentNew", video.videoContentNew);
        console.log("this.ContentDetailsArray[j].videoPart", this.ContentDetailsArray[j].videoPart);
        tempDecryptedVideoPath = this.ContentDetailsArray[j].videoPart + ".encrypted"
        video_index_data = video.encrypt_index_file;
        video_encypt_bin = video.encrypt_bin_file;
        console.log("tempDecryptedVideoPath", tempDecryptedVideoPath);
      }
    }
    let temp = {
      "folderName": this.chapterDetailsArray[0].folderId,
      "filePath": tempDecryptedVideoPath,
      "encryptionKey": this.chapterDetailsArray[0].encryptionKey,
      "encrypt_bin_file": video_encypt_bin,
      "encrypt_index_file": video_index_data
    }
    this.http.post(globals.SyllabusMaster.decreptVideoContent, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data: { encrypt_bin_file: string, encrypt_index_file: string, error: boolean, result: string, folderName: string, filePath: string }) => {
        console.log(data);
        if (data['error'] == false) {
          this.playVideo = 0;
          this.videoPath = this.getVideoPathWithHost(data['result'])
          console.log(this.videoPath);
          if (this.videoPath && !this.dissectionVideo) {
            this.spinner.hide();
          }
          //this.videoStreamService.getVideoStream(this.videoPath).subscribe(response => {
          //const url = window.URL.createObjectURL(response);
          //this.video2DUrl = this.sanitizer.bypassSecurityTrustUrl(url);
          this.videoUrl = this.videoStreamService.getVideoStreamUrl(this.videoPath, data.folderName, data.filePath);

          console.log(this.videoUrl);
          this.isLoading = false;
          if (this.video2DUrl) {
            this.videoUrl = this.video2DUrl;
            console.log("this.videoUrl", this.videoUrl);

          }
          if (this.videoPath) {
            if (this.videoUrl) {
              if (this.D3videosArray[this.D3videosArray.length - 1]) {
                console.log("onClick3DVideo 1");
                //this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
              } else if (!this.D3videosArray[this.D3videosArray.length - 1] && this.dissectionVideo[0]) {
                this.onClickDissectionVideo(this.dissectionVideo[0]);
              }
            }
          } else {
            if (this.D3videosArray[this.D3videosArray.length - 1]) {
              console.log("onClick3DVideo 2");
              this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
            } else if (!this.D3videosArray[this.D3videosArray.length - 1] && this.dissectionVideo[0]) {
              this.onClickDissectionVideo(this.dissectionVideo[0]);
            }
          }
          // if(this.videoUrl){
          //   this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
          // }else if(this.D3videosArray[this.D3videosArray.length - 1]){
          //   this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
          // }
          // if(this.dissectionVideo[0]){
          //   this.onClickDissectionVideo(this.dissectionVideo[0]);
          // }

          //});

          // this.videoPath = this.extractLastSentenceBeforeFolder(data['result']);
          //console.log(this.videoElement.nativeElement);
          this.videoElement.nativeElement.load();
          this.videoElement.nativeElement.play();
          // Trigger full screen after the video is loaded
          this.videoPlayer.nativeElement.addEventListener('dblclick', (event) => {
            console.log("Double tapped or double clicked on video 2");
            // Your custom logic here
            alert("Double tap detected!");
          });

          this.videoPlayer.nativeElement.addEventListener('loadeddata', () => {
            this.playVideoInFullScreen();
          });
        } else {
          this.isLoading = false;
          this.spinner.hide();
          if (this.D3videosArray[this.D3videosArray.length - 1]) {
            console.log("onClick3DVideo 3");
            this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
          } else if (!this.D3videosArray[this.D3videosArray.length - 1] && this.dissectionVideo[0]) {
            this.onClickDissectionVideo(this.dissectionVideo[0]);
          }
          //   Swal.fire({
          //     text: "Please Close The Current Video Before Opening Another One!",
          //     icon: 'warning',
          //   })

        }
      });

  }

  video3DUrl: any
  video2DUrl: any
  video3DPath: any
  onClick3DVideo(video) {
    // if (this.playVideo == 1) {
    this.videoPlay = true;
    // this.videoPath = "";
    // this.disectionVideoPath = "";
    this.clinicalVideoPath = "";
    this.deletevideopath = video.documentName
    let tempDecryptedVideoPath: any
    let video_index_data: any
    let video_encypt_bin: any;

    // video.videoContentNew = this.extractLastSentenceBeforeDot(video.documentName);
    video.videoContentNew = this.removeFileExtension(video.documentName);
    for (let j = 0; j < this.ContentDetailsArray.length; j++) {
      if (video.videoContentNew == this.ContentDetailsArray[j].videoPart) {
        tempDecryptedVideoPath = this.ContentDetailsArray[j].videoPart + ".encrypted"
        video_index_data = video.encrypt_index_file;
        video_encypt_bin = video.encrypt_bin_file;
      }
    }
    let temp = {
      "folderName": this.chapterDetailsArray[0].folderId,
      "filePath": tempDecryptedVideoPath,
      "encryptionKey": this.chapterDetailsArray[0].encryptionKey,
      "encrypt_bin_file": video_encypt_bin,
      "encrypt_index_file": video_index_data


    }
    console.log(temp);
    this.http.post(globals.SyllabusMaster.decreptVideoContent, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data: { encrypt_bin_file: string, encrypt_index_file: string, error: boolean, result: string, folderName: string, filePath: string }) => {
        console.log(data);
        if (data['error'] == false) {
          this.playVideo = 0;
          this.video3DPath = this.getVideoPathWithHost(data['result'])
          if (this.video3DPath && !this.dissectionVideo) {
            this.spinner.hide();
          }
          this.video3DUrl = this.videoUrl;
          this.videoUrl = this.videoStreamService.getVideoStreamUrl(this.video3DPath, data.folderName, data.filePath);
          // this.videoStreamService.getVideoStream(this.video3DPath).subscribe(response => {
          //   const url = window.URL.createObjectURL(response);
          //   this.video3DUrl = this.sanitizer.bypassSecurityTrustUrl(url);
          //   console.log("this.video3DUrl", this.video3DUrl);
          //   this.isLoading = false;
          console.log(this.video3DPath);
          console.log(this.video3DUrl);
          console.log(this.dissectionVideo[0]);
          if (this.video3DPath) {
            //if (this.video3DUrl) {
            if (this.dissectionVideo[0]) {
              this.onClickDissectionVideo(this.dissectionVideo[0]);
            }
            //}
          } else {
            if (this.dissectionVideo[0]) {
              //this.onClickDissectionVideo(this.dissectionVideo[0]);
            }
          }
          //   this.spinner.hide()
          // });
          this.videoElement.nativeElement.load();
          this.videoElement.nativeElement.play();
          // Trigger full screen after the video is loaded
          this.videoPlayer.nativeElement.addEventListener('loadeddata', () => {
            this.playVideoInFullScreen();
          });
        } else {
          this.spinner.hide();
          if (this.dissectionVideo[0]) {
            this.onClickDissectionVideo(this.dissectionVideo[0]);
          }
          //   Swal.fire({
          //     text: "Please Close The Current Video Before Opening Another One!",
          //     icon: 'warning',
          //   })

        }
      });

  }

  removeFileExtension(fileName: string): string {
    // console.log("fileName", fileName);
    // console.log("fileName.split('.').slice(0, -1).join('.')", fileName.split('.').slice(0, -1).join('.'));
    return fileName.split('.').slice(0, -1).join('.');

  }

  clinicalVideoPath: any;
  onClickClinicalVideo(data) {
    this.videoPlay = true;
    // this.videoPath = "";
    // this.disectionVideoPath = "";
    // this.clinicalVideoPath = "";
    this.deletevideopath = data.documentName
    let tempDecryptedVideoPath: any
    data.videoContentNew = this.extractLastSentenceBeforeDot(data.documentName);
    for (let j = 0; j < this.ContentDetailsArray.length; j++) {
      if (data.videoContentNew == this.ContentDetailsArray[j].videoPart) {
        tempDecryptedVideoPath = this.ContentDetailsArray[j].videoPart + ".encrypted"
      }
    }
    let temp = {
      "folderName": this.chapterDetailsArray[0].folderId,
      "filePath": tempDecryptedVideoPath,
      "encryptionKey": this.chapterDetailsArray[0].encryptionKey
    }
    this.http.post(globals.SyllabusMaster.decreptVideoContent, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        // if (data['error'] == false) {
        this.playVideo = 0;
        this.clinicalVideoPath = this.getVideoPathWithHost(data['result'])
        this.clinicalVideoElement.nativeElement.load();
        this.clinicalVideoElement.nativeElement.play();
        // Trigger full screen after the video is loaded
        this.clinicalVideoPlayer.nativeElement.addEventListener('loadeddata', () => {
          this.playClinicalVideoInFullScreen();
        });
        // }
      });
  }

  disectionVideoPath: any;
  dissectionVideoUrl: any
  onClickDissectionVideo(videoPath) {
    this.videoPlay = true;
    // this.videoPath = "";
    // this.disectionVideoPath = "";
    // this.clinicalVideoPath = "";
    this.deletevideopath = videoPath.documentName
    let tempDecryptedVideoPath: any
    let video_index_data: any
    let video_encypt_bin: any;
    console.log("onClickDissectionVideo")
    console.log("videoPath" + videoPath)
    // videoPath.videoContentNew = this.extractLastSentenceBeforeDot(videoPath.documentName);
    videoPath.videoContentNew = this.removeFileExtension(videoPath.documentName);
    for (let j = 0; j < this.ContentDetailsArray.length; j++) {
      if (videoPath.videoContentNew == this.ContentDetailsArray[j].videoPart) {
        tempDecryptedVideoPath = this.ContentDetailsArray[j].videoPart + ".encrypted"
        video_index_data = videoPath.encrypt_index_file;
        video_encypt_bin = videoPath.encrypt_bin_file;

      }
    }
    let temp = {
      "folderName": this.chapterDetailsArray[0].folderId,
      "filePath": tempDecryptedVideoPath,
      "encryptionKey": this.chapterDetailsArray[0].encryptionKey,
      "encrypt_bin_file": video_encypt_bin,
      "encrypt_index_file": video_index_data
    }
    console.log(temp);
    this.http.post(globals.SyllabusMaster.decreptVideoContent, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      (data: { encrypt_bin_file: string, encrypt_index_file: string, error: boolean, result: string, folderName: string, filePath: string }) => {
        console.log(data);
        if (data['error'] == false) {
          this.playVideo = 0;
          this.disectionVideoPath = this.getVideoPathWithHost(data['result'])
          if (this.disectionVideoPath) {
            this.spinner.hide();
          }
          else {
            this.spinner.hide();
          }
          // this.videoStreamService.getVideoStream(this.disectionVideoPath).subscribe(response => {
          //   const url = window.URL.createObjectURL(response);
          //   this.dissectionVideoUrl = this.sanitizer.bypassSecurityTrustUrl(url);
          //   this.spinner.hide()
          // });
          this.dissectionVideoUrl = this.videoStreamService.getVideoStreamUrl(this.disectionVideoPath, data.folderName, data.filePath);

          this.dissectionVideoElement.nativeElement.load();
          this.dissectionVideoElement.nativeElement.play();
          // Trigger full screen after the video is loaded
          this.dissectionVideoPlayer.nativeElement.addEventListener('loadeddata', () => {
            this.playDissectionVideoInFullScreen();
          });
        } else {
          this.spinner.hide();
        }
      });
  }

  getVideoPathWithHost(originalUrlNew) {
    const originalUrl = originalUrlNew;

    // Define the host to replace with
    const host = new URL(globals.exportURL);  // Assuming globals.exportURL is 'https://test.vykohms.com:3333/'
    const videoPath = globals.videoPath; // Assuming globals.videoPath is 'lms-uat-video'

    const NewmodifiedUrl = `${host.protocol}//${host.hostname}${host.pathname}`
    // Remove port number if present
    // Define the pattern to search for
    const pattern = new RegExp(`^.*?\/${videoPath}`);

    // Replace the pattern with the host
    const modifiedUrl = originalUrl.replace(pattern, NewmodifiedUrl + '/' + videoPath + '/');

    return modifiedUrl
  }
  preventContextMenu(event: Event): void {
    event.preventDefault();
  }
  onSubmitCourse(value: any) {
    throw new Error('Function not implemented.');
  }


  openWhiteBoard() {

    this.saveCurrentTime();
    this.isWhiteBoardActive = true;
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 1;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.selectedTabBackground = "url('assets/images/Group 1000002617.png')";

    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  onClickRoute() {
    if (this.localStorageData.isSuperAdmin == '1') {
      this.router.navigate(['/course/course-wise-subject-list']);
    } else {
      this.router.navigate(['/course-wise-subject-list']);
    }
  }

  async convertBlobToBase64(url: string): Promise<string> {
    const response = await fetch(url);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.toString());
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  rewind() {
    this.videoPlayer.nativeElement.currentTime -= 10;
  }

  forward() {
    this.videoPlayer.nativeElement.currentTime += 10;
  }

  disrewind() {
    this.dissectionVideoPlayer.nativeElement.currentTime -= 10;
  }

  disforward() {
    this.dissectionVideoPlayer.nativeElement.currentTime += 10;
  }

  playPause() {
    const video = this.videoPlayer.nativeElement;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  displayPause() {
    const video = this.dissectionVideoPlayer.nativeElement;
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  saveCurrentTime() {
    if (this.videoElement && this.videoElement.nativeElement) {
      this.videoCurrentTime = this.videoElement.nativeElement.currentTime;
    }
    if (this.dissectionVideoElement && this.dissectionVideoElement.nativeElement) {
      this.dissectionVideoCurrentTime = this.dissectionVideoElement.nativeElement.currentTime;
    }
  }

  restoreCurrentTime() {
    if (this.videoElement && this.videoElement.nativeElement) {
      this.videoElement.nativeElement.currentTime = this.videoCurrentTime;
      this.videoElement.nativeElement.pause();
    }
    if (this.dissectionVideoElement && this.dissectionVideoElement.nativeElement) {
      this.dissectionVideoElement.nativeElement.currentTime = this.dissectionVideoCurrentTime;
      this.dissectionVideoElement.nativeElement.pause();
    }
  }

  /**
   * removing tutour link line items
   * @param i
   */
  screenshotUrl: string | undefined;
  // @ViewChild('videoPlayer') videoPlayer!: ElementRef;
  base64String: string
  onClickScreenshot() {

    if (this.videoTab == 1 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 0 && this.mcqTab == 0 && this.PPTTab == 0 && this.notesTab == 0 && this.whiteBoardTab == 0 && this.chromeTab == 0 && this.browseDTTab == 0 && this.annotationTab == 0) {
      this.videoElement.nativeElement.pause();
      const video = this.videoPlayer.nativeElement;
      const canvas = this.screenshotCanvas.nativeElement;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      this.screenshotUrl = canvas.toDataURL();

      if (this.screenshotUrl) {
        const imageInput = document.getElementById('myImageElementId');
        // Trigger click event on the file input
        imageInput.click();
      }
      console.log("IsPreviouslyFullScreen onClickScreenshot ", this.IsPreviouslyFullScreen);
      if (this.isFullScreen && !this.IsPreviouslyFullScreen) {
        this.toggleNormalscreen();
        this.IsPreviouslyFullScreen = true;
      }
      console.log("IsPreviouslyFullScreen onClickScreenshot - 2", this.IsPreviouslyFullScreen);
    }
    if (this.videoTab == 0 && this.clinicalVideoTab == 1 && this.disscetionVideoTab == 0 && this.mcqTab == 0 && this.PPTTab == 0 && this.notesTab == 0 && this.whiteBoardTab == 0 && this.chromeTab == 0 && this.browseDTTab == 0 && this.annotationTab == 0) {

      // this.screenshotUrl = this.imgData;
      this.screenshotUrl = this.selectedImage;
      if (this.screenshotUrl) {
        const imageInput = document.getElementById('myImageElementId');
        // Trigger click event on the file input
        imageInput.click();
      }
      this.closebuttonImgmodel.nativeElement.click()

    }
    if (this.videoTab == 0 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 1 && this.mcqTab == 0 && this.PPTTab == 0 && this.notesTab == 0 && this.whiteBoardTab == 0 && this.chromeTab == 0 && this.browseDTTab == 0 && this.annotationTab == 0) {
      this.dissectionVideoElement.nativeElement.pause();
      const video = this.dissectionVideoElement.nativeElement;
      const canvas = this.screenshotCanvas.nativeElement;
      const context = canvas.getContext('2d');

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      //console.log(canvas.toDataURL())
      this.screenshotUrl = canvas.toDataURL();
      if (this.screenshotUrl) {
        const imageInput = document.getElementById('myImageElementId');
        // Trigger click event on the file input
        imageInput.click();
      }
    }
    if (this.videoTab == 0 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 0 && this.mcqTab == 0 && this.PPTTab == 0 && this.notesTab == 1 && this.whiteBoardTab == 0 && this.chromeTab == 0 && this.browseDTTab == 0 && this.annotationTab == 0) {
      //arun
      const pdfViewerElement = document.querySelector('pdf-viewer') as HTMLElement;

      if (!pdfViewerElement) {
        // console.error('PDF viewer element not found or not initialized.');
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
        // Create a new window to display the screenshot
        // const screenshotWindow = window.open();
        // screenshotWindow.document.write('<img src="' + imageData + '" alt="Screenshot">');
      }).catch(error => {
        // console.error('Error capturing screenshot:', error);
      });
    }
    if (this.videoTab == 0 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 0 &&
      this.mcqTab == 0 && this.PPTTab == 0 && this.notesTab == 0 && this.whiteBoardTab == 0
      && this.chromeTab == 0 && this.browseDTTab == 0 && this.annotationTab == 0) {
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
        // console.error('Error capturing screenshot:', error);
      });
    }

    if (this.videoTab == 0 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 0 && this.mcqTab
      == 0 && this.PPTTab == 1 && this.notesTab == 0 && this.whiteBoardTab == 0 &&
      this.chromeTab == 0 && this.browseDTTab == 0 && this.annotationTab == 0) {
      const pdfViewerElement = document.querySelector('pdf-viewer') as HTMLElement;

      if (!pdfViewerElement) {
        // console.error('PDF viewer element not found or not initialized.');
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
        // Create a new window to display the screenshot
        // const screenshotWindow = window.open();
        // screenshotWindow.document.write('<img src="' + imageData + '" alt="Screenshot">');
      }).catch(error => {
        // console.error('Error capturing screenshot:', error);
      });
    }

    if (this.videoTab == 0 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 0 && this.mcqTab
      == 0 && this.PPTTab == 0 && this.notesTab == 0 && this.whiteBoardTab == 0 &&
      this.chromeTab == 0 && this.browseDTTab == 1 && this.annotationTab == 0) {
      const pdfViewerElement = document.querySelector('pdf-viewer') as HTMLElement;

      if (!pdfViewerElement) {
        // console.error('PDF viewer element not found or not initialized.');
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
        // Create a new window to display the screenshot
        // const screenshotWindow = window.open();
        // screenshotWindow.document.write('<img src="' + imageData + '" alt="Screenshot">');
      }).catch(error => {
        // console.error('Error capturing screenshot:', error);
      });
    }

    // const userPreferences = {
    //   image: this.screenshotUrl,
    // };
    // localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
    // let tempArray = [];
    // tempArray = this.userlist;
    // let users = {
    //   'studentslist': tempArray
    // }
    // localStorage.setItem('StudentsList', JSON.stringify(users))
    // window.open(globals.OriginGlobal + '/course/image-annotate', '_blank');

  }

  openNewWindow(screenshotDataUrl: string) {
    const newWindow = window.open();
    newWindow.document.write('<img src="' + screenshotDataUrl + '" alt="Video Screenshot">');
  }

  D2Video: number = 0
  showSubTopics: number = 0
  get3Dvideo(e) {
    if (e.target.checked == true) {
      this.showSubTopics = 1
      this.videoUrl = []
      console.log("get3dvideo 1" + this.D3videosArray);
      this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
      this.videoUrl = this.video3DUrl
      this.videoElement.nativeElement.load();
      this.videoElement.nativeElement.play();
    } else {
      this.showSubTopics = 0
      this.videoUrl = []
      console.log("get3dvideo 2" + this.D2videosArray);
      this.onClickVideo(this.D2videosArray[this.D2videosArray.length - 1]);
      console.log("get3dvideo 3" + this.D2videosArray);
      this.videoUrl = this.video2DUrl
      this.videoElement.nativeElement.load();
      this.videoElement.nativeElement.play();
    }
  }

  topicDetailsArray: any = []; folderId: any; encryptionKey: any; imageDetailsArray: any = []; subtopicDisecssionVideo: any;
  mcqDetailsArray: any = []; notesArrayDetails: any = []; videoListArray: any = []; clinicalVideoListArray: any = []; D2videosArray: any = []
  dissectionVideo: any = []; PdfArrayDetails: any = []; QuestionDetailsArray: any = []; filenames: any = []; D3videosArray: any = []
  subjectDetails;
  onChangeChapter(data) {

    this.topicDetailsHide = false;
    this.videoPath = false;
    this.clinicalVideoPath = false;
    this.disectionVideoPath = false;
    this.playVideo = 1;
    this.videoPlay = false;
    this.folderId = data.folderId;
    this.encryptionKey = data.encryptionKey;
    let tempSubject = {
      "organizationId": this.localStorageData.organizationId,
      "groupId": this.localStorageData.groupId,
      "institutionId": this.localStorageData.institutionId,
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
    this.subjectDetails = tempSubject;

    this.http
      .post(
        globals.SyllabusMaster.chapterDetails_with_encrypt,
        JSON.stringify(tempSubject),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        console.log("chapterDetails_with_encrypt")
        console.log(data)
        if (data['error'] == false) {
          this.chapterDetailsArray = data['result']
          console.log("this.chapterDetailsArray", this.chapterDetailsArray);

          this.topicDetailsArray = data['result'][0].topicDetails;
          this.imageDetailsArray = data['result'][0].imageList;
          this.mcqDetailsArray = data['result'][0].MCQdetails;
          this.QuestionDetailsArray = data['result'][0].questionDetails;
          this.notesArrayDetails = data['result'][0].notesList;
          this.PdfArrayDetails = data['result'][0].pptList;
          this.dissectionVideo = data['result'][0].dissectionVideo;
          this.videoListArray = data['result'][0].videoList;
          console.log("dissectionVideo", this.dissectionVideo);
          // if (this.videoListArray) {
          //   for (let i = 0; i < this.videoListArray.length; i++) {
          //     let documentName = this.videoListArray[i].documentName
          //     // Check if document name contains "2D" or "3D" and store accordingly
          //     if (!documentName.includes("3D")) {
          //       this.D2videosArray.push(this.videoListArray[i]);
          //       this.onClickVideo(this.D2videosArray[this.D2videosArray.length - 1]);

          //     } else if (documentName.includes("3D")) {
          //       this.D3videosArray.push(this.videoListArray[i]);
          //       this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
          //       // this.onClickDissectionVideo(this.dissectionVideo[0]);
          //       // this.onClick3DVideo(this.D3videosArray[this.D3videosArray.length - 1]);
          //     }
          //   }
          // } else {
          //   this.isLoading = false
          // }
          this.subTopicVideos = this.videoListArray[0].subtopicsArray
          console.log("this.subTopicVideos", this.subTopicVideos);

          if (this.subTopicVideos) {
            for (let j = 0; j < this.subTopicVideos.length; j++) {
              this.subTopicVideos[j].startSecond = this.timeToSeconds(this.subTopicVideos[j].startTime)
            }
          }
          this.clinicalVideoListArray = data['result'][0].clinicalVideo;
          this.onClickSearch(JSON.parse(this.decryptedData));
          // dissection video

          if (this.dissectionVideo) {
            // this.onClickDissectionVideo(this.dissectionVideo[0]);
            for (let k = 0; k < this.dissectionVideo.length; k++) {
              this.subtopicDisecssionVideo = this.dissectionVideo[0].subtopicsArray;
            }
          }
          if (this.subtopicDisecssionVideo) {
            for (let l = 0; l < this.subtopicDisecssionVideo.length; l++) {
              this.subtopicDisecssionVideo[l].startSecond = this.timeToSeconds(this.subtopicDisecssionVideo[l].startTime)
            }
          }


          // clinical img
          for (let j = 0; j < this.topicDetailsArraylist.length; j++) {

            if (this.clinicalVideoListArray) {
              for (let i = 0; i < this.clinicalVideoListArray.length; i++) {
                if (this.getFilenameWithoutExtension(this.clinicalVideoListArray[i].documentName) == this.extractLastSentenceBeforeDot(this.topicDetailsArraylist[j])) {
                  this.clinicalVideoListArray[i].imagePath = this.getVideoPathWithHost(this.topicDetailsArraylist[j])
                }
                if (Array.isArray(this.clinicalVideoListArray) && this.clinicalVideoListArray.length > 0) {
                  // Filter out any empty records
                  const validImages = this.clinicalVideoListArray.filter(item => item.imagePath);

                  // Transform to the format required by NgxGalleryImage
                  this.galleryImages = validImages.map(item => ({
                    small: item.imagePath,
                    medium: item.imagePath,
                    big: item.imagePath
                  }));

                  // Trigger change detection
                  this.cdr.detectChanges();

                }
              }
            }

          }

          //mcq
          this.mcqDetailsArray.forEach(obj => {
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
            for (let i = 0; i < this.mcqDetailsArray.length; i++) {
              this.mcqDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
            }
          });

          //questions
          if (this.QuestionDetailsArray) {
            this.QuestionDetailsArray.forEach(obj => {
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
              for (let i = 0; i < this.QuestionDetailsArray.length; i++) {
                this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
              }
            });
          }

        }
      })
    this.spinner.hide()
    console.log("onChangeChapter completed");
    // this.isLoading = false
  }

  imageUrl: any[] = [];

  fetchImages(filename: string[], imagesDir: string) {
    let fileName = filename
    let imagedata = {
      'filename': filename,
      'imagesDir': imagesDir
    }
    this.http.post(globals.SyllabusMaster.getImageView, JSON.stringify(imagedata), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          // Map the result to clinicalVideoListArray based on documentName
          let fileNameData = this.clinicalVideoListArray.map(item => {
            const imageItem = filename.find(img => img === item.documentName);
            return {
              ...item,
              filename: imageItem ? imageItem : ''
            };
          });
          this.imageUrl = data['result'].map((item, index) => {
            // this.imageUrl = data['result'].reverse().map((item, index) => {
            return {
              ...item,
              image: 'data:image/png;base64,' + item.image,
              filename: fileNameData[index].topicName,
            };
          });
        }
      }
    );
  }

  pdfUrl: any;
  fetchPdfNotes(filename: string, PdfDir: string) {
    console.log(filename, "filename")
    this.pdfService.getPdf(filename, PdfDir).subscribe(
      (blob) => {
        const objectURL = URL.createObjectURL(blob);
        this.PPTdocumentPath = (objectURL);
      },
      (error) => {
        // console.error('PDF fetch error:', error);
      }
    );
  }
  fetchPdfClinicalCase(filename: string, PdfDir: string) {
    this.pdfService.getPdf(filename, PdfDir).subscribe(
      (blob) => {
        const objectURL = URL.createObjectURL(blob);
        console.log(objectURL)
        this.notesPathNew = (objectURL);
      },
      (error) => {
        // console.error('PDF fetch error:', error);
      }
    );
  }

  selectedImage: any
  selectedImageName: any
  openModal(data: any) {
    this.selectedImageName = data.filename;
    this.selectedImage = data.image;
  }

  timeToSeconds(time: string): number {
    const [hours, minutes, seconds] = time.split(':').map(Number);
    return hours * 3600 + minutes * 60 + seconds;
  }

  deleteVideos() {
    const videoExtensions = [
      '.mp4', '.mov', '.avi', '.wmv',
      '.flv', '.mkv', '.webm', '.mpeg',
      '.mpg'
    ];

    for (let i = 0; i < this.topicDetailsArraylist.length; i++) {
      const filePath = this.topicDetailsArraylist[i];
      const extension = filePath.slice(filePath.lastIndexOf('.')).toLowerCase();
      if (videoExtensions.includes(extension)) {
        this.deleteDecrptedVideo(filePath);
      }
    }
  }

  uploadedFilePathdoc: any
  deleteDecrptedVideo(filePath) {
    // for (let i = 0; i < this.topicDetailsArraylist.length; i++) {
    //   console.log("topicDetailsArraylist",this.topicDetailsArraylist);

    //   const fileName = this.topicDetailsArraylist[i].substring(this.topicDetailsArraylist[i].lastIndexOf('/') + 1);
    //   console.log("fileName",fileName);
    //   if (this.deletevideopath === fileName) {
    //     console.log("deletevideopath",this.deletevideopath);
    //     // Matching condition, you can use fileNameInData here
    //     this.uploadedFilePathdoc = this.topicDetailsArraylist[i]
    //   }
    //   console.log("uploadedFilePathdoc",this.uploadedFilePathdoc);

    // }
    let deleteUpload = {
      'uploadedFilePath': filePath,
    }
    this.http.post(globals.SyllabusMaster.inactivateUploadedFile, JSON.stringify(deleteUpload), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          // this.onClickSearch(this.courseData)
          this.playVideo = 1
          this.videoPlay = false
        } else {
          // Swal.fire({
          //   text: "Error Closing Video",
          //   icon: 'error'
          // })
          this.playVideo = 0
          this.videoPlay = true
        }
      }
    )
  }

  playVideoInFullScreen() {
    if (this.videoPlayer.nativeElement) {
      const video = this.videoPlayer.nativeElement;

      if (video.requestFullscreen) {
        video.requestFullscreen();
      } else if (video.mozRequestFullScreen) {
        video.mozRequestFullScreen();
      } else if (video.webkitRequestFullscreen) {
        video.webkitRequestFullscreen();
      } else if (video.msRequestFullscreen) {
        video.msRequestFullscreen();
      }
    }


  }

  playClinicalVideoInFullScreen() {
    if (this.clinicalVideoPlayer.nativeElement) {
      const clinicalvideo = this.clinicalVideoPlayer.nativeElement;
      if (clinicalvideo.requestFullscreen) {
        clinicalvideo.requestFullscreen();
      } else if (clinicalvideo.mozRequestFullScreen) {
        clinicalvideo.mozRequestFullScreen();
      } else if (clinicalvideo.webkitRequestFullscreen) {
        clinicalvideo.webkitRequestFullscreen();
      } else if (clinicalvideo.msRequestFullscreen) {
        clinicalvideo.msRequestFullscreen();
      }
    }
  }

  playDissectionVideoInFullScreen() {
    if (this.dissectionVideoPlayer.nativeElement) {
      const dissectionVideo = this.dissectionVideoPlayer.nativeElement;
      if (dissectionVideo.requestFullscreen) {
        dissectionVideo.requestFullscreen();
      } else if (dissectionVideo.mozRequestFullScreen) {
        dissectionVideo.mozRequestFullScreen();
      } else if (dissectionVideo.webkitRequestFullscreen) {
        dissectionVideo.webkitRequestFullscreen();
      } else if (dissectionVideo.msRequestFullscreen) {
        dissectionVideo.msRequestFullscreen();
      }
    }
  }

  listOfStudents: any = []; listOfStudentsCount: any;
  userlist: any = []
  getStudentCountDetails() {

    let studentCounts = {
      "organizationId": this.localStorageData.organizationId,
      "groupId": this.localStorageData.groupId,
      "institutionId": this.localStorageData.institutionId,
      "departmentCode": this.departmentCode,
      "courseCode": this.courseCode,
      "year": this.year,
      "semester": this.semester,
      "section": this.section,
      "subjectCode": this.subjectCode,
      "academicYear": this.academicYear,
      "graduationType": this.graduationType
    }
    this.http.post(globals.SyllabusMaster.studentCountDetails, JSON.stringify(studentCounts), { headers: globals.HeaderValue1 }).subscribe(
      (data) => {
        if (data['error'] == false) {
          this.listOfStudents = data['result']
          this.listOfStudentsCount = data['count']
          this.userlist = [];
          for (let i = 0; i < this.listOfStudents.length; i++) {
            this.userlist.push(this.listOfStudents[i]['emailId']);
          }
        }

      })
  }

  isHidden: boolean = false;

  @HostListener('enterpictureinpicture')
  onEnterPictureInPicture() {
    this.isHidden = !this.isHidden;

    localStorage.setItem("videoInPictureInPicture", "yes")
    // this.el.nativeElement.style.display = 'none';
  }
  @HostListener('leavepictureinpicture')
  onLeavePictureInPicture() {
    this.isHidden = !this.isHidden;
    localStorage.removeItem("videoInPictureInPicture")
    // this.el.nativeElement.style.display = 'block';
  }

  // mcq tab finish button

  divBackgroundColor: string = 'rgba(88, 130, 193, 0.30)'
  onClickMCQFinish() {

    this.answerSubmit = true;
    for (let i = 0; i < this.mcqDetailsArray.length; i++) {
      if (this.mcqDetailsArray[i].answer.startsWith('option')) {
        this.mcqDetailsArray.forEach(question => {
          const matchedOption = question.options.find(option => option.id === question.answer);
          question.ansDesc = matchedOption ? matchedOption.name : null;
        });
      }
      let wrongAnswerSelected = false; // Initialize a flag to track if wrong answer is selected for this question
      for (let j = 0; j < this.mcqDetailsArray[i].options.length; j++) {
        this.mcqDetailsArray[i].options[j].bgcolour = '';
        if (this.mcqDetailsArray[i].options[j].id === this.mcqDetailsArray[i].answer) {
          this.mcqDetailsArray[i].options[j].bgcolour = 'rgba(5,251,243,255)'; // correct answer
        } else if (this.mcqDetailsArray[i].options[j].id === this.mcqDetailsArray[i].answerForSelect) {
          this.mcqDetailsArray[i].options[j].bgcolour = 'rgba(12,62,159,255)'; // wrong answer
        }
        if (this.mcqDetailsArray[i].options[j].name === this.mcqDetailsArray[i].answer) {
          this.mcqDetailsArray[i].options[j].bgcolour = 'rgba(5,251,243,255)'; // correct answer
        }
      }
      if (this.mcqDetailsArray[i].answerDescription) {
        if (this.mcqDetailsArray[i].answer.startsWith('option')) {
          if (this.mcqDetailsArray[i].ansDesc !== this.mcqDetailsArray[i].answerDescription) {
            this.mcqDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)';
          } else {
            this.mcqDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
          }
        } else {
          if (this.mcqDetailsArray[i].answer !== this.mcqDetailsArray[i].answerDescription) {
            this.mcqDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)';
          } else {
            this.mcqDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
          }
        }
        // if (this.mcqDetailsArray[i].answer !== this.mcqDetailsArray[i].answerDescription) {
        //   this.mcqDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)'
        // } else {
        //   this.mcqDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
        // }
      }
    }

  }

  // question tab confirm button

  selectedOptions: { [key: number]: string } = {};
  confirmFinish() {
    let mcqDetailsArray = this.mcqDetailsArray;

    // Flag to track if any object is missing the answerForSelect property
    let isMissingAnswer = false;

    // Iterate through the array to check each object
    for (let i = 0; i < mcqDetailsArray.length; i++) {
      if (!mcqDetailsArray[i].hasOwnProperty('answerForSelect')) {
        isMissingAnswer = true;
        break;
      }
    }
    // If any object is missing the answerForSelect property, show the popup
    if (isMissingAnswer) {
      Swal.fire({
        title: "Confirm",
        text: "It looks like you haven't completed all the MCQs.\n Are you sure you want to finish?",
        icon: 'info',
        showDenyButton: true,
        denyButtonText: 'Quit',
        confirmButtonText: `Finish`
      }).then((data) => {
        if (data.isConfirmed) {
          this.onClickMCQFinish()
        } else if (data.dismiss) {
          Swal.DismissReason.cancel
        }
      })
      return;
    } else {
      this.onClickMCQFinish()
    }
  }

  // mcq tab selected option

  answerSubmit: boolean = false;
  selectOption(questionId: number, optionId: string, answer: string) {
    for (let i = 0; i < this.mcqDetailsArray.length; i++) {
      if (this.mcqDetailsArray[i].id == questionId) {
        this.mcqDetailsArray[i].answerForSelect = optionId;
        this.mcqDetailsArray[i].answerDescription = answer;
      }
    }
  }

  // question tab selected option

  QuestionanswerSubmit: boolean = false
  selectQstOption(questionId: number, optionId: string, answer: string) {
    for (let i = 0; i < this.QuestionDetailsArray.length; i++) {
      if (this.QuestionDetailsArray[i].id == questionId) {
        this.QuestionDetailsArray[i].answerForSelect = optionId;
        this.QuestionDetailsArray[i].answerDescription = answer;
      }
    }
  }

  // question tab confirm button

  selectedQuestionOptions: { [key: number]: string } = {};
  confirmQuestionFinish() {
    let QuestionDetailsArray = this.QuestionDetailsArray;

    // Flag to track if any object is missing the answerForSelect property
    let isMissingAnswer = false;

    // Iterate through the array to check each object
    for (let i = 0; i < QuestionDetailsArray.length; i++) {
      if (!QuestionDetailsArray[i].hasOwnProperty('answerForSelect')) {
        isMissingAnswer = true;
        break;
      }
    }
    // If any object is missing the answerForSelect property, show the popup
    if (isMissingAnswer) {
      Swal.fire({
        title: "Confirm",
        text: "It looks like you haven't completed all the Questions.\n Are you sure you want to finish?",
        icon: 'info',
        showDenyButton: true,
        denyButtonText: 'Quit',
        confirmButtonText: `Finish`
      }).then((data) => {
        if (data.isConfirmed) {
          this.onClickQuestionFinish()
        } else if (data.dismiss) {
          Swal.DismissReason.cancel
        }
      })
      return;
    } else {
      this.onClickQuestionFinish()
    }
  }

  // question tab finish button

  onClickQuestionFinish() {
    this.QuestionanswerSubmit = true;
    for (let i = 0; i < this.QuestionDetailsArray.length; i++) {

      if (this.QuestionDetailsArray[i].answer.startsWith('option')) {
        this.QuestionDetailsArray.forEach(question => {
          const matchedOption = question.options.find(option => option.id === question.answer);
          question.ansDesc = matchedOption ? matchedOption.name : null;
        });
      }
      let wrongAnswerSelected = false; // Initialize a flag to track if wrong answer is selected for this question
      for (let j = 0; j < this.QuestionDetailsArray[i].options.length; j++) {
        this.QuestionDetailsArray[i].options[j].bgcolour = '';
        if (this.QuestionDetailsArray[i].options[j].id === this.QuestionDetailsArray[i].answer) {
          this.QuestionDetailsArray[i].options[j].bgcolour = 'rgba(5,251,243,255)'; // correct answer
        } else if (this.QuestionDetailsArray[i].options[j].id === this.QuestionDetailsArray[i].answerForSelect) {
          this.QuestionDetailsArray[i].options[j].bgcolour = 'rgba(12,62,159,255)'; // wrong answer
        }
        if (this.QuestionDetailsArray[i].options[j].name === this.QuestionDetailsArray[i].answer) {
          this.QuestionDetailsArray[i].options[j].bgcolour = 'rgba(5,251,243,255)'; // correct answer
        }
      }

      if (this.QuestionDetailsArray[i].answerDescription) {
        if (this.QuestionDetailsArray[i].answer.startsWith('option')) {
          if (this.QuestionDetailsArray[i].ansDesc !== this.QuestionDetailsArray[i].answerDescription) {
            this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)';
          } else {
            this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
          }
        } else {
          if (this.QuestionDetailsArray[i].answer !== this.QuestionDetailsArray[i].answerDescription) {
            this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)';
          } else {
            this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
          }
        }

        // if ((this.QuestionDetailsArray[i].ansDesc) !== this.QuestionDetailsArray[i].answerDescription) {
        //   this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)'
        // } else {
        //   this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
        // }

        // if (this.QuestionDetailsArray[i].answer !== this.QuestionDetailsArray[i].answerDescription) {
        //   this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(155,185,230,255)'
        // } else {
        //   this.QuestionDetailsArray[i].divBackgroundColor = 'rgba(88, 130, 193, 0.30)';
        // }
      }
    }
  }

  toggleRemarks(question: any) {
    question.expanded = !question.expanded;
  }

  getShortRemarks(remarks: string): string {
    return remarks.split(' ').slice(0, 10).join(' ') + '...';
  }

  showReadButtons(question: any): boolean {
    const remarksHasImage = !!question.remarksImage; // Check if remarksImage exists
    const remarksIsLong = question.remarks.split(' ').length > 10; // Check if remarks is long
    return remarksHasImage || remarksIsLong; // Show button if either condition is true
  }

  onClick() {
    window.open('assets/images/ertert.pptx')
  }
  OnClickChrome() {
    this.saveCurrentTime();
    this.togglePiP()
    const newTab = window.open('', '_blank');
    newTab.focus();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 1;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false;
    // this.deleteDecrptedVideo()
    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  /**
   * video to playin picture in picture
   */

  togglePiP() {
    if (this.videoTab == 1 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 0) {
      const video: HTMLVideoElement = this.videoPlayer.nativeElement;
      if (video) {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture();
        } else {
          video.requestPictureInPicture();
        }
      }
    }
    if (this.videoTab == 0 && this.clinicalVideoTab == 1 && this.disscetionVideoTab == 0) {
      const videoNew: HTMLVideoElement = this.clinicalVideoPlayer.nativeElement;
      if (videoNew) {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture();
        } else {
          videoNew.requestPictureInPicture();
        }
      }
    }
    if (this.videoTab == 0 && this.clinicalVideoTab == 0 && this.disscetionVideoTab == 1) {
      const videoNew1: HTMLVideoElement = this.dissectionVideoPlayer.nativeElement;
      if (videoNew1) {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture();
        } else {
          videoNew1.requestPictureInPicture();
        }
      }
    }



  }

  selectedRadioId: string | null = null;

  onRadioChange(radioId: string) {
    this.selectedRadioId = radioId;
  }

  videoTab: any = 1; clinicalVideoTab: any = 0; disscetionVideoTab: any = 0; mcqTab: any = 0; PPTTab: any = 0; notesTab: any = 0; questionTab: any = 0
  whiteBoardTab: any = 0; chromeTab: any = 0; browseDTTab: any = 0; annotationTab: any = 0; selectedTabBackground: any = "Url('assets/images/Group 1000002614.png')";
  onClickVideoTab() {
    this.saveCurrentTime();
    this.videoTab = 1;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false;
    // if (this.videoListArray && !this.VideoClicked) {
    //   this.onClickVideo(this.videoListArray[0])
    //   this.VideoClicked = true;
    // }
    this.selectedTabBackground = "url('assets/images/Group 1000002614.png')";
    // this.videoElement.nativeElement.play();
    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  onClickClinicalVideoTab() {
    this.saveCurrentTime();
    this.clinicalVideoTab = 1;
    this.showimage = 0
    this.videoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false;
    this.selectedTabBackground = "url('assets/images/Group 1000002624.png')";
    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
    // console.log(this.clinicalVideoListArray, "this.f")
    // for (let j = 0; j < this.ContentDetailsArray.length; j++) {
    //   if (videoPath.videoContentNew == this.ContentDetailsArray[j].videoPart) {
    //     tempDecryptedVideoPath = this.ContentDetailsArray[j].videoPart + ".encrypted"
    //   }
    // }

    // clinical img
    // for (let j = 0; j < this.topicDetailsArraylist.length; j++) {
    //   if (this.clinicalVideoListArray) {
    //     for (let i = 0; i < this.clinicalVideoListArray.length; i++) {

    //       if (this.getFilenameWithoutExtension(this.clinicalVideoListArray[i].documentName) == this.extractLastSentenceBeforeDot(this.topicDetailsArraylist[j])) {
    //         this.clinicalVideoListArray[i].imagePath = this.getVideoPathWithHost(this.topicDetailsArraylist[j])
    //       }
    //       if (Array.isArray(this.clinicalVideoListArray) && this.clinicalVideoListArray.length > 0) {
    //         // Filter out any empty records
    //         const validImages = this.clinicalVideoListArray.filter(item => item.imagePath);

    //         // Transform to the format required by NgxGalleryImage
    //         this.galleryImages = validImages.map(item => ({
    //           small: item.imagePath,
    //           medium: item.imagePath,
    //           big: item.imagePath
    //         }));
    //         // Trigger change detection
    //         this.cdr.detectChanges();

    //       }
    //     }
    //   }
    // }
  }

  // Example method to get the filename without extension
  getFilenameWithoutExtension(filename: string): string {
    const index = filename.lastIndexOf('.');
    if (index > 0) {
      return filename.substring(0, index);
    }
    return filename;
  }

  onClickDissectionVideoTab() {
    console.log("onClickDissectionVideoTab");
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 1;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false;
    // if (this.dissectionVideo) {
    //   this.onClickDissectionVideo(this.dissectionVideo[0])
    // }
    this.selectedTabBackground = "url('assets/images/Group 1000002614.png')";

    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  onClickMCQTab() {
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 1;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false
    // this.deleteDecrptedVideo()
    this.selectedTabBackground = "url('assets/images/Group 1000002615.png')";
    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }


  onClickQuestionTab() {
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 1;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false
    // this.deleteDecrptedVideo()
    this.selectedTabBackground = "url('assets/images/Group 1000002615.png')";
    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  onClickPPTTab() {
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 1;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false;
    // this.deleteDecrptedVideo()
    this.selectedTabBackground = "url('assets/images/Group 1000002623.png')";


    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  PPTdocumentPath: any
  onClickPPT(data) {
    this.PPTdocumentPath = data.documentPath;
    this.url = `https://view.officeapps.live.com/op/embed.aspx?src=` + `${data.documentPath}`;

  }

  onClickbrowse(data) {

    this.url = `https://view.officeapps.live.com/op/embed.aspx?src=` + `${data.documentPath}`;
    // https://view.officeapps.live.com/op/embed.aspx?src=https://test.vykohms.com//lms-dev-video//SUB0001pt0001/Alcoholic liver disease.pptx

    this.urlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.url);
  }

  onClickNotesTab() {
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 1;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false;
    // this.deleteDecrptedVideo()
    this.selectedTabBackground = "url('assets/images/Group 1000002623.png')";
    // for (let i = 0; i < this.topicDetailsArraylist.length; i++) {
    //   if (this.notesArrayDetails) {
    //     for (let k = 0; k < this.notesArrayDetails.length; k++) {
    //       const fileName = this.topicDetailsArraylist[i].split('\\').pop();
    //       if (this.notesArrayDetails[k].contentType = "CNTT0004") {
    //         if (this.notesArrayDetails[k].documentName == fileName) {
    //           this.fetchPdfClinicalCase(fileName, this.topicDetailsArraylist[0].substring(0, this.topicDetailsArraylist[0].lastIndexOf('\\') + 1))
    //           // this.fetchPdfClinicalCase("final admission record report.pdf", "D:/VIDEO/SUB00010ET01/")
    //         }
    //       }
    //     }
    //   }
    // }

    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  onClickWhiteBoardTab() {
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 1;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 0;
    // this.deleteDecrptedVideo()
    this.selectedTabBackground = "url('assets/images/Group 1000002623.png')";

    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }

  onClickAnnotationTab() {
    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 0;
    this.annotationTab = 1;
    this.getYear();
    this.isWhiteBoardActive = false;
    // this.deleteDecrptedVideo()
    this.selectedTabBackground = "url('assets/images/Group 1000002624.png')";
    const annotatedImages = JSON.parse(localStorage.getItem("Annotatedimages")) || [];
    const homeAnnotatedImages = JSON.parse(localStorage.getItem("homeAnnotatedimages")) || [];
    const canvasImage = JSON.parse(localStorage.getItem("canvasImage")) || [];

    // Concatenate the arrays
    this.imagesArray = annotatedImages.concat(homeAnnotatedImages, canvasImage);
    this.imagesArray = [
      ... (this.screenshotService.getScreenshots()),
      ...this.imagesArray
    ]

    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }
  // Helper to close
  closeFile() {
    this.notesPathNewN = null;
    this.pptUrl_new = null;
  }
  onFileSelectedPDF_PPT(event: Event) {
    console.log(this.notesPathNewN);
    const input = event.target as HTMLInputElement;
    const file = input.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    const ext = file.name.split('.').pop()?.toLowerCase();

    if (this.notesPathNewN || this.pptUrl_new) {
      alert("A file is already open. Please close it before opening another one.");
      // Reset the input value so the same file can be re-selected if needed
      input.value = '';
      return;
    }

    if (ext === 'pdf') {
      this.onFileSelected(event)
      this.pptUrl_new = null;
    }
    else if (ext === 'ppt' || ext === 'pptx') {
      this.onFileSelectedPPT(event)
      this.notesPathNewN = null;
    }

  }
  notesPathNewN: string | undefined;

  onFileSelected(event: Event) {
    console.log("onFileSelected")
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0]; // The selected PDF
      const objectURL = URL.createObjectURL(file);
      this.notesPathNewN = objectURL; // Same as with server blob
    }
  }
  pptUrl_new: SafeResourceUrl | null = null;

  onFileSelectedPPT(event: any) {
    console.log("onFileSelectedPPT")
    const file: File = event.target.files[0];
    if (file) {
      // Step 1: upload file to backend
      // Example: POST to /api/upload, which returns the hosted URL
      if (file) {
        const selectedFile = file;

        // Create a new FormData object
        const formData: FormData = new FormData();
        formData.append("file", selectedFile);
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
              this.toastr.success('File Uploaded Successfully');
              console.log("File URL from backend:", responseData);
              this.spinner.hide();
              console.log(responseData.officeViewerUrl);
              // Build Office embed URL
              const officeUrl = 'https://view.officeapps.live.com/op/embed.aspx?src='
                + encodeURIComponent(responseData.fileUrl);
              setTimeout(() => {
                this.pptUrl_new = this.sanitizer.bypassSecurityTrustResourceUrl(responseData.officeViewerUrl);
              }, 3000);

              // this.pptUrl = encodeURIComponent(location.origin + responseData.filePath);
              // console.log("Office URL: ", "https://view.officeapps.live.com/op/embed.aspx?src=" + this.pptUrl);
              //this.pptUrl = encodeURIComponent(xhr.response.filePath);

            } else {
              // File upload failed
              this.spinner.hide();
              this.toastr.error('File Upload Failed, Please Retry Again.');
            }
          }
        };
        // Open the connection and send the FormData with the file
        xhr.open('POST', globals.SyllabusMaster.contentEncryptData_ppt, true);
        xhr.send(formData);
      }

    }
  }

  DocFileArray: any = []; fileDetails: any = {}; imageUrls: any; fileData: any;
  onFileChange(event) {
    const file = event.target.files[0];

    if (file) {
      const fileType = file.type;
      const reader = new FileReader();
      reader.onload = async (e: any) => {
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
          pdfIframe.src = e.target.result + '#zoom=150'; // Set zoom level to 150%;
          pdfIframe.width = '100%';
          pdfIframe.height = '780px'; // Adjust height as needed
          documentContainer.innerHTML = '';
          documentContainer.appendChild(pdfIframe);
        } else if (fileType.startsWith('video')) {
          // For video files, display in a video tag
          const video = document.createElement('video');
          video.src = e.target.result;
          video.style.width = '100%'; // Set the width of the video player
          video.style.height = '120%'; // Set the height of the video player
          video.style.marginTop = '-4%'; // Set the marginTop of the video player
          video.controls = true; // Enable player controls
          documentContainer.innerHTML = '';
          documentContainer.appendChild(video);
        } else if (fileType === 'application/vnd.ms-powerpoint' || fileType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation') {
          // For PowerPoint files, display in an iframe
          const pptIframe = document.createElement('iframe');
          // Assuming e.target.result contains the URL to the PowerPoint file
          pptIframe.src = e.target.result + '&inline=true'; // Adding a query parameter to the URL
          pptIframe.width = '100%';
          pptIframe.height = '700px'; // Adjust height as needed
          documentContainer.innerHTML = '';
          documentContainer.appendChild(pptIframe);


          // const pptIframe: HTMLIFrameElement = document.createElement('iframe');
          // pptIframe.src = URL.createObjectURL(file);
          // pptIframe.width = '100%';
          // pptIframe.height = '700px'; // Adjust height as needed
          // this.documentsContainer.nativeElement.innerHTML = '';
          // this.documentsContainer.nativeElement.appendChild(pptIframe);

        } else if (fileType === 'application/msword' || fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {

          // Create an iframe element for displaying the Word document
          const wordIframe = document.createElement('iframe');

          // Set the iframe source to the file data URL
          wordIframe.src = e.target.result;

          // Set the iframe dimensions
          wordIframe.width = '100%';
          wordIframe.height = '700px'; // Adjust height as needed

          // Clear the document container and append the iframe
          documentContainer.innerHTML = '';
          documentContainer.appendChild(wordIframe);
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
            // Display an error message or handle the error accordingly
          }

        } else if (fileType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation' ||
          fileType === 'application/msword' ||
          fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          // For PowerPoint (PPT) and Word (DOC/DOCX) files, display using Office Web Viewer
          const officeViewerUrl = 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(e.target.result);
          const officeIframe = document.createElement('iframe');
          officeIframe.src = officeViewerUrl;
          officeIframe.width = '100%';
          officeIframe.height = '700px'; // Adjust height as needed
          documentContainer.innerHTML = '';
          documentContainer.appendChild(officeIframe);
        }
        else {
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

  onClickBrowseDTFile() {

    this.saveCurrentTime();
    this.videoTab = 0;
    this.clinicalVideoTab = 0;
    this.disscetionVideoTab = 0;
    this.mcqTab = 0;
    this.questionTab = 0;
    this.PPTTab = 0;
    this.notesTab = 0;
    this.whiteBoardTab = 0;
    this.chromeTab = 0;
    this.browseDTTab = 1;
    this.annotationTab = 0;
    this.isWhiteBoardActive = false
    // this.deleteDecrptedVideo()
    setTimeout(() => {
      const fileInput = document.getElementById('fileInput');
      // Trigger click event on the file input
      fileInput.click();
      this.selectedTabBackground = "url('assets/images/Group 1000002609.png')";
    })

    setTimeout(() => {
      this.restoreCurrentTime();
    }, 100); // Ensure the video element is ready
  }


  tempAllAnnotatedImage: any = []; imageDataJSON: any = []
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
        this.screenshotUrl = ''
        // if (!confirm("Do you want to discard changes?")) {
        //   event.preventDefault();
        // }
      });
      markerArea.addEventListener("render", (event) => {
        target.src = event.dataUrl;
        let temp = {
          image: event.dataUrl,
          selected: false,
        }

        this.tempAllAnnotatedImage.push(temp)
        console.log(this.tempAllAnnotatedImage)
        // Convert the array to a JSON string
        var imageDataJSON = JSON.stringify(this.tempAllAnnotatedImage);
        // Store the JSON string in local storage
        localStorage.setItem('Annotatedimages', imageDataJSON);
        const annotatedImages = JSON.parse(localStorage.getItem("Annotatedimages")) || [];
        const homeAnnotatedImages = JSON.parse(localStorage.getItem("homeAnnotatedimages")) || [];

        // Concatenate the arrays
        this.imagesArray = annotatedImages.concat(homeAnnotatedImages);
        this.screenshotUrl = ''
        // save the state of MarkerArea
        // maState = event.state;
        console.log("IsPreviouslyFullScreen onClickImage ", this.IsPreviouslyFullScreen);
        if (this.IsPreviouslyFullScreen) {
          this.toggleNormalscreen();
          this.IsPreviouslyFullScreen = false;
        }

      });
      markerArea.show();
    } else {
      // console.error("Target element is undefined.");
    }

    // const target = this.el.nativeElement.querySelector('#myImageElementId');
    // this.markerService.showMarkerArea(target);
  }

  ngAfterViewInit() {
    // Add a delay to ensure the PDF viewer component is initialized
    setTimeout(() => {
      this.takeScreenshot();
    }, 1000); // Adjust the delay time as needed
    if (this.clinicalVideoListArray) {

      this.isZoomedArray = new Array(this.clinicalVideoListArray.length).fill(false);
    }

  }

  takeScreenshot() {

    const pdfViewerElement = document.querySelector('pdf-viewer') as HTMLElement;

    if (!pdfViewerElement) {
      // console.error('PDF viewer element not found or not initialized.');
      return;
    }

    html2canvas(pdfViewerElement).then(canvas => {
      // Convert canvas to base64 image
      const imageData = canvas.toDataURL('image/png');
      // Create a new window to display the screenshot
      // const screenshotWindow = window.open();
      // screenshotWindow.document.write('<img src="' + imageData + '" alt="Screenshot">');
    }).catch(error => {
      // console.error('Error capturing screenshot:', error);
    });

  }

  checkStatus(e, data) {

  }

  toggleSelection(image: any): void {
    image.selected = !image.selected;

  }

  isSelected(image: any): boolean {
    return image.selected;
  }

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
          this.yearList = data['result'];
        }
      }
    )
  }

  studentslist1 = [
    // "ramya.j@dalvkot.com",
    "raksha@dalvkot.com",
  ]
  studentslist2 = [
    "rakshabalakrishnanayak@gmail.com",
    // "dk.sreekar@dalvkot.com",
    // "kiran@vinformax.com",
  ]
  onClickSendAnnotations() {
    if (!this.year) {
      this.toastr.warning('Please select Year');
      return;
    }
    Swal.fire({
      // title: "data['message']",
      // icon: 'warning',
      text: "Are you sure you want to send to",
      showCancelButton: true,
      confirmButtonText: "Yes",
      cancelButtonText: "Cancel",
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        // User pressed 'Yes' 
        let temp
        console.log(globals.fetchDataFromLocalStore());
        let mailid = localStorage.getItem('MAILID');
        console.log(this.imagesArray);
        console.log(this.tempAllAnnotatedImage)
        temp = {
          File: this.imagesArray.filter(image => image.selected === true),
          studentEmail: this.studentslist1,
          sendermail: mailid,
          sendername: this.localStorageData.displayName,
          SubjectDetails: this.subjectDetails,
          year: this.year
        }

        // if (this.year == "CLS0001") {
        //   temp = {
        //     File: this.tempAllAnnotatedImage.filter(image => image.selected === true),
        //     studentEmail: this.studentslist1
        //   }
        // } else if (this.year == "CLS0003") {
        //   temp = {
        //     File: this.tempAllAnnotatedImage.filter(image => image.selected === true),
        //     studentEmail: this.studentslist2
        //   }
        // }
        console.log(temp)
        this.http.post(globals.SyllabusMaster.sendEmailToStudents, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            if (data['error'] == false) {
              Swal.fire({
                title: data['result'],
                icon: 'success'
              })
            }
            else {
              Swal.fire({
                text: data['result'],
                icon: 'error'
              })
            }
          }
        )
      }
      else if (result.dismiss === Swal.DismissReason.cancel) {

        // User pressed 'Cancel' or closed the modal
        // You can handle this case if needed
      }
    });
  }

  containerShow: boolean = false; notesPath: any; notesPathNew: any;
  onClickPerticularNotes(data) {
    this.notesPathNew = data.documentPath;
    this.notesPath = data.documentPath.split('/').pop();
    if (this.notesPath.endsWith('.docx')) {
      this.containerShow = false
      this.notesUrl = `https://view.officeapps.live.com/op/embed.aspx?src=` + `${data.documentPath}`;

      this.notesUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(this.notesUrl);
    } else {
      this.containerShow = true
    }
  }

  chapterTimestamps: number[] = [80, 110, 150, 250, 350]; // Assuming timestamps are in seconds
  chapterTimeStamps: { title: string, startTime: number, minutes: string }[] = [
    { title: 'Chapter 1', startTime: 80, minutes: "1:20" },
    { title: 'Chapter 2', startTime: 110, minutes: "1:50" },
    { title: 'Chapter 3', startTime: 150, minutes: "2:30" },
    { title: 'Chapter 4', startTime: 250, minutes: "4:10" },
    { title: 'Chapter 5', startTime: 420, minutes: "5:50" },
    { title: 'Chapter 6', startTime: 530, minutes: "5:50" },
    { title: 'Chapter 7', startTime: 600, minutes: "5:50" },
    // Add more chapters as needed
  ];
  seekToTimestamp(timestamp: number) {
    const videoPlayer = this.videoPlayer.nativeElement;
    videoPlayer.currentTime = timestamp;
  }

  seekToTimestampDissection(timestamp: number) {
    const dissectionVideoPlayer = this.dissectionVideoPlayer.nativeElement;
    dissectionVideoPlayer.currentTime = timestamp;
  }

  showTimestamps: boolean = false; videoCSSClass: String = "col-lg-12 col-xl-12 col-md-12 col-sm-12 col-xs-12";
  toggleTimestamps() {
    this.showTimestamps = !this.showTimestamps;
    if (this.showTimestamps == false) {
      this.videoCSSClass = "col-lg-12 col-xl-12 col-md-12 col-sm-12 col-xs-12"
    } else {
      this.videoCSSClass = "col-lg-10 col-xl-10 col-md-10 col-sm-12 col-xs-12"
    }
  }

  showimage: number = 0
  iValue: number
  imgData: any
  getimage(chapter, i) {
    this.showimage = 1
    this.imgData = chapter
    this.iValue = i
  }

  isZoomedArray: boolean[] = [];
  pos = { top: 0, left: 0, x: 0, y: 0 };

  @ViewChildren('container') containers: QueryList<ElementRef>;
  @ViewChildren('img') images: QueryList<ElementRef>;

  onClickClinicalImage(event: MouseEvent, index: number): void {
    this.isZoomedArray[index] = !this.isZoomedArray[index];
    const container = this.containers.toArray()[index];
    const img = this.images.toArray()[index];
    if (this.isZoomedArray[index]) {
      container.nativeElement.style.overflow = 'hidden';
      img.nativeElement.style.width = '200%';
      img.nativeElement.style.cursor = 'zoom-out';
      const rect = container.nativeElement.getBoundingClientRect();
      const offsetX = event.clientX - rect.left;
      const offsetY = event.clientY - rect.top;
      img.nativeElement.style.left = `-${offsetX}px`;
      img.nativeElement.style.top = `-${offsetY}px`;
    } else {
      container.nativeElement.style.overflow = 'hidden';
      img.nativeElement.style.width = '100%';
      img.nativeElement.style.cursor = 'zoom-in';
      img.nativeElement.style.left = '0';
      img.nativeElement.style.top = '0';
    }
  }
  // ngAfterViewInit() {
  //   // Initialize isZoomedArray based on the number of images
  // }

  @ViewChild('container') 'container': ElementRef;
  @ViewChild('img') 'img': ElementRef;
  onMouseDown(e) {
    this.pos = {
      // The current scroll
      left: this.container.nativeElement.scrollLeft,
      top: this.container.nativeElement.scrollTop,
      // Get the current mouse position
      x: e.clientX,
      y: e.clientY,
    };
  }

  mouseMoveHandler(e) {
    // How far the mouse has been moved
    const dx = (e.clientX - this.pos.x) * 2;
    const dy = (e.clientY - this.pos.y) * 3;

    // Scroll the element
    this.container.nativeElement.scrollTop = this.pos.top - dy;
    this.container.nativeElement.scrollLeft = this.pos.left - dx;
  }

  onLeave() {
    this.container.nativeElement.style.overflow = 'hidden';
    this.img.nativeElement.style.transform = 'scale(1)';
    this.img.nativeElement.style.cursor = 'zoom-in';
  }

  skip(seconds: number, event: MouseEvent): void {
    const video: HTMLVideoElement = this.videoPlayer.nativeElement;
    const controlHeight = 30; // Adjust this value based on the height of your video controls

    // Check if the click occurred in the bottom control area
    const clickY = event.offsetY;
    const videoHeight = video.clientHeight;

    if (clickY < videoHeight - controlHeight) {
      video.currentTime += seconds;
    }
  }


  @ViewChild('progressBar', { static: false }) progressBar: ElementRef<HTMLDivElement>;

  captureFrame(video: HTMLVideoElement): string {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
    return canvas.toDataURL(); // Convert frame to base64 URL
  }

  @ViewChild('hiddenVideo') hiddenVideo: ElementRef<HTMLVideoElement>;
  showPreview: boolean = false;
  previewTop: number = 0;
  previewLeft: number = 0;
  previewThumbnailDataURL: string;

  onMouseMove(event: MouseEvent): void {
    if (!this.videoPlayer || !this.videoPlayer.nativeElement || !this.hiddenVideo || !this.hiddenVideo.nativeElement) {
      return;
    }

    const video: HTMLVideoElement = this.videoPlayer.nativeElement;
    const hiddenVideo: HTMLVideoElement = this.hiddenVideo.nativeElement;
    const rect = video.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const videoDuration = video.duration;
    const videoWidth = rect.width;

    const time = (x / videoWidth) * videoDuration;

    this.showPreview = true;
    this.previewTop = event.clientY - rect.top - 100; // Adjust as needed
    this.previewLeft = event.clientX - rect.left - 60; // Adjust as needed

    // hiddenVideo.currentTime = time;
    this.previewThumbnailDataURL = this.captureFrame(hiddenVideo);
  }

  onClickbar(event: MouseEvent): void {
    if (!this.videoPlayer || !this.videoPlayer.nativeElement) {
      return;
    }

    const video: HTMLVideoElement = this.videoPlayer.nativeElement;
    const rect = video.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const videoDuration = video.duration;
    const videoWidth = rect.width;

    const time = (x / videoWidth) * videoDuration;

    video.currentTime = time; // Set the video time to the clicked position
  }

  hidePreview(): void {
    this.showPreview = false;
  }

  onClickPerticular(data) {
    for (let i = 0; i < this.topicDetailsArraylist.length; i++) {
      if (this.PdfArrayDetails) {
        console.log(this.PdfArrayDetails, "this.PdfArrayDetails")
        for (let k = 0; k < this.PdfArrayDetails.length; k++) {
          const fileName = this.topicDetailsArraylist[i].split('\\').pop();
          if (this.PdfArrayDetails[k].contentType = "CNTT0003") {
            if (data.documentName == fileName) {
              this.fetchPdfNotes(fileName, this.topicDetailsArraylist[0].substring(0, this.topicDetailsArraylist[0].lastIndexOf('\\') + 1))
            }
          }
        }
      }
    }
  }

  onClickPerticularPDF(data) {
    for (let i = 0; i < this.topicDetailsArraylist.length; i++) {
      if (this.notesArrayDetails) {
        for (let k = 0; k < this.notesArrayDetails.length; k++) {
          const fileName = this.topicDetailsArraylist[i].split('\\').pop();
          if (this.notesArrayDetails[k].contentType = "CNTT0004") {
            if (data.documentName == fileName) {
              this.fetchPdfClinicalCase(fileName, this.topicDetailsArraylist[0].substring(0, this.topicDetailsArraylist[0].lastIndexOf('\\') + 1))
            }
          }
        }
      }
    }
  }

  toggleFullscreen() {
    const vidCont = document.getElementById('vid-cont');
    console.log("toggleFullscreen")
    console.log(vidCont)
    if (!document.fullscreenElement) {
      vidCont?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }
  toggleNormalscreen() {
    console.log("toggleNormalscreen")
    const vidCont = document.getElementById('vid-cont');
    console.log(vidCont)
    if (document.fullscreenElement) {
      //vidCont?.requestFullscreen();
      document.exitFullscreen();
    } else {
      vidCont?.requestFullscreen();
      //document.exitFullscreen();
    }
  }
  clickCount = 0;
  clickTimer = null;
  handleVideoClick(e: MouseEvent) {

    console.log(this.clickCount)
    this.clickCount++;
    if (this.clickCount === 1) {
      // Start a timer to detect double-click
      this.clickTimer = setTimeout(() => {
        this.clickCount = 0; // Reset after timeout
      }, 300); // 300ms is a typical double-click threshold
    } else if (this.clickCount === 2) {
      clearTimeout(this.clickTimer);
      this.clickCount = 0;
      console.log("Double-click detected, preventing default fullscreen");
      e.preventDefault(); // Try to prevent default
      e.stopPropagation(); // Stop event bubbling
      // Add your custom double-click behavior here
      this.toggleFullscreen();
    }
  }
}