import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VideoProcessingService } from '../../../video-processing-service';
import { MarkerService } from '../../../marker.service';
import { HttpClient } from '@angular/common/http';
import * as globals from '../../../global'


@Component({
  selector: 'app-user-creation',
  templateUrl: './user-creation.component.html',
  styleUrls: ['./user-creation.component.scss']
})
export class UserCreationComponent {

  /**
   * system codes
   *
   * author = Pooja
   *
   * 04-12-2023
   */
  @ViewChild('videoElement') videoElement: ElementRef;

  courceDetailForm: FormGroup;
  academicYear: any;
  course: any;
  class: any;
  semester: number;
  section: string;
  subject: any;
  selectedCar: any;
  chapter: any;
  taluk: any;
  district: any;
  state: any;
  country: any;
  public thumbnailData: string;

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

  chapters: any = [];
  // chapters = [
  //   { id: 1, name: 'Glycolysis' },
  //   { id: 2, name: 'Biology' },
  //   { id: 3, name: 'Chemistry' },
  //   { id: 4, name: 'Maths' },
  //   { id: 5, name: 'English' },
  //   { id: 6, name: 'Hindi' },
  //   // { id: 6, name: 'Range Rovar' },
  //   // { id: 7, name: 'Polo' },
  //   // { id: 8, name: 'Kia' },
  //   // { id: 9, name: 'Maruthi' },
  // ];

  // chapter = [
  //   {

  //   }
  // ]

  constructor(private http: HttpClient, private fb: FormBuilder, private videoService: VideoProcessingService, private markerService: MarkerService, private el: ElementRef) {

    this.courceDetailForm = fb.group({
      academicYear: [0, Validators.required],
      course: [0, Validators.required],
      class: [0, Validators.required],
      semester: [0, Validators.required],
      section: [0, Validators.required],
      subject: [0, Validators.required],
      chapter: [0, Validators.required],
    })
  }

  // ngOnInit() {
  //   this.genderlist()
  ngOnInit(): void {
    this.getTopics()
    this.getUserIP(function (ip) {
    });
  }

