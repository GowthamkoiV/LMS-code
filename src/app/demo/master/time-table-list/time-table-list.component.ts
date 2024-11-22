import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, Inject, OnInit, SkipSelf, TemplateRef, ViewChild, Renderer2 } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, fromEvent } from 'rxjs';
import * as globals from '../../../global'
import { DataTableDirective } from 'angular-datatables';
import { DOCUMENT, DatePipe } from '@angular/common';
import { filter } from 'rxjs/operators';
import { EncrDecrService } from '../../../EncrDecrService.service';
import { NgxSpinnerService } from 'ngx-spinner';
// import htmlToPdfmake from "html-to-pdfmake";
// import pdfMake from "pdfmake/build/pdfmake";
// import pdfFonts from "pdfmake/build/vfs_fonts";
// pdfMake.vfs = pdfFonts.pdfMake.vfs;

export class DataTablesResponse {
  data: any[];
  result: any[];
  pageCount: number;
  draw: number;
  resultLength: Number;
  recordsFiltered: number;
  recordsTotal: number;
}

/**
 * Time Table List
 *
 * author = RAksha
 * API Integration Raksha
 *
 * 27-12-2023
 */
@Component({
  selector: 'app-time-table-list',
  templateUrl: './time-table-list.component.html',
  styleUrls: ['./time-table-list.component.scss']
})
export class TimeTableListComponent implements OnInit {
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject();
  dataTableColomnDef: any;
  page: number = 1;
  newArray: any = []
  performUserPermission: any;
  localStorageData: any;

  constructor(@Inject(DOCUMENT) private document: Document,
    @SkipSelf() private http: HttpClient,
    private activatedRouter: ActivatedRoute,
    private router: Router,
    private EncrDecr: EncrDecrService,
    private renderer: Renderer2,
    private spinner: NgxSpinnerService) { }
  ngOnInit(): void {
    this.localStorageData = globals.fetchDataFromLocalStore();
    this.performUserPermission = globals.userPermissionToPerform();
    this.getTimeTableList();

  }


