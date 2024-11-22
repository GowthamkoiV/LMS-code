import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http'
import * as globals from '../../../global';
import { DataTableDirective } from 'angular-datatables';
import { Subject } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { EncrDecrService } from 'src/app/EncrDecrService.service';

@Component({
  selector: 'app-fees-collection-report',
  templateUrl: './fees-collection-report.component.html',
  styleUrls: ['./fees-collection-report.component.scss']
})
export class FeesCollectionReportComponent {
  dtElement: DataTableDirective;
  dataTable: any;
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject();
  arrayValue: string;
  decryptedArray: any;
  product: any;
  performUserPermission: any;

  logo_base64: any;
  constructor(private http: HttpClient, private activatedRouter: ActivatedRoute, private EncrDecr: EncrDecrService) {

  }
  newArray: any = []; trNum: any; trId: any;
  ngOnInit(): void {
    
    this.newArray = globals.fetchDataFromLocalStore();
    this.performUserPermission = globals.userPermissionToPerform();
    // this.getPurchaserList();
    this.arrayValue = localStorage.getItem("feeReport");
    this.decryptedArray = this.EncrDecr.get('123456$#@$^@1ERF', this.arrayValue);
    this.logo_base64 = this.newArray.logo_base64;
    this.product = JSON.parse(this.decryptedArray);

    this.trNum = this.product["trNum"];
    this.trId = this.product["trId"];
    // this.activatedRouter.paramMap.subscribe((params) => {
    //   console.log(params)
    //   this.trNum = params.get("trNum");
    //   this.trId = params.get("trId");
    // if (this.trNum && this.trId) {
    this.getReportSubmit();
    // }
    // })
  }


