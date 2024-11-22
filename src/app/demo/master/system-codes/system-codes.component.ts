import { Component, ElementRef, OnInit, ViewChild, Renderer2, Inject } from '@angular/core';
import * as globals from '../../../global';
import { Router } from '@angular/router'
import { HttpClient } from "@angular/common/http"
import { UntypedFormGroup, Validators, FormGroup, FormBuilder } from '@angular/forms';
import Swal from 'sweetalert2';
import { DataTableDirective } from 'angular-datatables';
import { Subject, filter, fromEvent } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
import { DOCUMENT } from '@angular/common';
export class DataTablesResponse {

  data: any[];
  result: any[];
  pageCount: number;
  draw: number;
  resultLength: Number;
  recordsFiltered: number;
  recordsTotal: number;


}

@Component({
  selector: 'app-system-codes',
  templateUrl: './system-codes.component.html',
  styleUrls: ['./system-codes.component.scss']
})

/**
 * System Codes
 *
 * Author = Pooja
 *
 * 30-11-2023
 */

export class SystemCodesComponent {

  @ViewChild('closebutton') closebutton;
  // @ViewChild('demoNg') demoNg: TemplateRef<RevisitButtonComponent>;

  dtOptions: any = {};
  SystemCodesForm: UntypedFormGroup
  SystemCodeListForm: UntypedFormGroup
  page: number = 1
  totalCount: any
  code: any;
  codeDesc: any;
  active: any
  codeTypeDesc: any
  codeId: any
  systemCodesList: any = []
  id: any
  isReadonly: boolean
  submitSystemCodeButton: boolean;
  updateSystemCodeButton: boolean;
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  dataTableColomnDef: any;
  newArray: any = []
  isReadonlyDefault : boolean;

  // update system codes
  codeType: any
  codeIdUpdate: any

  // creating application codes 
  ApplicationCodeForm: UntypedFormGroup
  codeIdApp: any
  applicationCode: any
  applicationCodeDesc: any
  dtOptions1: any = {};
  dtTrigger: Subject<any> = new Subject();
  dtTrigger1: Subject<any> = new Subject();
  applicationDetails: any = {}
  children: any = []

  // updating application code
  activeDefaultStatus: any
  AppCodeType: any
  showContextMenu: boolean;
  defaultStatus: any;
  location: any;
  performUserPermission: any;
  documentClickSubscription: any;

  constructor(private fb: FormBuilder, @Inject(DOCUMENT) private document: Document,
    private http: HttpClient,
    private renderer: Renderer2,
    private router: Router,
    private toastr: ToastrService,
    private spinner: NgxSpinnerService) {
    this.SystemCodeListForm = fb.group({
      code: ["", Validators.required],
      codeDesc: ["", Validators.required]
    })

    this.SystemCodesForm = fb.group({
      codeTypeDesc: ["", Validators.required],
      codeId: ["", Validators.required]
    })

    this.ApplicationCodeForm = fb.group({
      applicationCode: ["", Validators.required],
      applicationCodeDesc: ["", Validators.required],
    })

  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
    this.spinner.hide();
    this.getsystemCodelist();
    this.performUserPermission = globals.userPermissionToPerform();
  }


  /**
   * displaying system codes list using datatables
   */

