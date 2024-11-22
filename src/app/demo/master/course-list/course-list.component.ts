import { Component, ElementRef, OnInit, ViewChild, Renderer2, Inject } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from "@angular/common/http"
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Subject, filter, fromEvent } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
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
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.scss']
})
export class CourseListComponent {

  /**
  * Course List
  *
  * Author = Pooja
  *
  * 05-12-2023
  */

  page: number = 1
  dtOptions: DataTables.Settings = {};
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  dataTableColomnDef: any;
  dataTable: any;
  dtOptions1: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject();
  dtTrigger1: Subject<any> = new Subject();
  showContextMenu: boolean;
  performUserPermission: any;
  documentClickSubscription: any;
  newArray: any = [];
  constructor(@Inject(DOCUMENT) private document: Document, private activatedRouter: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private spinner: NgxSpinnerService) {

  }


  ngOnInit() {
    // let temp = {
    //   add: 1,
    //   edit: 1,
    //   update: 1,
    //   view: 1
    // }
    // localStorage.setItem("userpermisson", JSON.stringify(temp))
    this.performUserPermission = globals.userPermissionToPerform();
    this.newArray = globals.fetchDataFromLocalStore();
    /**
     * displaying course list using datatables
     */

    setTimeout(() => {
      const self = this;
      this.dataTableColomnDef = [

        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'Academic Year',
          data: 'academicYear'
        },
        {
          title: 'Graduation Type',
          data: 'graduationTypeVal'
        },
        {
          title: 'Department',
          data: 'departmentName'
        },
        {
          title: 'Course',
          data: 'courseVal'
        },
        {
          title: 'Stream',
          data: 'streamName'
        },
        {
          title: 'Class / Year',
          data: 'yearVal'
        },
        {
          title: 'Semester',
          data: 'semesterVal',
        },
        {
          title: 'Section',
          data: 'sectionVal'
        },
        {
          title: 'Subject',
          data: 'subjectCodeVal'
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
          // title: 'From Date',
          // data: 'fromDate',
          // /**
          //  * changing the date formate 
          //  * @param data 
          //  * @param type 
          //  * @param row 
          //  * @returns 
          //  */
          // render: function (data, type, row) {
          //   if (type === 'display' || type === 'filter') {
          //     const toDate = new Date(data);
          //     const formattedDate = toDate.toLocaleDateString('en-US');
          //     return formattedDate;
          //   }
          //   return data;
          // }
        },
        {
          title: 'To Date',
          data: 'toDate',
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
          // title: 'To Date',
          // data: 'toDate',
          // /**
          //  * changing the date formate 
          //  * @param data 
          //  * @param type 
          //  * @param row 
          //  * @returns 
          //  */
          // render: function (data, type, row) {
          //   if (type === 'display' || type === 'filter') {
          //     const toDate = new Date(data);
          //     const formattedDate = toDate.toLocaleDateString('en-US');
          //     return formattedDate;
          //   }
          //   return data;
          // }
        }
      ];



      const that = this;

      this.dtOptions = {
        dom: 'lBrtip',
        // buttons: [
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        // pageLength: 20,  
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
            // "codeType": "",
            // "codeTypeDesc": "",
            // "codeId": ""
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.CourseMaster.listCourse,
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

  /**
   * redirecting to course create screen to update course details using id 
   * @param id 
   */

  updateCourseDetails(id) {
    this.router.navigateByUrl('/master/course-master?id=' + id);
  }

}
