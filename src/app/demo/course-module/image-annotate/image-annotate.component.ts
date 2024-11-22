import { Component, ElementRef, HostListener, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { MarkerService } from '../../../marker.service';
import { Injectable } from '@angular/core';
import { ImageEditorComponent } from '@syncfusion/ej2-angular-image-editor';
// import * as markerjs2 from 'markerjs2';
declare var markerjs2: any; // Declare markerjs2 library
// import { fabric } from 'fabric';
// import { Viewer, register } from 'openseadragon';
import html2canvas from 'html2canvas';
import { FormBuilder } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import * as globals from '../../../global'
import Swal from 'sweetalert2';
import { Browser } from '@syncfusion/ej2-base';



@Component({
  selector: 'app-image-annotate',
  templateUrl: './image-annotate.component.html',
  styleUrls: ['./image-annotate.component.scss']
})
export class ImageAnnotateComponent implements OnInit {

  @ViewChild('imageEditor')
  public imageEditorObj?: ImageEditorComponent;
  public fontFamily: any = {
    default: 'Arial', items: [{ id: 'arial', text: 'Arial' }, { id: 'brush script mt', text: 'Brush Script MT' },
    { id: 'papyrus', text: 'Papyrus' }, { id: 'times new roman', text: 'Times New Roman' }, { id: 'courier new', text: 'Courier New' }]
  };
  public created(): void {
    if (Browser.isDevice) {
      this.imageEditorObj?.open('../../../../assets/images/Screenshot 2023-11-07 095705.png');
    }
    else {
      this.imageEditorObj?.open('../../../../assets/images/Screenshot 2023-11-07 095705.png');
    }
  }

  aspectBtn(): void {
    this.imageEditorObj?.reset();
    this.imageEditorObj?.resize(300, 400, true);
  }
  nonaspectBtn(): void {
    this.imageEditorObj?.reset();
    this.imageEditorObj?.resize(400, 100, false);
  }
  userImage: any;
  @Input() imageId: string;
  private overlay: HTMLElement;
  hideshare: boolean = false
  hidesave: boolean = false
  studentslist: any

  @ViewChild('myImageElementId') myImageElementId: ElementRef;
  @HostListener('mouseenter') onMouseEnter() {
    this.addOverlay();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.removeOverlay();
  }
  constructor(private renderer: Renderer2, private markerService: MarkerService, private el: ElementRef, private fb: FormBuilder, private http: HttpClient, private toastr: ToastrService, private EncrDecr: EncrDecrService) {
    if (localStorage.getItem("userPreferences")) {
      let userImageObj: any;
      userImageObj = JSON.parse(localStorage.getItem("userPreferences"));
      this.userImage = userImageObj.image;
    }
    if (localStorage.getItem("StudentsList")) {
      let userslistdata = JSON.parse(localStorage.getItem("StudentsList"))
      this.studentslist = userslistdata['studentslist']
    }
  }

  private addOverlay() {
    this.overlay = this.renderer.createElement('div');
    this.renderer.addClass(this.overlay, 'image-overlay');

    const icon = this.renderer.createElement('i');
    this.renderer.addClass(icon, 'fa');
    this.renderer.addClass(icon, 'fa-heart'); // Change this to your desired icon class

    this.renderer.appendChild(this.overlay, icon);

    // Use the provided id to select the specific image
    const imageElement = document.getElementById(this.imageId);

    if (imageElement) {
      this.renderer.appendChild(imageElement, this.overlay);
    }
  }

  private removeOverlay() {
    if (this.overlay) {
      this.renderer.removeChild(this.el.nativeElement, this.overlay);
      this.overlay = null;
    }
  }

  ngOnInit(): void {

    // if (typeof markerjs2 === 'undefined') {
    //   console.error('markerjs2 library not found. Make sure to include the script in index.html.');
    //   return;
    // }
    // this.initOpenSeadragon();

  }

  newArrayForAllScreenshot: any = []
  onClickSave() {
    this.hideshare = false
    this.hidesave = true
    const captureElement = this.el.nativeElement.querySelector('#myImageElementId');

    // Call the html2canvas function and pass the element as an argument
    html2canvas(captureElement).then((canvas) => {
      // Get the image data as a base64-encoded string
      const imageData = canvas.toDataURL("image/png");

      // Do something with the image data, such as saving it as a file or sending it to a server
      // For example, you can create an anchor element and trigger a download action
      // const link = document.createElement("a");
      // link.setAttribute("download", "screenshot.png");
      // link.setAttribute("href", imageData);
      // link.click();
      // let Array: any = []
      let temp = {
        image: imageData
      }
      this.newArrayForAllScreenshot.push(temp)
      console.log(this.newArrayForAllScreenshot)
      localStorage.setItem("allScrenshot", JSON.stringify(this.newArrayForAllScreenshot))
      if (localStorage.getItem("allScrenshot")) {
        this.getAllScreenShot()
      }
    });
  }

  userImageAll: any;
  getAllScreenShot() {
    // let userImageAll: any;
    this.userImageAll = JSON.parse(localStorage.getItem("allScrenshot"))
  }

  // private initOpenSeadragon() {
  //   const viewer = new Viewer({
  //     id: 'openseadragon-viewer',
  //     tileSources: '../../../assets/images/Screenshot 2023-11-07 095705.png',
  //   });

  //   // Register an event for when the viewer is fully open
  //   viewer.addHandler('open', () => {
  //     // Add your annotation logic here
  //     // Example: Draw a rectangle annotation
  //     viewer.addOverlay({
  //       element: createAnnotationElement(),
  //       location: {
  //         x: 0.1,
  //         y: 0.1,
  //         width: 0.2,
  //         height: 0.2,
  //       },
  //     });
  //   });

  //   function createAnnotationElement() {
  //     const annotationElement = document.createElement('div');
  //     annotationElement.className = 'annotation';
  //     annotationElement.style.backgroundColor = 'rgba(255, 0, 0, 0.5)';
  //     return annotationElement;
  //   }
  // }

  onClickImage() {
    const target = this.el.nativeElement.querySelector('#myImageElementId');
    this.markerService.showMarkerArea(target);
  }

  showMarkerArea() {
    const target = this.el.nativeElement.querySelector('#imageElement');

    if (this.userImage) {
      // const imageElement: HTMLImageElement = this.imageElementRef.nativeElement;

      // // Ensure that the imageElement is defined
      // if (!imageElement) {
      //   console.error('Image element not found.');
      //   return;
      // }

      const markerArea = new markerjs2.MarkerArea(target);

      // Configure marker area settings
      markerArea.availableMarkerTypes = markerArea.ALL_MARKER_TYPES;
      markerArea.uiStyleSettings.redoButtonVisible = true;
      markerArea.uiStyleSettings.notesButtonVisible = true;
      markerArea.uiStyleSettings.zoomButtonVisible = true;
      markerArea.uiStyleSettings.zoomOutButtonVisible = true;
      markerArea.uiStyleSettings.clearButtonVisible = true;

      // Update the image source when the marker area is rendered
      markerArea.addEventListener('render', (event: any) => (target.src = event.dataUrl));

      // Show the marker area
      markerArea.show();
    }
  }

  shareImageToEmail() {
    this.hideshare = true
    this.hidesave = true
    let temp = {
      File: this.newArrayForAllScreenshot,
      studentEmail: this.studentslist
    }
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

  showShareIcons: boolean = false;

  showIcons() {
    this.showShareIcons = true;
  }

  hideIcons() {
    this.showShareIcons = false;
  }

  checkStatus(e) { }

}
