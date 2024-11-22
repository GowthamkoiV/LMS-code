import { Component, OnInit } from '@angular/core';
// import PSPDFKit from 'pspdfkit';
import { EncrDecrService } from '../EncrDecrService.service';


@Component({
  selector: 'app-pdf-viewer',
  templateUrl: './pdf-viewer.component.html',
  styleUrls: ['./pdf-viewer.component.scss']
})
export class PdfViewerComponent implements OnInit {
  arrayValue: any; decryptedArray: any; newPath: any;
  constructor(private EncrDecr: EncrDecrService) {
    if (localStorage.getItem("docFilePath")) {
      this.arrayValue = localStorage.getItem("docFilePath");
      this.decryptedArray = this.EncrDecr.get('123456$#@$^@1ERF', this.arrayValue);
      this.newPath = this.decryptedArray.replace(/\\/g, "\\").replace(/^.*?assets/, "\\assets");
    }
    console.log(this.newPath,"this.newPath")
  }
  ngOnInit(): void {}


}