  getsystemCodelist() {
    setTimeout(() => {
      const self = this;
      this.dataTableColomnDef = [

        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'Code Id',
          data: 'codeId'
        },
        // {
        //   title: 'Code Type',
        //   data: 'codeType'
        // },
        {
          title: 'Code Description',
          data: 'codeTypeDesc'
        },
        {
          title: 'Status',
          data: 'isActive',
          render: function (data, type, full, meta) {
              if (full.isActive === 1) {
                  return '<label class="switch">Active</label>';
              } else {
                  return '<label class="switch">In Active</label>';
              }
          }
        }
      ]


      const that = this;

      this.dtOptions = {
        // pagingType: "simple",
        // autowidth:'true',
        dom: 'lBrtip',
        // buttons: [
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        pagingType: 'full_numbers', 
        // serverSide: true,
        rowCallback: (row: Node, data: any[] | Object, index: number) => {

          const self = this;
          $('td', row).off('contextmenu');
          $('td', row).on('contextmenu', (e) => {
            self.someClickHandler(data, e);
          });
          return row;
        },
        ajax: (dataTablesParameters: any, callback) => {
          let payload = {
            "organizationId": this.newArray.organizationId,
            "groupId": this.newArray.groupId,
            "institutionId": this.newArray.institutionId,
            "codeType": "",
            "codeTypeDesc": "",
            "codeId": ""
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.SystemCodes.listSystemCode,
              dataTablesParameters, { headers: globals.HeaderValue1 }
            ).subscribe(resp => {

              if (resp['error'] == false) {
                this.spinner.hide();
                let limit = 10;
                for (let j = 0; j < resp.result.length; j++) {
                  let offSet = (this.page - 1) * limit;
                  resp.result[j].slNo = offSet + 1 + j;
                }


                callback({
                  recordsTotal: resp.resultLength,
                  recordsFiltered: resp.resultLength,
                  data: resp.result
                });
              }
              else {

              }
            });
        },
        columns: this.dataTableColomnDef,

      };

    })
    this.documentClickSubscription = fromEvent(this.document, "click")
      .pipe(
        filter((event) => {
          return !this.isClickInside(event.target as HTMLElement);
        })
      )
      .subscribe(() => {
        this.showContextMenu = false;
      });

  }

  /**
 * getting edit option by right clicking on list
 */

  xPos: any;
  yPos: any;
  tableElementData: any;
  someClickHandler(info: any, e): void {
    e.preventDefault();
    this.xPos = e.clientX - this.datatableObject.nativeElement.getBoundingClientRect().left;
    this.yPos = e.clientY - this.datatableObject.nativeElement.getBoundingClientRect().top;
    this.showContextMenu = true;
    this.tableElementData = info;

  }
  @ViewChild('datatableObject') datatableObject: ElementRef;
  isClickInside(elementToCheck: any): boolean {
    return (
      elementToCheck === this.datatableObject
      ||
      this.datatableObject.nativeElement.contains(elementToCheck)
    );
  }


  ngAfterViewInit(): void {

    setTimeout(() => {
      this.dtTrigger.next(this.dtOptions)
      this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.columns().every(function () {
          const that = this;
          $('input', this.footer()).on('input', function () {
            if (that.search() !== this['value']) {
              that
                .search(this['value'])
                .draw();
            }
          });
        });
      });
    }, 200)

  }

  /**
   * fetching details to update system code and application code
   */

  details: any = {}
  editDetails(tableElementData) {
    this.isReadonly = true
    this.details['organizationId'] = 1
    this.details['groupId'] = 1
    this.details['institutionId'] = 1
    this.details['codeId'] = tableElementData.codeId
    // this.details['codeTypeDesc'] = tableElementData.codeTypeDesc
    // this.details['codeType'] = tableElementData.codeType
    this.http.post(globals.SystemCodes.getsystemCodeId, JSON.stringify(this.details), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.systemdetails = data['result']
          this.codeId = this.systemdetails[0]['codeId']
          this.id = this.systemdetails[0]['id']
          this.codeTypeDesc = this.systemdetails[0]['codeTypeDesc']
          this.codeType = this.systemdetails[0]['codeType']
          this.children = data['result'].map(x => {
            return {
              'applicationCodeDesc': x.applicationCodeDesc,
              'applicationCode': x.applicationCode,
              'defaultStatus': x.defaultStatus,
              'codeTypeDesc': x.codeTypeDesc,
              'status': x.isActive,
              'codeId': x.codeId,
              'codeType': x.codeType,
              'id': x.id,
            }
          })
        }
        else {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }


  /**
   * clearing fields after searching
   */

  onClick() {
    this.codeTypeDesc = ""
    this.codeId = ""
    this.children = []
    this.applicationDetails = []
    this.id = ""
  }

  checkDefaultStatus(){
    for (let i = 0; i < this.children.length; i++) {
      if(this.children[i].defaultStatus == 1){
        Swal.fire({
          title: "Default Status Already Exist",
          icon: 'warning'
        });
        this.applicationDetails.defaultStatus = ""
      }
    }
  }

  /**
   * exporting system codes as PDF
   */

  exportTableData() {

  }

  /**
   * exporting system codes as EXCEL
   */
  exportTableData1() {

  }

  /**
   * adding application code and assigning to another variables to to create new application code
   */

  appCodeDesc: any;
  appCode: any
  addAppCode() {
    if (this.applicationDetails.defaultStatus === true) {
      this.applicationDetails.defaultStatus = 1
    } else {
      this.applicationDetails.defaultStatus = 0;
    }
    if (this.applicationDetails.applicationCode && this.applicationDetails.applicationCodeDesc || this.applicationDetails.defaultStatus) {
      this.defaultStatus = this.applicationDetails.defaultStatus
      this.appCodeDesc = this.applicationDetails.applicationCodeDesc
      this.appCode = this.applicationDetails.applicationCode
      this.children.push(this.applicationDetails)
      this.createAppCode()
    } else {
      Swal.fire({
        title: "Please Fill All Mandatory Fields",
        icon: "warning"
      })
    }
  }

  /**
   * updating system code and application code
   */

  systemdetails: any = {}
  updateObj: any = {}
  updateSystemCode(list) {
    this.updateSystemCodeButton = true;
    if (list.defaultStatus == true) {
      list.defaultStatus = 1
    } else {
      list.defaultStatus = 0
    }
    this.updateObj['organizationId'] = this.newArray.organizationId
    this.updateObj['groupId'] = this.newArray.groupId
    this.updateObj['institutionId'] = this.newArray.institutionId
    this.updateObj['id'] = list.id
    this.updateObj['codeId'] = this.codeId
    this.updateObj['codeType'] = this.codeType
    this.updateObj['codeTypeDesc'] = this.codeTypeDesc
    this.updateObj['applicationCode'] = list.applicationCode
    this.updateObj['applicationCodeDesc'] = list.applicationCodeDesc
    this.updateObj['defaultStatus'] = list.defaultStatus
    // this.updateObj['status'] = list.status
    this.updateObj['userId'] = this.newArray.loginId
    this.updateObj['formCode'] = "PG0001"
    // this.spinner.show(); 
    this.http.post(globals.SystemCodes.updateSystemCode, JSON.stringify(this.updateObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        // this.spinner.show();
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          });
          this.closebutton.nativeElement.click();
          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate(["/master/system-codes"]);
          });
          this.getsystemCodelist();
          this.updateSystemCodeButton = true;
          // this.spinner.show();
        }
        else {
          this.updateSystemCodeButton = false;
          // this.spinner.hide();
          Swal.fire({
            title: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }

  /**
   * creating new application code
   */

  updateAppObj: any = {}
  createAppCode() {
    if (this.applicationDetails.defaultStatus == true) {
      this.applicationDetails.defaultStatus = 1
    } else {
      this.applicationDetails.defaultStatus = 0
    }
    this.updateAppObj['organizationId'] = 1
    this.updateAppObj['groupId'] = 1
    this.updateAppObj['institutionId'] = 1
    this.updateAppObj['id'] = 0
    this.updateAppObj['codeId'] = this.codeId
    this.updateAppObj['codeType'] = this.codeType
    this.updateAppObj['codeTypeDesc'] = this.codeTypeDesc
    this.updateAppObj['applicationCode'] = this.appCode
    this.updateAppObj['applicationCodeDesc'] = this.appCodeDesc
    this.updateAppObj['defaultStatus'] = this.defaultStatus
    this.updateAppObj['userId'] = "LMS0001"
    this.http.post(globals.SystemCodes.updateSystemCode, JSON.stringify(this.updateAppObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          });
          this.closebutton.nativeElement.click();
          this.getsystemCodelist()
          window.location.reload
        }
        else {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }

  /**
   * creating system codes
   * @param value 
   */

  value: any = {}
  submitSystemCodesForm(value) {

    if (this.codeTypeDesc == "" || this.codeTypeDesc == null) {

      this.toastr.error("Please Enter the Code Description");
      $('html,body').animate({
        scrollTop: $(".codeTypeDesc").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.codeId == "" || this.codeId == null) {
      this.toastr.error("Please Enter the Code Id");
      $('html,body').animate({
        scrollTop: $(".codeId").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".subMenu").focus();
      return;
    }

    if (this.children.length <= 0) {
      Swal.fire({
        title: "Please Enter Line Items To Submit",
      });
      return;
    }



    value['organizationId'] = 1;
    value['groupId'] = 1;
    value['institutionId'] = 1;
    value['children'] = this.children.map(x => {
      if (x.defaultStatus === true || x.defaultStatus === 1) {
        x.defaultStatus = 1
      } else {
        x.defaultStatus = 0;
      }
      return {
        applicationCode: x.applicationCode,
        applicationCodeDesc: x.applicationCodeDesc,
        defaultStatus: x.defaultStatus,
      }
    })
    value['userId'] = "LMS0001";
    value['formCode'] = "PG0001";
    this.submitSystemCodeButton = true;
    this.spinner.show();
    this.http.post(globals.SystemCodes.createSystemCode, JSON.stringify(value), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.spinner.show();
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          });
          // this.children = []
          this.SystemCodesForm.reset();
          // this.getsystemCodelist()
          // 
          this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
            this.router.navigate(["/master/system-codes"]);
            this.submitSystemCodeButton = true;
            this.spinner.show();
          });

          this.closebutton.nativeElement.click();

        }
        else {
          this.submitSystemCodeButton = false;
          this.spinner.hide();
          Swal.fire({
            title: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }

  /**
   * checking system codes based on codeID
   * @param e 
   */

  checkCode: any
  checkObj: any = {}
  selCheckCode(e) {

    this.checkObj['codeId'] = e.target.value;
    this.checkObj['organizationId'] = 1;
    this.checkObj['groupId'] = 1;
    this.checkObj['institutionId'] = 1;
    this.http.post(globals.SystemCodes.checkSystemCode, JSON.stringify(this.checkObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == true) {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
          this.codeId = "";

        }

      }
    )
  }
  checkStatusObj : any = {};
  systemCodeActiveStatus(list,data) {
    this.checkStatusObj['id'] = list.id;
    if(data.target.checked == true){
      this.checkStatusObj['isActive'] = 1
      this.checkStatusObj['isDeleted'] = 0
    } else {
      this.checkStatusObj['isActive'] = 0
      this.checkStatusObj['isDeleted'] = 1
    }
    this.checkStatusObj['id'] = list.id;
    this.checkStatusObj['organizationId'] = this.newArray.organizationId;
    this.checkStatusObj['groupId'] = this.newArray.groupId;
    this.checkStatusObj['institutionId'] = this.newArray.institutionId;
    this.http.post(globals.SystemCodes.SystemCodesstatus, JSON.stringify(this.checkStatusObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          })
          this.closebutton.nativeElement.click();
        }
        else{
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
        }

      }
    )
  }

  /**
   * converting input to uppercase
   * @param e 
   */

  onInputChange(event: any) {
    this.codeId = event.target.value.toUpperCase();
    this.codeTypeDesc = event.target.value.tolowerCase();
  }

  /**
   * adding application code line items
   */

  addappItems() {
    this.isReadonlyDefault = true
    if (this.applicationDetails.defaultStatus === true) {
      this.applicationDetails.defaultStatus = 1
    } else {
      this.applicationDetails.defaultStatus = 0;
    }
    if (this.applicationDetails.applicationCode && this.applicationDetails.applicationCodeDesc || this.applicationDetails.defaultStatus) {
      this.children.push(this.applicationDetails)
      this.applicationDetails = {}
      
    } else {
      Swal.fire({
        title: "Please Fill All Mandatory Fields",
        icon: "warning"
      })
    }
  }

  /**
   * removing line items
   * @param i 
   */

  removeappitems(i) {
    this.children.splice(i, 1);
  }
  validaApplicationCode(e){
    let applicationCodeValidation = {
      "organizationId": this.newArray.organizationId,
      "groupId": this.newArray.groupId,
      "institutionId": this.newArray.institutionId,
      "applicationCode": this.applicationDetails.applicationCode,
    }
    this.http.post(globals.SystemCodes.applicationCodevalidation, JSON.stringify(applicationCodeValidation), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == true) {
          Swal.fire({
            title: data['message'],
            icon: 'error'
          })
          this.applicationDetails.applicationCode = "";

        }

      }
    )
  }
  
  

}