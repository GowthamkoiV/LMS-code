import { Component, ElementRef, OnInit, ViewChild, Renderer2, Inject } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from "@angular/common/http"
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Subject, filter, fromEvent } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { DOCUMENT } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';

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
  selector: 'app-exam-result-list',
  templateUrl: './exam-result-list.component.html',
  styleUrls: ['./exam-result-list.component.scss']
})
export class ExamResultListComponent {

  /**
* Syllabus List
*
* Author = Pooja
*
* 21-12-2023
*/

  page: number = 1
  dtOptions: any = {};
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  dataTableColomnDef: any;
  dataTable: any;
  dtOptions1: any = {};
  dtTrigger: Subject<any> = new Subject();
  dtTrigger1: Subject<any> = new Subject();
  showContextMenu: boolean;
  documentClickSubscription: any;
  localStorageData: any = [];
  performUserPermission: any;
  constructor(private activatedRouter: ActivatedRoute, private spinner: NgxSpinnerService, private router: Router, private http: HttpClient, @Inject(DOCUMENT) private document: Document,) {

  }

  ngOnInit() {

    this.localStorageData = globals.fetchDataFromLocalStore()
    this.performUserPermission = globals.userPermissionToPerform();
    /**
     * displaying syllabus list using datatables
     */

    setTimeout(() => {
      const self = this;
      this.dataTableColomnDef = [
        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'Student Id',
          data: 'studentId'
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
          title: 'Course',
          data: 'courseCodeVal'
        },
        {
          title: 'Class',
          data: 'classval'
        },
        {
          title: 'Semester',
          data: 'semesterCodeVal',
        },
        {
          title: 'Section',
          data: 'sectionVal'
        },
        {
          title: 'Exam Type',
          data: 'examval'
        },
        {
          title: 'grade',
          data: 'grade',
        },
      ];



      const that = this;

      this.dtOptions = {
        //dom: '',
        // buttons: [ 
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        dom:'lBrtip',
        pagingType: 'full_numbers',
        // pageLength: [10,20,30,40,50,60],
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
          }

          dataTablesParameters = { ...dataTablesParameters, ...payload }
          this.spinner.show();
          setTimeout(() => {
            this.spinner.hide();
          }, 1500);
          that.http
            .post<DataTablesResponse>(
              globals.examResult.listExamResult,
              dataTablesParameters, { headers: globals.HeaderValue1 }
            ).subscribe(resp => {
              if (resp['error'] == false) {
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
              } else {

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
   * redirecting to syllabus create screen to update syllabus details using id 
   * @param id 
   */

  updateExamDetails(id) {
    this.router.navigateByUrl('/course/exam-result?id=' + id);
  }


  //view documents
  ImageView: any;
  ViewUpload(value) {

    // if (this.fileDetails.files) {
    //   value = this.fileDetails.files;
    // }
    // else {
    //   value = this.markSheetData;
    // }

    this.ImageView = value;
    // this.ImageView = this.sanitizer.bypassSecurityTrustResourceUrl(value);
    let printContents, popupWin;
    popupWin = window.open("", "_blank", "top=0,left=0,height=100%,width=auto");
    popupWin.document.open();
    popupWin.document.write(`
          <html>
            <head>
            </head>
            <style>
            </style>
        <body>
        <object data="${value}" width="100%" height="501" style="height: 100vh;"></object>
        </body>
          </html>`);
    popupWin.document.close();
  }

}
