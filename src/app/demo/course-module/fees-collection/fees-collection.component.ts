import { Component, OnInit } from '@angular/core';
import * as globals from '../../../global';
import { th } from 'date-fns/locale';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { EncrDecrService } from 'src/app/EncrDecrService.service';

@Component({
  selector: 'app-fees-collection',
  templateUrl: './fees-collection.component.html',
  styleUrls: ['./fees-collection.component.scss']
})
export class FeesCollectionComponent implements OnInit {

  newArray: any;
  paymentObject: any = {};
  fullPayment: any;
  constructor(private http: HttpClient, private router: Router, private EncrDecr: EncrDecrService, private toastr: ToastrService,) {

  }

  ngOnInit(): void {
    this.newArray = globals.fetchDataFromLocalStore();
    this.getPaymentmode()
    this.getCardTypeList();
    this.getWalletType();
    this.getrelationships();
  }

  
  /**
 * getting Student Info
 */
  getStudentIdInfo() {
    if (!this.studentId) {
      this.toastr.error("Please enter student reg id");
      return;
    }
    let temp = {
      'studentId': this.studentId
    }
    this.http.post(globals.feesCollection.getStudentInfo, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.submitStudentIdInfo();
        } else {
          this.toastr.error(data['message']);
          this.studentId = "";
        }
      })
  }

  studentId: any; feesCollectioListMonth: any; selectMonth: any; studentCode: any; packageCode: any;
  submitStudentIdInfo() {
    let temp = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'studentId': this.studentId
    }
    this.http.post(globals.feesCollection.getStudentDetails, JSON.stringify(temp), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.feesLinkingStructure = [];
        this.feesLinkingStructureObject = {};
        this.feesCollectioListMonth = [];
        this.feesCollectioListMonth = null;
        if (data['error'] == false) {
          
          this.getTotalAmount()
          this.feesCollectioListMonth = data['result'].breakUpDetail;
          for (let i = 0; i < this.feesCollectioListMonth.length; i++) {
            this.feesCollectioListMonth[i].discountAmount = 0;
            this.feesCollectioListMonth[i].discountPercentage = 0;
            this.feesCollectioListMonth[i].totalAmount = this.feesCollectioListMonth[i].amount
          }

          this.studentCode = data['result'].studentCode
          this.packageCode = data['result'].packageCode
        } else {
          this.toastr.error(data['message']);
        }
      })
  }

  paymentModeArray: any = [];
  getPaymentmode() {
    let tempNew = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "PY"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.paymentModeArray = data['result'];
          this.paymentModeArray.forEach(x => {
            if (x.defaultStatus == 1) {
              this.paymentMode = x.applicationCode;
              this.onChangePayment(x)
            }
          })
        }
      })
  }

  payFull: boolean = false;

  viewReport(data) {
    let list = {
      "trNum": data.transactionNumber,
      "trId": data.transactionId,
    }

    var encrypted = this.EncrDecr.set('123456$#@$^@1ERF', JSON.stringify(list));
    localStorage.setItem('feeReport', encrypted);

    if (globals.OriginGlobal == 'http://localhost:7200/') {
              // alert(globals.OriginGlobal)
              window.open("/report", "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,top=500,left=500,width=800,height=1000");
            }
            else {
              // alert(globals.OriginGlobal)
              window.open(globals.OriginGlobal + "/report", "_blank", "toolbar=yes,scrollbars=yes,resizable=yes,top=500,left=500,width=800,height=1000");
   }
  }
  
  getToday(): string {
    return new Date().toISOString().split("T")[0];
  }

  onChangeFullPay(e) {
    if (e) {
      this.payFull = e.target.checked;
      if (e.target.checked == true) {
        this.feesLinkingStructure = this.feesCollectioListMonth;
        this.getTotalAmount();
      } else {
        this.feesLinkingStructure = [];
        this.getTotalAmount()
      }
    }
  }

  cardTypeList: any = [];
  getCardTypeList() {
    let tempNew = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "CD"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.cardTypeList = data['result'];
        }
      })
  }

  walletTypeArray: any = [];
  getWalletType() {
    let tempNew = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "WLTT"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.walletTypeArray = data['result'];
        }
      })
  }

  relationshipArray: any = [];
  getrelationships() {
    let tempNew = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'codeId': "RLN"
    }
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.relationshipArray = data['result'];
        }
      })
  }

  feesLinkingStructure: any = []; feesLinkingStructureObject: any = {};
  onChangeMonth(e) {
    if (e) {
      e.totalAmount = e.amount;
      this.feesLinkingStructure = [];
      this.feesLinkingStructure.push(e);
      this.getTotalAmount()
    } 
    if(!e) {
      if (this.payFull == false) {
        this.feesLinkingStructure = [];
        this.getTotalAmount()
      }
    }
  }

  onChangeDiscountPercentage(e, data, i) {
    if (e) {
      if (parseFloat(e.target.value) > 100) {
        this.toastr.error('Please check discount percentage');
        data.discountPercentage = 0;
        this.feesLinkingStructure[i].discountPercentage = 0;
        this.feesLinkingStructure[i].discountAmount = ((parseFloat(data.discountPercentage) / 100) * parseFloat(data.amount)).toFixed(2)
        this.feesLinkingStructure[i].totalAmount = (parseFloat(data.amount) - parseFloat(this.feesLinkingStructure[i].discountAmount)).toFixed(2);
        this.getTotalAmount()
      } else {
        this.feesLinkingStructure[i].discountAmount = ((parseFloat(data.discountPercentage) / 100) * parseFloat(data.amount)).toFixed(2)
        this.feesLinkingStructure[i].totalAmount = (parseFloat(data.amount) - parseFloat(this.feesLinkingStructure[i].discountAmount)).toFixed(2);
        this.getTotalAmount()
      }
    } if (!e.target.value) {
      data.discountPercentage = 0;
      this.feesLinkingStructure[i].discountPercentage = 0;
      this.feesLinkingStructure[i].discountAmount = ((parseFloat(data.discountPercentage) / 100) * parseFloat(data.amount)).toFixed(2)
      this.feesLinkingStructure[i].totalAmount = (parseFloat(data.amount) - parseFloat(this.feesLinkingStructure[i].discountAmount)).toFixed(2);
      this.getTotalAmount()
    }
  }

  onChangeDiscountPerForFee(event) {
    if (event) {
      if (event.target.value > 100) {
        this.toastr.error('Please check discount percentage');
        this.feesLinkingStructureObject.discountPercentage = 0;
        this.feesLinkingStructureObject.discountAmount = 0
        this.feesLinkingStructureObject.totalAmount = this.feesLinkingStructureObject.amount
        return;
      }
      this.feesLinkingStructureObject.discountAmount = ((parseFloat(event.target.value) / 100) * parseFloat(this.feesLinkingStructureObject.amount)).toFixed(2)
      this.feesLinkingStructureObject.totalAmount = (parseFloat(this.feesLinkingStructureObject.amount) - parseFloat(this.feesLinkingStructureObject.discountAmount)).toFixed(2)
    } if (!event.target.value) {
      event.target.value = 0;
      this.feesLinkingStructureObject.discountAmount = 0;
      this.feesLinkingStructureObject.totalAmount = this.feesLinkingStructureObject.amount
    }
  }

  onChangeDiscountAmountForFee(event) {
    if (event) {
      if (parseFloat(event.target.value) > parseFloat(this.feesLinkingStructureObject.amount)) {
        this.toastr.error('Please check discount amount');
        this.feesLinkingStructureObject.discountAmount = 0;
        event.target.value = 0;
        this.feesLinkingStructureObject.discountPercentage = ((parseFloat(event.target.value) / parseFloat(this.feesLinkingStructureObject.amount)) * 100).toFixed(2);
        this.feesLinkingStructureObject.totalAmount = (parseFloat(this.feesLinkingStructureObject.amount) - parseFloat(this.feesLinkingStructureObject.discountAmount)).toFixed(2);
      }
      this.feesLinkingStructureObject.discountPercentage = ((parseFloat(event.target.value) / parseFloat(this.feesLinkingStructureObject.amount)) * 100).toFixed(2);
      this.feesLinkingStructureObject.totalAmount = (parseFloat(this.feesLinkingStructureObject.amount) - parseFloat(this.feesLinkingStructureObject.discountAmount)).toFixed(2);
    } if (!event.target.value) {
      this.feesLinkingStructureObject.discountAmount = 0;
      event.target.value = 0;
      this.feesLinkingStructureObject.discountPercentage = ((parseFloat(event.target.value) / parseFloat(this.feesLinkingStructureObject.amount)) * 100).toFixed(2);
      this.feesLinkingStructureObject.totalAmount = (parseFloat(this.feesLinkingStructureObject.amount) - parseFloat(this.feesLinkingStructureObject.discountAmount)).toFixed(2);
    }
  }

  onChangeDiscountAmount(e, data, i) {
    if (e) {
      if (parseFloat(e.target.value) > data.amount) {
        this.toastr.error('Please check discount amount');
        this.feesLinkingStructure[i].discountAmount = 0;
        this.feesLinkingStructure[i].discountPercentage = ((parseFloat(data.discountAmount) / data.amount) * 100).toFixed(2)
        this.feesLinkingStructure[i].totalAmount = (parseFloat(data.amount) - parseFloat(data.discountAmount)).toFixed(2);
        this.getTotalAmount();
      } else {
        this.feesLinkingStructure[i].discountPercentage = ((parseFloat(data.discountAmount) / data.amount) * 100).toFixed(2)
        this.feesLinkingStructure[i].totalAmount = (parseFloat(data.amount) - parseFloat(data.discountAmount)).toFixed(2);
        this.getTotalAmount();
      }
    } if (!e.target.value) {
      this.feesLinkingStructure[i].discountAmount = 0;
      this.feesLinkingStructure[i].discountPercentage = ((parseFloat(data.discountAmount) / data.amount) * 100).toFixed(2)
      this.feesLinkingStructure[i].totalAmount = (parseFloat(data.amount) - parseFloat(data.discountAmount)).toFixed(2);
      this.getTotalAmount();
    }
  }

  keyword = 'feeDisplayName';

  selectEvent(item) {
    this.feesLinkingStructureObject.discountAmount = 0;
    this.feesLinkingStructureObject.discountPercentage = 0;
    this.feesLinkingStructureObject.feeCode = item.feeCode;
    this.feesLinkingStructureObject.feeName = item.feeDisplayName;
    this.feesLinkingStructureObject.feeType = item.feeType
    this.feesLinkingStructureObject.feeGroup = item.feeGroup
    this.feesLinkingStructureObject.feeClass = item.feeClass
    this.feesLinkingStructureObject.amount = item.rate
    this.feesLinkingStructureObject.totalAmount = item.rate
  }

  listOfFeesServiceArray: any = [];
  onChangeSearch(val) {
    let tempValToSearch = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      "feeDisplayName": val
    }
    this.http.post(globals.feesCollection.listOfFeesService, JSON.stringify(tempValToSearch), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.listOfFeesServiceArray = data['result']
        }
      })

  }

  onFocused(e) {

  }

  onClickAddFeeService() {
    if (!this.feesLinkingStructureObject.packageList || !this.feesLinkingStructureObject.feeCode) {
      Swal.fire({
        text: "Please fill mandatory field..",
        icon: 'warning'
      })
      return;
    }

    const findDuplicateFee = this.feesLinkingStructure.find(fee => fee.feeCode === this.feesLinkingStructureObject.feeCode);
    if (findDuplicateFee) {
      Swal.fire({
        title: "Package / Fees already added",
        icon: "warning"
      });
      this.feesLinkingStructureObject = {};
      return;
    }


    this.feesLinkingStructure.push(this.feesLinkingStructureObject);
    this.feesLinkingStructureObject = {};
    this.getTotalAmount()
  }
  onLengthOfaNumber(event:any) {
    if (this.paymentObject.phoneNumber == "" || this.paymentObject.phoneNumber == null ||this.paymentObject.phoneNumber.length <10) {
      this.paymentObject.phoneNumber=""
      this.toastr.error("Please Check The Mobile Number");
      $('html,body').animate({
        scrollTop: $(".paymentObject.phoneNumber").offset().top - 70
      },
        'slow');
      return;
    }
  }

  onClickRemoveFeeService(i) {
    this.feesLinkingStructure.splice(i, 1);
    this.getTotalAmount();
  }

  paymentMode: any;
  onChangePayment(e) {
    if (e) {
      this.paymentObject = {}
      this.paymentObject.collectedAmount = parseFloat(this.totalOfTotalAmount).toFixed(2);
      this.paymentMode = e.applicationCode;
      if (e.applicationCode == "CA") {

      } else if (e.applicationCode == "CC" || e.applicationCode == "DC") {

      } else if (e.applicationCode == "EF") {

      } else if (e.applicationCode == "MW") {

      } else if (e.applicationCode == "DD") {

      } else if (e.applicationCode == "CH") {

      }
    }
  }

  submitDisable: boolean = false;
  onClickSubmit() {
    this.submitDisable = true;
    if (!this.studentId) {
      this.submitDisable = false;
      this.toastr.error('Please enter student reg id');
      return;
    }
    if (this.feesLinkingStructure.length == 0) {
      this.submitDisable = false;
      this.toastr.error('There is no line item to save');
      return;
    }
    if (!this.paymentMode) {
      this.submitDisable = false;
      this.toastr.error('Please select payment mode');
      return;
    }
    if (this.paymentMode == "CC" || this.paymentMode == "DC") {
      if (!this.paymentObject.cardNumber) {
        this.toastr.error('Please enter card number');
        this.submitDisable = false;
        return;
      }
    } else if (this.paymentMode == "EF") {
      if (!this.paymentObject.referenceNumber) {
        this.toastr.error('Please enter transfer number');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.chequeDate) {
        this.toastr.error('Please select transfer date');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.branchName) {
        this.toastr.error('Please enter transfer from bank');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.drawBank) {
        this.toastr.error('Please enter transfer to bank');
        this.submitDisable = false;
        return;
      }
    } else if (this.paymentMode == "MW") {
      if (!this.paymentObject.mobileWalletType) {
        this.toastr.error('Please select mobile wallet type');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.referenceNumber) {
        this.toastr.error('Please enter refrence number');
        this.submitDisable = false;
        return;
      }
    } else if (this.paymentMode == "DD") {
      if (!this.paymentObject.referenceNumber) {
        this.toastr.error('Please enter DD number');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.chequeDate) {
        this.toastr.error('Please select DD date');
        this.submitDisable = false;
        return;
      }
    } else if (this.paymentMode == "CH") {
      if (!this.paymentObject.referenceNumber) {
        this.toastr.error('Please enter cheque number');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.chequeDate) {
        this.toastr.error('Please select cheque date');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.drawBank) {
        this.toastr.error('Please enter dwawee bank');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.chequeName) {
        this.toastr.error('Please enter cheque owner name');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.stdGuardianName) {
        this.toastr.error('Please select relation with student');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.phoneNumber) {
        this.toastr.error('Please enter mobile number');
        this.submitDisable = false;
        return;
      }
      if (!this.paymentObject.branchName) {
        this.toastr.error('Please enter branch name');
        this.submitDisable = false;
        return;
      }
      if (this.paymentObject.phoneNumber == "" || this.paymentObject.phoneNumber == null ||this.paymentObject.phoneNumber.length <10) {
        this.toastr.error("Please Check The Number");
        $('html,body').animate({
          scrollTop: $(".paymentObject.phoneNumber").offset().top - 70
        },
          'slow');
        return;
      }
    }
    let tempPaymentDetails: any = [];
    this.paymentObject.totalAmount = this.totalOfRate;
    this.paymentObject.totalDiscount = this.totalOfDiscount;
    this.paymentObject.netAmount = this.totalOfTotalAmount
    tempPaymentDetails.push(this.paymentObject);
    let submitValue = {
      "organizationId": 1,
      "groupId": 1,
      "institutionId": 1,
      "financialYear": globals.currentFinancialYear(),
      "academicYear": "2023-2024",
      "studentCode": this.studentCode,
      "studentId": this.studentId,
      "packageCode": this.packageCode,
      "totalAmount": this.totalOfRate,
      "totalDiscount": this.totalOfDiscount,
      "netAmount": this.totalOfTotalAmount,
      "collectedAmount": this.totalOfTotalAmount,
      "paymentMode": this.paymentMode,
      "userId": this.newArray.loginId,
      "formCode": "PG001",
      "feeDetails": this.feesLinkingStructure.map(x => {
        return {
          month: x.month ? x.month : "",
          rate: x.amount,
          total: x.totalAmount,
          feeCode: x.feeCode,
          packageCode: x.packageCode,
          discountInPercentage: x.discountPercentage,
          discountAmount: x.discountAmount,
          remarks: x.remarks ? x.remarks : "",
          feeType: x.feeType,
          feeGroup: x.feeGroup,
          feeClass: x.feeClass,
          paymentStatus: "PAYS0002"
        }
      }),
      "transactionDetails": tempPaymentDetails
    }
    this.http.post(globals.feesCollection.createFeesCollection, JSON.stringify(submitValue), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          let result;
          result = data['result'];
          this.viewReport(result);
          this.router.navigate(['/course/fees-collection-list']);
        } else {
          this.submitDisable = false;
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      })
  }
  totalOfTotalAmount: any = 0;
  totalOfRate: any = 0;
  totalOfDiscount: any = 0;
  getTotalAmount() {
    this.totalOfTotalAmount = 0;
    this.totalOfRate = 0;
    this.totalOfDiscount = 0;
    this.feesLinkingStructure.forEach(item => {
      // Convert the "totalAmount" string to a number and add to the total
      this.totalOfTotalAmount = (parseFloat(this.totalOfTotalAmount) + parseFloat(item.totalAmount)).toFixed(2);
      this.totalOfRate = (parseFloat(this.totalOfRate) + parseFloat(item.amount)).toFixed(2);
      this.totalOfDiscount = parseFloat(this.totalOfDiscount) + parseFloat(item.discountAmount);
    });
    this.paymentObject.collectedAmount = parseFloat(this.totalOfTotalAmount).toFixed(2)
  }

  onChangeServiceCharge(e) {
    if (e.target.value) {
      this.paymentObject.totalAmount = parseFloat(e.target.value) + parseFloat(this.paymentObject.collectedAmount)
    }else{
      this.paymentObject.serviceCharge = 0;
      this.paymentObject.totalAmount = parseFloat(e.target.value) + parseFloat(this.paymentObject.collectedAmount)
    }
  }
}
