import { Component, ElementRef, OnInit, ViewChild, Renderer2, Inject } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from "@angular/common/http"
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Subject, filter, fromEvent } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { NgxSpinnerService } from 'ngx-spinner';
import { DOCUMENT } from '@angular/common';
import { EncrDecrService } from 'src/app/EncrDecrService.service';

export class DataTablesResponse {
  data: any[];
  result: any[];
  pageCount: number;
  draw: number;
  resultLength: Number;
  recordsFiltered: number;
  recordsTotal: number;
  // spinner : boolean;
}

@Component({
  selector: 'app-fees-collection-list',
  templateUrl: './fees-collection-list.component.html',
  styleUrls: ['./fees-collection-list.component.scss']
})
export class FeesCollectionListComponent implements OnInit {

  page: number = 1;
  draw: number;
  dtOptions: DataTables.Settings = {};
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  dataTableColomnDef: any;
  dataTable: any;
  dtOptions1: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject();
  dtTrigger1: Subject<any> = new Subject();
  showContextMenu: boolean;
  newArray: any = [];
  documentClickSubscription: any;
  performUserPermission: any
  constructor(
    private activatedRouter: ActivatedRoute,
    @Inject(DOCUMENT) private document: Document,
    private router: Router,
    private http: HttpClient,
    private EncrDecr: EncrDecrService,
    private fb: UntypedFormBuilder,
    private spinner: NgxSpinnerService) {

  }

  ngOnInit(): void {
    this.newArray = globals.fetchDataFromLocalStore();
    this.performUserPermission = globals.userPermissionToPerform();
    setTimeout(() => {

      // this.spinner.show()
      const self = this;
      this.dataTableColomnDef = [

        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'Student Reg ID',
          data: 'studentId',
        },
        {
          title: 'Student Name',
          data: 'studentName'
        },
        {
          title: 'Package Code',
          data: 'packageCode'
        },
        // {
        //   title: 'Departemnt Short Name',
        //   data: 'departmentShortName'
        // },
        {
          title: 'Package Name',
          data: 'packageName',
        },
        {
          title: 'Transaction Number',
          data: 'transactionNumber',
        },
        // {
        //   title: 'Transaction Id',
        //   data: 'transactionId',
        // },
        // {
        //   title: 'Transaction Number',
        //   data: 'transactionNumber',
        // },
        {
          title: 'Net Amount',
          data: 'netAmount',
        },
        {
          title: 'Payment Mode',
          data: 'paymentModeDesc',
        }

      ]


      const that = this;

      this.dtOptions = {
        //dom: '',
        // buttons: [
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        dom: 'lBrtip',
        pagingType: 'full_numbers', //Add pagination dropdown
        pageLength: 10, //Define the options in the dropdown
        lengthChange: false,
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
            "organizationId": 1,
            "groupId": 1,
            "institutionId": 1,
            // "page": this.page,
            // "codeType": "",
            // "codeTypeDesc": "",
            // "codeId": ""
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.feesCollection.feesCollectionList,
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

  onClickView(data) {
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
}
