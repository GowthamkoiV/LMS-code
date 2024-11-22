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
  selector: 'app-syllabus-list',
  templateUrl: './syllabus-list.component.html',
  styleUrls: ['./syllabus-list.component.scss']
})
export class SyllabusListComponent {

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
  performUserPermission: any;
  documentClickSubscription: any;
  newArray : any = []

  constructor(private activatedRouter: ActivatedRoute, @Inject(DOCUMENT) private document: Document,
    private router: Router,
    private http: HttpClient,
    private spinner: NgxSpinnerService) {

  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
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
          title: 'Academic year',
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
          data: 'streamVal'
        },
        {
          title: 'Class',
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
          data: 'subjectValue'
        },
        {
          title: 'Chapter',
          data: 'chapter',
        },
      ];



      const that = this;

      this.dtOptions = {
       // dom: '',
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
            "organizationId": this.newArray.organizationId,
            "groupId": this.newArray.groupId,
            "institutionId": this.newArray.institutionId,
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.SyllabusMaster.listSyllabus,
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

  /**
   * redirecting to syllabus create screen to update syllabus details using id 
   * @param id 
   */

  updateSyllabusDetails(id) {
    this.router.navigateByUrl('/master/syllabus-master?id=' + id);
  }

}
