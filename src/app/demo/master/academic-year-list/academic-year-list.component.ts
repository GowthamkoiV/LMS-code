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
  selector: 'app-academic-year-list',
  templateUrl: './academic-year-list.component.html',
  styleUrls: ['./academic-year-list.component.scss']
})
export class AcademicYearListComponent {

  /**
   * system codes
   *
   * author = Pooja
   *
   * 04-12-2023
   */

  academicArray: any = []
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
  newArray: any = [];
  constructor(@Inject(DOCUMENT) private document: Document, private activatedRouter: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private spinner: NgxSpinnerService) {

  }
  ngOnInit() {
    this.performUserPermission = globals.userPermissionToPerform();
    this.newArray = globals.fetchDataFromLocalStore()
    /**
     * displaying academic list using datatables
     */

    setTimeout(() => {
      const self = this;
      this.dataTableColomnDef = [

        {
          title: 'Sl.No',
          data: 'slNo',
        },
        // {
        //   title: 'Academic Year',
        //   data: 'academicYear'
        // },
        {
          title: 'Academic Year From',
          data: 'fromYear'
        },
        {
          title: 'Academic Month From',
          data: 'fromMonthName'
        },
        {
          title: 'Academic Year To',
          data: 'toYear'
        },
        {
          title: 'Academic Month To',
          data: 'toMonthName'
        }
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
        pagingType: 'full_numbers', //Add pagination drop
        // pageLength: [10,20,30,40,50,60], //Define the options in the dropdown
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
            "institutionId":  this.newArray.institutionId,
            // "codeType": "",
            // "codeTypeDesc": "",
            // "codeId": ""
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.AcademicYearMaster.listAcademicYear,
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
   * updating academic year and month
   * @param id 
   */


  updateAcademicDetails(id) {
    this.router.navigateByUrl('/master/acadmic-year?id=' + id)
  }

}
