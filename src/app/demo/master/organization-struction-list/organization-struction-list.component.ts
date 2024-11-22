import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, Inject, OnInit, SkipSelf, TemplateRef, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, fromEvent } from 'rxjs';
import * as globals from '../../../global'
import { DataTableDirective } from 'angular-datatables';
import { DOCUMENT, DatePipe } from '@angular/common';
import { filter } from 'rxjs/operators';
import { EncrDecrService } from '../../../EncrDecrService.service';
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

/**
 * Institution Structure
 *
 * author = Pooja
 * API Integration Raksha
 *
 * 30-11-2023
 */

@Component({
  selector: 'app-organization-struction-list',
  templateUrl: './organization-struction-list.component.html',
  styleUrls: ['./organization-struction-list.component.scss']
})
export class OrganizationStructionListComponent implements OnInit {
  organizationArray: any = []
  page: number = 1
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject();
  dataTableColomnDef: any;
  performUserPermission: any;
  newArray: any = [];
  constructor(@Inject(DOCUMENT) private document: Document,
    @SkipSelf() private http: HttpClient,
    private activatedRouter: ActivatedRoute,
    private router: Router,
    private EncrDecr: EncrDecrService,
    private spinner: NgxSpinnerService) {

  }
  ngOnInit(): void {
    this.getorglist();
    this.performUserPermission = globals.userPermissionToPerform();
    this.newArray = globals.fetchDataFromLocalStore();
  }



  /**
   * routing to organization structure screen to update data
   * @param id 
   */

  update(id) {
    this.router.navigateByUrl('/master/organization-structure?id=' + id)
  }

  /**
   * to get list of organization struction
   */

  getorglist() {
    setTimeout(() => {
      const self = this;
      this.dataTableColomnDef = [
        {
          title: 'Sl.No',
          data: 'slNo',
        },
        // {
        //   title: 'Organization',
        //   data: 'organizationId'
        // },
        // {
        //   title: 'Group',
        //   data: 'groupId'
        // },
        {
          title: 'Institution Name',
          data: 'institutionName',
          // render: function (data, type, full, meta) {
          //   // if(full.nationality != "INDIAN"){
          //   //   return '<span class="badge badge-info">' + full.patientTitleName + '.' + full.patientName + ' ( ' + full.patientAge + ' / ' + full.genderValueList + ' ) ' + '</span>'
          //   // }
          //   // else {
          //   return full.patientTitleName + '.' + full.patientName + ' ( ' + full.patientAge + ' / ' + full.genderValueList + ' ) '
          //   // }
          // }
        },
        {
          title: 'Institution ShortName/Code',
          data: 'institutionCode'
        },
        {
          title: 'Institution Head',
          data: 'institutionHead'
        },
        // {
        //   title: 'Address',
        //   data: 'address'
        // },
        {
          title: 'Mobile',
          data: 'mobile'
        },
        {
          title: 'Email',
          data: 'email'
        },
        {
          title: 'WebSite',
          data: 'webSite'
        }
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
        dom:'lBrtip',
        pagingType: 'full_numbers', //Add pagination dropdown
        // lengthMenu: [10,20,30,40,50],  //Define the options in the dropdown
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
            'organizationId': this.newArray.organizationId,
            'groupId': this.newArray.groupId
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.InstitutionStructure.listOfAllInstitution,

              dataTablesParameters, { headers: globals.HeaderValue1 }
            ).subscribe(resp => {
              if(resp['error'] == false){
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
              else{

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
      organizationId: tableDate["organizationId"],
      groupId: tableDate["groupId"],
      update: tableDate["id"],
    };
    var encrypted = this.EncrDecr.set(
      "123456$#@$^@1ERF",
      JSON.stringify(value)
    );
    localStorage.setItem("institutionUpdate", encrypted);
    this.router.navigate(["/master/organization-structure"]);
  }

  onClick(){
    localStorage.removeItem("institutionUpdate")
  }
}