  getTimeTableList() {
    setTimeout(() => {
      const self = this;
      this.dataTableColomnDef = [
        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'Time Table Code',
          data: 'timetableCode',
        },
        {
          title: 'Academic Year',
          data: 'academicYear'
        },
        {
          title: 'Graduation',
          data: 'graduationTypeName'
        },
        {
          title: 'Department',
          data: 'departmentName'
        },
        // {
        //   title: 'Institution Name',
        //   data: 'institutionName',
        //   // render: function (data, type, full, meta) {
        //   //   // if(full.nationality != "INDIAN"){
        //   //   //   return '<span class="badge badge-info">' + full.patientTitleName + '.' + full.patientName + ' ( ' + full.patientAge + ' / ' + full.genderValueList + ' ) ' + '</span>'
        //   //   // }
        //   //   // else {
        //   //   return full.patientTitleName + '.' + full.patientName + ' ( ' + full.patientAge + ' / ' + full.genderValueList + ' ) '
        //   //   // }
        //   // }
        // },
        {
          title: 'Course',
          data: 'courseName'

        },
        {
          title: 'Stream',
          data: 'streamName',
        },
        {
          title: 'Year',
          data: 'yearDesc'

        },
        {
          title: 'Semester',
          data: 'semesterName'
        },
        {
          title: 'Section',
          data: 'sectionName'
        },
        {
          title: 'From Date',
          data: 'fromDate',
          render: function (data, type, row) {
            if (type === 'display') {
              const fromDate = new Date(data);

              // Get day, month, and year components
              const day = fromDate.getDate().toString().padStart(2, '0');
              const month = (fromDate.getMonth() + 1).toString().padStart(2, '0');
              const year = fromDate.getFullYear();

              // Format as dd-mm-yyyy
              const formattedDate = `${day}-${month}-${year}`;
              return formattedDate;
            } else if (type == filter) {
              return data;
            }
            return data;
          }
        },

        // {
        //   title: 'From Date',
        //   data: 'fromDate',
        //    /**
        //    * changing the date formate 
        //    * @param data 
        //    * @param type 
        //    * @param row 
        //    * @returns 
        //    */
        //    render: function (data, type, row) {
        //     if (type === 'display' || type === 'filter') {
        //       const toDate = new Date(data);
        //       const formattedDate = toDate.toLocaleDateString('en-US');
        //       return formattedDate;
        //     }
        //     return data;
        //   }
        // },
        {
          /**
          * changing the date formate 
          * @param data 
          * @param type 
          * @param row 
          * @returns 
          */
          title: 'To Date',
          data: 'toDate',
          render: function (data, type, row) {
            if (data === null) {
              return null;
            }

            if (type === 'display') {
              const fromDate = new Date(data);

              // Get day, month, and year components
              const day = fromDate.getDate().toString().padStart(2, '0');
              const month = (fromDate.getMonth() + 1).toString().padStart(2, '0');
              const year = fromDate.getFullYear();

              // Format as dd-mm-yyyy
              const formattedDate = `${day}-${month}-${year}`;
              return formattedDate;
            } else if (type === 'filter') {
              // For filtering, return the raw date string (YYYY-MM-DD)
              return data;
            }
            return data;
          }

        },

        // render: function (data, type, row) {
        //   if (type === 'display' || type === 'filter') {
        //     const toDate = new Date(data);
        //     const formattedDate = toDate.toLocaleDateString('en-US');
        //     return formattedDate;
        //   }
        //   return data;
        // }
        //}
      ]


      const that = this;

      this.dtOptions = {
        // pagingType: "simple",
        // autowidth:'true',
        //dom: '',
        // buttons: [
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        dom: 'lBrtip',

        pagingType: 'full_numbers', // Add pagination dropdown
        // lengthMenu: [10, 20, 30,40,50,60],   // Define the options in the dropdown
        // pageLength: 20,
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
            'organizationId': 1,
            'groupId': 1,
            'institutionId': 1
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.timeTable.listOfTimeTable,

              dataTablesParameters, { headers: globals.HeaderValue1 }
            ).subscribe(resp => {
              if (resp['error'] == false) {

                this.spinner.hide();
                let limit = 10;
                for (let j = 0; j < resp.result.length; j++) {
                  let offSet = (this.page - 1) * limit;
                  resp.result[j].slNo = offSet + 1 + j;
                }

                this.spinner.hide();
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


  @ViewChild('datatableObject') datatableObject: ElementRef;
  isClickInside(elementToCheck: any): boolean {
    return (
      elementToCheck === this.datatableObject
      ||
      this.datatableObject.nativeElement.contains(elementToCheck)
    );
  }

  @ViewChild("preview") template: TemplateRef<any>;
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  documentClickSubscription: any;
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

  xPos: any;
  yPos: any;
  tableElementData: any;
  showContextMenu: boolean;
  someClickHandler(info: any, e): void {
    e.preventDefault();
    this.xPos = e.clientX - this.datatableObject.nativeElement.getBoundingClientRect().left;
    this.yPos = e.clientY - this.datatableObject.nativeElement.getBoundingClientRect().top;
    this.showContextMenu = true;
    this.tableElementData = info;

  }

  onClickEdit(tableDate) {
    let value = {
      // organizationId: tableDate["organizationId"],
      // groupId: tableDate["groupId"],
      update: tableDate["timetableCode"],
      // institutionId: tableDate["institutionId"],
    };
    // var encrypted = this.EncrDecr.set(
    //   "123456$#@$^@1ERF",
    //   tableDate["timetableCode"]
    // );
    localStorage.setItem("timeTableUpdate", tableDate["timetableCode"]);
    this.router.navigate(["/master/time-table"]);
  }

  onClickBack() {
    localStorage.removeItem("timeTableUpdate")
  }

  weekArray: any = [];
  onClickView(data) {
    let temp = {
      "timetableCode": data.timetableCode,
      "organizationId": 1,
      "groupId": 1,
      "institutionId": 1
    }
    this.http
      .post(
        globals.timeTable.getTimeTableDetails,
        JSON.stringify(temp),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.weekArray = [];
          const groupedData = data['result'].timeTableDetail.reduce((result, perioad) => {
            // Check if there is already a group for the current category
            if (!result[perioad.day]) {
              // If not, create a new group
              result[perioad.day] = [];
            }
            // Add the current item to the group
            result[perioad.day].push(perioad);

            return result;
          }, {});
          // Convert the grouped data into an array if needed
          const groupedArray = Object.keys(groupedData).map(key => ({

            name: key,
            perioad: groupedData[key],
            dayName: ''
          }));
          for (let i = 0; i < groupedArray.length; i++) {
            if (groupedArray[i].name == "mon") {
              groupedArray[i].dayName = "Monday"
            }
            if (groupedArray[i].name == "tue") {
              groupedArray[i].dayName = "Tuesday"
            }
            if (groupedArray[i].name == "wed") {
              groupedArray[i].dayName = "Wednesday"
            }
            if (groupedArray[i].name == "thur" || groupedArray[i].name == "thu") {
              groupedArray[i].dayName = "Thursday"
            }
            if (groupedArray[i].name == "fri") {
              groupedArray[i].dayName = "Friday"
            }
            if (groupedArray[i].name == "sat") {
              groupedArray[i].dayName = "Saturday"
            }
            if (groupedArray[i].name == "time") {
              groupedArray[i].dayName = "Time"
            }
          }
          this.weekArray = groupedArray;
        }
      })
  }

  PrintTimeTable() {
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
        @page {
            size: landscape;
        }
        body{
          margin-left:5rem;
          margin-top : 2rem;
        }
        .row{
          text-align: justify;
        }
        </style>
    <body onload="window.print();window.close()">${printContents}  
    </body>   
      </html>`
    );
    popupWin.document.close();
    return false;
  }
}