  getTopics() {
    this.http.post(globals.SyllabusMaster.getContent, JSON.stringify({}), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.chapter = [];
        // if (data['error'] == false) {
        // this.chapters = data['result'];
        for (let i = 0; i < data['result'].length; i++) {
          let temp = {
            name: data['result'][i]
          }
          this.chapters.push(temp)
        }
        // }
      })
  }

  videoPath: any;
  onClickVideo(video) {
    const fileName = video.split('\\').pop();  // assuming video path is separated by '\'
    let videoObj = {
      filePath: fileName
    }


    this.http.post(globals.SyllabusMaster.getvideo, JSON.stringify(videoObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        // this.chapter = [];
        // // if (data['error'] == false) {
        // // this.chapters = data['result'];
        // for (let i = 0; i < data['result'].length; i++) {
        //   let temp = {
        //     name: data['result'][i]
        //   }
        //   this.chapters.push(temp)
        // }
        // }
      })
    this.videoPath = '';
    if (this.videoPlayer && this.videoPlayer.nativeElement instanceof HTMLVideoElement) {
      const videoElement: HTMLVideoElement = this.videoPlayer.nativeElement;
      videoElement.pause();
      videoElement.load()
    }
    this.videoPath = video;
  }
  preventContextMenu(event: Event): void {
    event.preventDefault();
  }

  add() {
    this.videoService
      .promptForVideo()
      .then((videoFile) => {
        return this.videoService.generateThumbnail(videoFile);
      })
      .then((thumbnailData) => {
        this.thumbnailData = thumbnailData;
      });
  }

  onSubmitCourse(value: any) {
    throw new Error('Function not implemented.');
  }

  onClickIImage() {
    const target = this.el.nativeElement.querySelector('#myImageElementId');
    this.markerService.showMarkerArea(target);
  }

  postOfficeArray = [];
  talukAppCode: string;
  districtAppCode: string;
  stateAppCode: string;
  countryAppCode: string;
  onChangePincode(pincode) {
    if (pincode) {
      let pincodeObject = {
        "organizationId": 1,
        "groupId": 1,
        "institutionId": 1,
        "pinCode": pincode.target.value ? pincode.target.value : pincode
      }
      this.http
        .post(
          globals.InstitutionStructure.getPincodeDetails,
          JSON.stringify(pincodeObject),
          { headers: globals.HeaderValue1 }
        )
        .subscribe((data) => {
          if (data['error'] == false) {
            this.postOfficeArray = data['result'];
            this.taluk = this.postOfficeArray[0].thaluk;
            this.talukAppCode = this.postOfficeArray[0].talukCodeId;
            this.district = this.postOfficeArray[0].district;
            this.districtAppCode = this.postOfficeArray[0].districtCodeId;
            this.state = this.postOfficeArray[0].state;
            this.stateAppCode = this.postOfficeArray[0].stateCodeId;
            this.country = this.postOfficeArray[0].country;
            this.countryAppCode = this.postOfficeArray[0].countryCodeId;
          }
        })
    }
  }

  /**
   * removing tutour link line items
   * @param i 
   */
  screenshotUrl: string | undefined;
  @ViewChild('videoPlayer') videoPlayer!: ElementRef;

  onClickScreenshot() {
    // let urlToOpen = "exmple.html"
    // window.open(urlToOpen, "_blank");
    // const video: HTMLVideoElement = this.videoElement.nativeElement;

    // // Use the video's current frame for the screenshot
    // const canvas = document.createElement('canvas');
    // canvas.width = video.videoWidth;
    // canvas.height = video.videoHeight;
    // const ctx = canvas.getContext('2d');
    // ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    // // Convert the canvas to a data URL
    // const dataUrl = canvas.toDataURL('image/png');

    // // Create a download link and trigger the download
    // const downloadLink = document.createElement('a');
    // downloadLink.href = dataUrl;
    // downloadLink.download = 'screenshot.png';
    // downloadLink.clic  k();
    const video = this.videoPlayer.nativeElement;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d')!;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    this.screenshotUrl = canvas.toDataURL();
    const userPreferences = {
      image: this.screenshotUrl,
    };
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
    window.open('/course/image-annotate', '_blank');
    // const screenshotData = canvas.toDataURL();
    // this.openNewWindow(screenshotData);
    // this.http.post<{ success: boolean, filePath: string }>('/save-screenshot', { screenshotData })
    //   .subscribe(response => {
    //     if (response.success) {
    //       alert(`Screenshot saved successfully at: ${response.filePath}`);
    //     } else {
    //       alert('Failed to save the screenshot.');
    //     }
    //   });
    // import('html2canvas').then(html2canvas => {
    //   html2canvas.default(document.body).then(canvas => {
    //     // Convert the canvas to a data URL
    //     this.screenshotUrl = canvas.toDataURL();
    //   });
    // });
  }

  openNewWindow(screenshotDataUrl: string) {
    const newWindow = window.open();
    newWindow.document.write('<img src="' + screenshotDataUrl + '" alt="Video Screenshot">');
  }

  getUserIP(onNewIP) { //  onNewIp - your listener function for new IPs
    //compatibility for firefox and chrome
    // console.log("onNewIP" , onNewIP);
    // (<any>window).mozRTCPeerConnection 
    var myPeerConnection = (<any>window).RTCPeerConnection || (<any>window).mozRTCPeerConnection || (<any>window).webkitRTCPeerConnection;
    var pc = new myPeerConnection({
      iceServers: []
    }),
      noop = function () { },
      localIPs = {},
      ipRegex = /([0-9]{1,3}(\.[0-9]{1,3}){3}|[a-f0-9]{1,4}(:[a-f0-9]{1,4}){7})/g,
      key;

    function iterateIP(ip) {
      if (!localIPs[ip]) onNewIP(ip);
      localIPs[ip] = true;
    }

    //create a bogus data channel
    pc.createDataChannel("");

    // create offer and set local description
    pc.createOffer(function (sdp) {
      sdp.sdp.split('\n').forEach(function (line) {
        if (line.indexOf('candidate') < 0) return;
        line.match(ipRegex).forEach(iterateIP);
      });

      pc.setLocalDescription(sdp, noop, noop);
    }, noop);

    //listen for candidate events
    pc.onicecandidate = function (ice) {
      if (!ice || !ice.candidate || !ice.candidate.candidate || !ice.candidate.candidate.match(ipRegex)) return;
      ice.candidate.candidate.match(ipRegex).forEach(iterateIP);
    };
  }



}