  totalDiscountAmount: any; Total1Amount: any; feeCode: any; paymentmode: any; vendorPhoneNumber: any; servicerate: any; ServiceName: any;
  studentId: any; studentName: any; transactionDate: any; totalDiscount: any; taxAmount: any; storeName: any; poObj: any = {}; parsedNetAmount: any;
  feeCollectionList: any = []; packageName: any; printDate: any; totalAmount: any; netAmount: any; transactionId: any; userName: any;
  BillNumber: any; showMonth: boolean = false; showPackageFeeName: any;
  termAndCondition: any;
  getReportSubmit() {
    this.poObj['organizationId'] = this.newArray.organizationId;
    this.poObj['institutionId'] = this.newArray.institutionId;
    this.poObj['groupId'] = this.newArray.groupId;
    this.poObj['transactionId'] = this.trId;
    this.poObj['transactionNumber'] = this.trNum;
    this.http.post(globals.feesMaster.feesReport, JSON.stringify(this.poObj), { headers: globals.HeaderValue1 })
      .subscribe((data) => {
        this.feeCollectionList = data['result'];
        // const storeDescription = this.feeCollectionList[0].storeDescription.replace("(", "$ (")
        // let storeDescriptionName = storeDescription.replaceAll('$', '<br>');
        // console.log("store",storeDescription)

        this.studentName = this.feeCollectionList[0].studentname;
        this.printDate = globals.formatDateTime(new Date());
        this.studentId = this.feeCollectionList[0].studentId;
        this.transactionId = this.feeCollectionList[0].transactionId;
        this.BillNumber = this.feeCollectionList[0].BillNumber;
        this.transactionDate = this.feeCollectionList[0].transactionDate;
        this.paymentmode = this.feeCollectionList[0].paymentmode;
        this.packageName = this.feeCollectionList[0].packageName;
        this.feeCode = this.feeCollectionList[0].feeCode;
        this.servicerate = Math.round(this.feeCollectionList[0].servicerate);
        this.ServiceName = this.feeCollectionList[0].ServiceName;
        this.totalAmount = Math.round(this.feeCollectionList[0].totalAmount);
        this.totalDiscount = Math.round(this.feeCollectionList[0].totalDiscount);
        this.netAmount = Math.round(this.feeCollectionList[0].HeaderNetAmount);
        this.userName = this.feeCollectionList[0].userName;
        this.taxAmount = this.feeCollectionList[0].taxAmount;
        this.parsedNetAmount = Math.round(this.netAmount)
        this.numberToEnglish(this.parsedNetAmount)
        if(this.newArray.isSuperAdmin == 1 || this.performUserPermission.print){
          setTimeout(() => {
            this.NavigatePageEncounter()
          }, 1000);
        }


        this.showMonth = false;
        
        if(this.feeCollectionList[0].feeDisplayName != null) {
          this.showPackageFeeName = this.feeCollectionList[0].feeDisplayName;
        }
        if (this.feeCollectionList[0].feeDisplayName == null) {
          this.showPackageFeeName = this.feeCollectionList[0].packageName;
        }
      })
  }
  ValueInWords: any;
  numberToEnglish(n) {
    var string = n.toString(), units, tens, scales, start, end, chunks, chunksLen, chunk, ints, i, word, words, and;
    /* Remove spaces and commas */
    string = string.replace(/[, ]/g, "");
    /* Is number zero? */
    if (parseInt(string) === 0) {
      return 'zero';
    }
    /* Array of units as words */
    units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    /* Array of tens as words */
    tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    /* Array of scales as words */
    scales = ['', 'Thousand', 'Million', 'Billion', 'Trillion', 'Quadrillion', 'Quintillion', 'Sextillion', 'Septillion', 'Octillion', 'Nonillion', 'Decillion', 'Undecillion', 'Duodecillion', 'Tredecillion', 'Quatttuor-decillion', 'Quindecillion', 'Sexdecillion', 'Septen-decillion', 'Octodecillion', 'Novemdecillion', 'Vigintillion', 'Centillion'];
    /* Split user argument into 3 digit chunks from right to left */
    start = string.length;
    chunks = [];
    while (start > 0) {
      end = start;
      chunks.push(string.slice((start = Math.max(0, start - 3)), end));
    }
    /* Check if function has enough scale words to be able to stringify the user argument */
    chunksLen = chunks.length;
    if (chunksLen > scales.length) {
      return '';
    }
    /* Stringify each integer in each chunk */
    words = [];
    for (i = 0; i < chunksLen; i++) {
      chunk = parseInt(chunks[i]);
      if (chunk) {
        /* Split chunk into array of individual integers */
        ints = chunks[i].split('').reverse().map(parseFloat);
        /* If tens integer is 1, i.e. 10, then add 10 to units integer */
        if (ints[1] === 1) {
          ints[0] += 10;
        }
        /* Add scale word if chunk is not zero and array item exists */
        if ((word = scales[i])) {
          words.push(word);
        }
        /* Add unit word if array item exists */
        if ((word = units[ints[0]])) {
          words.push(word);
        }
        /* Add tens word if array item exists */
        if ((word = tens[ints[1]])) {
          words.push(word);
        }
        /* Add 'and' string after units or tens integer if: */
        if (ints[0] || ints[1]) {
          /* Chunk has a hundreds integer or chunk is the first of multiple chunks */
          if (ints[2] || !i && chunksLen) {
            words.push(and);
          }
        }
        /* Add hundreds word if array item exists */
        if ((word = units[ints[2]])) {
          words.push(word + ' hundred');
        }
      }
    }
    this.ValueInWords = words.reverse().join(' ') + " " + "Rupees Only";
    return this.ValueInWords;
    // this.NavigatePageEncounter();
    // return words.reverse().join( ' ' );
  }



  NavigatePageEncounter() {
    let printContents, popupWin;
    printContents = document.getElementById('printDetails').innerHTML;
    popupWin = window.open('', '_blank', 'top=0,left=0,height=100%,width=auto');
    popupWin.document.open();
    popupWin.document.write(`
        <html>
          <head>
          <link rel="stylesheet" href="https://stackpath.bootstrapcdn.com/bootstrap/4.1.3/css/bootstrap.min.css" integrity="sha384-MCw98/SFnGE8fJT3GXwEOngsV7Zt27NXFoaoApmYm81iuXoPkFOJwJ8ERdknLPMO" crossorigin="anonymous">
          </head>
          <style>
          </style>
      <body onload="window.print();window.close()">${printContents}
     </body>
      </html>`
    );
    popupWin.document.close();
    return false;
  }


}
