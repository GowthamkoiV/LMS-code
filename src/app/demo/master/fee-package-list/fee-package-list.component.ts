import { Component, ElementRef, OnInit, ViewChild, Renderer2, Inject } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from "@angular/common/http"
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
import { Subject, filter, fromEvent } from 'rxjs';
import { DataTableDirective } from 'angular-datatables';
import { NgxSpinnerService } from 'ngx-spinner';
import { DOCUMENT } from '@angular/common';
import Swal from 'sweetalert2';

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
  selector: 'app-fee-package-list',
  templateUrl: './fee-package-list.component.html',
  styleUrls: ['./fee-package-list.component.scss']
})

export class FeePackageListComponent {

  /**
  * Fee PackageT List
  *
  * Author = Pooja
  *
  * 16-01-2024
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
  newArray: any = []
  constructor(@Inject(DOCUMENT) private document: Document, private activatedRouter: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private spinner: NgxSpinnerService) {

  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore();
    this.performUserPermission = globals.userPermissionToPerform();
    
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
          title: 'Package Name',
          data: 'packageName'
        },
        {
          title: 'Academic Year',
          data: 'academicYear'
        },
        {
          title: 'Graduation Type',
          data: 'graduationTypeDesc'
        },
        {
          title: 'Course',
          data: 'courseName'
        },
        {
          title: 'Department Type',
          data: 'departmentName'
        },
        {
          title: 'Stream',
          data: 'streamName'
        },
        {
          title: 'Class / Year',
          data: 'yearDesc'
        },
        {
          title: 'Semester',
          data: 'semesterDesc',
        },
        {
          title: 'Total Amount',
          data: 'totalAmount'
        },
        {
          title: 'Status',
          data: 'isActive',
          render: function (data, type, full, meta) {
            if (full.isActive === 1) {
              return '<label class="form-check form-switch"><input type="checkbox" class="form-check form-switch" checked data-toggle="toggle" data-on="On" data-off="Off" disabled></label>';
            }
            else {
              return '<label class="form-check form-switch"><input type="checkbox" class="form-check form-switch" data-toggle="toggle" data-on="On" data-off="Off" disabled></label>'
            }
          }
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
        pagingType: 'full_numbers',
        dom: 'lBrtip',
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
              globals.feePackage.listFeePackage,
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

  updateFeePackageDetails(id) {
    this.router.navigateByUrl('/master/fee-package?id=' + id);
  }

  activeValue: any
  isDeleted: any
  activateObj: any = {}
  activateUser(data) {
    if (data.isActive == 1) {
      this.activeValue = 0,
        this.isDeleted = 1
    } else {
      this.activeValue = 1
      this.isDeleted = 0
    }
    this.activateObj['organizationId'] = this.newArray.organizationId
    this.activateObj['groupId'] = this.newArray.groupId
    this.activateObj['institutionId'] = this.newArray.institutionId
    this.activateObj['id'] = data.id
    this.activateObj['packageCode'] = data.packageCode
    this.activateObj['isActive'] = this.activeValue
    this.activateObj['isDeleted'] = this.isDeleted
    this.http.post(globals.feePackage.statusUpdate, JSON.stringify(this.activateObj)).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          })
          location.reload();
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

}
