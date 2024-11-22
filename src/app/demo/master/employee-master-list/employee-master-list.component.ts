import { Component, OnInit, ViewChild, ElementRef, Inject, ViewChildren } from '@angular/core';
import { DataTableDirective } from 'angular-datatables';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Subject, fromEvent } from 'rxjs';
import * as globals from '../../../global';
import { HttpClient } from "@angular/common/http"
import { Router } from '@angular/router';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';
import { take } from "rxjs/operators";
import { DOCUMENT, DatePipe } from '@angular/common';
import { CompressImageService } from 'src/app/compress-image.service';
// import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import Swal from 'sweetalert2';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import { filter } from 'rxjs/operators';
import { NgxSpinnerService } from 'ngx-spinner';
import { NgZone } from '@angular/core';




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
  selector: 'app-employee-master-list',
  templateUrl: './employee-master-list.component.html',
  styleUrls: ['./employee-master-list.component.sass']
})
export class EmployeeMasterListComponent implements OnInit {
  @ViewChild(DataTableDirective, { static: false })
  // public Editor = ClassicEditor;
  dtElement: DataTableDirective;
  dataTable: any; employetype: any; editor: any;
  dtOptions: any = {}; location: any;
  dtTrigger: Subject<any> = new Subject();
  employeelistArray: any; department: any; employeemasterlistForm: any
  @ViewChild('closebuttonUpload') closebuttonUpload;
  @ViewChild('closebuttonUploadSalary') closebuttonUploadSalary;
  @ViewChild('closebuttonckeditor') closebuttonckeditor;
  templateCode: any; empName: any
  currentPageNumber: number = 1;
  employeGroup: any;
  page: number = 1

  @ViewChildren(DataTableDirective)
  datatableElements: any;

  // @ViewChild(DataTableDirective, { static: false })
  // datatableElements1: DataTableDirective;

  dataTableColomnDef: any;
  showContextMenu: boolean;
  showContextMenus: boolean;

  dtOptions1: any = {}
  dtTrigger1: Subject<any> = new Subject();
  dataTableColomnDef1: any;
  datatableElement1: DataTableDirective;
  documentClickSubscription: any;
  userType: string = 'R0002'; 
  documentClickSubscriptions: any;
  



  constructor(@Inject(DOCUMENT) private document: Document,
    private fb: UntypedFormBuilder,
    private http: HttpClient,
    private router: Router,
    private compressImage: CompressImageService,
    private EncrDecr: EncrDecrService,
    private spinner: NgxSpinnerService) {

  }
  newArray: any = [];
  excelData: any = [];
  PermissionArray: any;
  permissionDelete: boolean;
  file: any;
  // userType: any  = 'R0002';
  performUserPermission: any;
  ngOnInit(): void {
    this.performUserPermission = globals.userPermissionToPerform();
    this.newArray = globals.fetchDataFromLocalStore();
    /**
     * displaying course list using datatables
     */

    this.getEmpStdlist()

    this.PermissionArray = globals.sideDetails();
    // if (this.PermissionArray.delete == 1 || this.newArray.isSuperAdmin == 1) {
    //   this.permissionDelete = false
    // } else {
    //   this.permissionDelete = false
    // }
    // this.getEmployeeList();
    if(localStorage.getItem("empUserType")){
      let userTypeValue = JSON.parse(localStorage.getItem("empUserType"))
      this.userType = userTypeValue.userType
    } else {
      this.userType = "R0002"
    }
  }
  selectTab(tabName: string) {
    this.userType = tabName;
  }

  updateEmployeeDetails(id,data) {
     let tabuserType = {
      'userType': data.userType
     }
    localStorage.setItem('empUserType', JSON.stringify(tabuserType));
    this.router.navigateByUrl('/master/employee-master?id=' + id);
  }

  getEmpStdlist() {

    setTimeout(() => {
      const self = this;

      // employee list 
      this.dataTableColomnDef = [

        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'User Type',
          data: 'roleTypeValue'
        },
        {
          title: 'Display Name',
          data: 'displayName'
        },
        {
          title: 'Department',
          data: 'departmentName',
        },
        {

          title: 'Designation',
          data: 'Designation'
        },
        {
          title: 'Mobile Number',
          data: 'mobileNumber'
        },
        {
          title: 'Gender',
          data: 'genderValue'
        },
        {
          title: 'Email Id',
          data: 'emailId'
        },
        {
          title: 'Employment Type',
          data: 'empType'
        },
        {
          title: 'Status',
          data: 'userActiveStaus',
          render: function (data, type, full, meta) {
            if (full.userActiveStaus === 1) {
              return '<label class="form-check form-switch"><input type="checkbox" class="form-check form-switch" checked data-toggle="toggle" data-on="On" data-off="Off" disabled></label>';
            }
            else {
              return '<label class="form-check form-switch"><input type="checkbox" class="form-check form-switch" data-toggle="toggle" data-on="On" data-off="Off" disabled></label>'
            }
          }
        }
      ];

      // student list 
      this.dataTableColomnDef1 = [

        {
          title: 'Sl.No',
          data: 'slNo',
        },
        {
          title: 'User Type',
          data: 'roleTypeValue'
        },
        {
          title: 'Student Reg Id',
          data: 'stdRegnId',
        },
        {
          title: 'Display Name',
          data: 'displayName'
        },
        {
          title: 'Department',
          data: 'departmentName',
        },
        {
          title: 'Mobile Number',
          data: 'mobileNumber'
        },
        {
          title: 'Gender',
          data: 'genderValue'
        },
        {
          title: 'Email Id',
          data: 'emailId'
        },
        {
          title: 'Status',
          data: 'userActiveStaus',
          render: function (data, type, full, meta) {
            if (full.userActiveStaus === 1) {
              return '<label class="form-check form-switch"><input type="checkbox" class="form-check form-switch" checked data-toggle="toggle" data-on="On" data-off="Off" disabled></label>';
            }
            else {
              return '<label class="form-check form-switch"><input type="checkbox" class="form-check form-switch" data-toggle="toggle" data-on="On" data-off="Off" disabled></label>'
            }
          }
        }
      ];


      const that = this;

      // employee list 
      this.dtOptions = {
        // dom: '',
        // buttons: [
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        dom: 'lBrtip',
        pagingType: 'full_numbers', //Adding pagination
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
            "institutionId": this.newArray.institutionId,
            "userType": "Employee"
          }
          this.spinner.show();
          dataTablesParameters = { ...dataTablesParameters, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.EmployeeMaster.employeeList,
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


      // student list 
      this.dtOptions1 = {
        // dom: '',
        // buttons: [
        //   'copy',
        //   'print',
        //   'excel',
        //   'pdf'
        // ],
        dom: 'lBrtip',
        pagingType: "full_numbers",
        searchable:true,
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
        ajax: (dataTablesParameters1: any, callback) => {
          let payload = {
            "organizationId": this.newArray.organizationId,
            "groupId": this.newArray.groupId,
            "institutionId": this.newArray.institutionId,
            "userType": "Student"
          }
          dataTablesParameters1 = { ...dataTablesParameters1, ...payload }
          that.http
            .post<DataTablesResponse>(
              globals.EmployeeMaster.employeeList,
              dataTablesParameters1, { headers: globals.HeaderValue1 }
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
        columns: this.dataTableColomnDef1,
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

      // employee list 
      this.dtTrigger.next(this.dtOptions)

      this.datatableElements.forEach((element, index) => {
        if (index == 0) {
          element.dtInstance.then((dtInstance: DataTables.Api) => {
            dtInstance.columns().every(function () {
              const column = this;
              $('input', this.footer()).on('input', function () {
                const value = '^' + $.fn.dataTable.util.escapeRegex($(this).val() as string);
                column.search(value ? value : '', true, false).draw();
              });
            });
          });
        } else if (index == 1) {
          this.dtTrigger1.next(this.dtOptions1)
          element.dtInstance.then((dtInstance: DataTables.Api) => {
            dtInstance.columns().every(function () {
              const column = this;
              $('input', this.footer()).on('input', function () {
                const value = '^' + $.fn.dataTable.util.escapeRegex($(this).val() as string);
                column.search(value ? value : '', true, false).draw();
              });
            });
          });
  
        }
      });
    }, 0)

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
    this.showContextMenus = true;
    this.tableElementData = info;

  }
  @ViewChild('datatableObject') datatableObject: ElementRef;
  @ViewChild('datatableObjects') datatableObjects: ElementRef;
  isClickInside(elementToCheck: any): boolean {
    return (
      elementToCheck === this.datatableObject
      ||
      this.datatableObject.nativeElement.contains(elementToCheck)
    );
  }


  reloadPage() {
    localStorage.removeItem('employeeDetails');
    this.location.reload();

  }

  handlePageChange(e) {
    this.page = e;
    this.currentPageNumber = e;
    this.getlist();
  }
  senddata(id, employeeCode, departmentName, Designation, dateOfJoining, displayName, locationPosted) {

    if (id) {
      this.router.navigate([
        "hr-and-payroll-management/separation-screen", { Id: id, EmployeeCode: employeeCode, DepartmentName: departmentName, DesigNation: Designation, DateOfJoining: dateOfJoining, DisplayName: displayName, Location: locationPosted }]
      );
    }
  }

  onClick() {
    this.employetype = ""
    this.department = ""
    this.location = ""
    this.empName = ""
    this.empCode = ""
    this.getlist();
    this.employeemasterlistForm.reset();
  }

  emplistObj = {};
  empCode: any;
  getlist() {
    this.emplistObj["institutionId"] = this.newArray.institutionId;
    this.emplistObj["organizationId"] = this.newArray.organizationId;
    this.emplistObj["groupId"] = this.newArray.groupId;
    this.loading = true;
    this.http.post(globals.EmployeeMaster.employeeList, JSON.stringify(this.emplistObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.employeelistArray = data['result'];
          this.totalCount = data['pageCount'];
          let limit = 10;
          for (let j = 0; j < this.employeelistArray.length; j++) {
            let offSet = (this.page - 1) * limit;
            this.employeelistArray[j].slNo = offSet + 1 + j;
          }
          // this.loading = false;
        }
        else {
          Swal.fire({
            text: 'something went wrong',
            iconHtml: '<img src="./../../../assets/images/loading/browser.png"></img>',
          })
        }
      });
  }

  activateObj: any = {}
  activeValue: any
  activateUser(data) {
    if (data.userActiveStaus == 1) {
      this.activeValue = 0
    } else {
      this.activeValue = 1
    }
    this.activateObj['organizationId'] = this.newArray.organizationId
    this.activateObj['groupId'] = this.newArray.groupId
    this.activateObj['institutionId'] = this.newArray.institutionId
    this.activateObj['id'] = data.id
    this.activateObj['employeeId'] = data.employeeId
    this.activateObj['isActive'] = this.activeValue
    if (this.activeValue == 1) {
      this.activateObj['isDeleted'] = 0
    } else {
      this.activateObj['isDeleted'] = 1
    }
    this.http.post(globals.EmployeeMaster.activateInactivateUser, JSON.stringify(this.activateObj)).subscribe(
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

  excelDataList: any = [];
  download() {
    let list = {
      'organizationId': this.newArray.organizationId,
      'institutionId': this.newArray.institutionId,
      'groupId': this.newArray.groupId
    }
    this.http.post(globals.EmployeeMaster.downloadSalaryExcel, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.excelDataList = data['result']
        let excelArray = [{}]
        for (let i = 0; i < data['result'].length; i++) {
          excelArray[0][data['result'][i]] = ''
        }


        const csvData = XLSX.utils.sheet_to_csv(excelArray);
        // const csvBlob = new Blob([csvData], { type: 'text/csv;charset=utf-8;' });
        // FileSaver.saveAs(csvBlob, 'data.csv');
        const worksheet = XLSX.utils.json_to_sheet(excelArray);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        const excelBuffer: any = XLSX.write(workbook, {
          bookType: 'csv',
          type: 'array',
        });
        const csvBlob = new Blob([excelBuffer], { type: 'application/octet-stream' });
        FileSaver.saveAs(csvBlob, 'SalaryStructure.csv');
      }
    )
  }

  files: any;
  clearList() {
    this.files = '';
  }
  value: any = {}; DocFileArray: any = [];
  uploadSubmits() {
    this.file
    this.value['file'] = this.DocFileArray;
    this.value['formCode'] = "PG0001";
    // this.value['docId'] = this.newArray.userId;
    this.value['organizationId'] = this.newArray.organizationId;
    this.value['institutionId'] = this.newArray.institutionId;
    this.value['groupId'] = this.newArray.groupId;
    this.value['userId'] = "LMS0001";

    this.http.post(globals.EmployeeMaster.uploadSalaryExcel, JSON.stringify(this.value), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
          this.getEmpStdlist();
          this.DocFileArray = [];
          this.files = ""; 
          this.value = {};
          this.closebuttonUploadSalary.nativeElement.click();
          // this.router.navigateByUrl(
          //   "/hr-and-payroll-management/monthlyAttendance-list"
          // );
          this.value = {}
        }
        else {
          this.DocFileArray = [];
          this.files = ""; 
          this.value = {};
          this.closebuttonUploadSalary.nativeElement.click();
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });

        }
      }
    )
  }
  documentType: any;
  onFileChanges(event) {
    this.DocFileArray = [];
    this.files = ""; 
    var fileData = [];
    fileData = event.target.files;


    if (event.target.files && event.target.files[0]) {
      fileData = event.target.files;

      for (let i = 0; i < fileData.length; i++) {
        let TemFiles: any = [];
        let fileDetails = {};
        var reader = new FileReader();

        reader.onload = (event: any) => {
          TemFiles.push(event.target.result);

        }
        reader.readAsDataURL(event.target.files[i]);
        fileDetails['name'] = fileData[i].name;
        this.file = fileData[i].name;
        fileDetails['size'] = fileData[i].size;
        fileDetails['type'] = fileData[i].type;
        this.documentType = fileData[i].type;
        fileDetails['files'] = TemFiles;


        this.DocFileArray.push(fileDetails);


      }
    }

  }


  // resend link api 
  getResentLink(data) {
    let list = {
      'organizationId': data.organizationId,
      'institutionId': data.institutionId,
      'groupId': data.groupId,
      'employeeId': data.employeeId,
      'url': globals.OriginGlobal,
      'emailId': data.emailId,
    }

    this.http.post(globals.EmployeeMaster.resendTempLink, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          })
        }
      }
    )
  }

  downloadExcel(): void {

    this.http.post(globals.EmployeeMaster.downloadDoc, { headers: globals.HeaderValue1 }).subscribe(
      data => {
        const headerRow = data['result'].allColumnsArray;
        const detailRow = data['result'].dummyRow;

        const worksheetData = [headerRow, detailRow]; // Combine header and detail rows
        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(worksheetData, { skipHeader: true });

        const workbook: XLSX.WorkBook = { Sheets: { 'sampleEmpMaster': worksheet }, SheetNames: ['sampleEmpMaster'] };
        const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

        this.saveAsExcelFile(excelBuffer, 'sampleEmpMaster');
      })
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const data: Blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    const a: HTMLAnchorElement = document.createElement('a');
    const url: string = window.URL.createObjectURL(data);
    a.href = url;
    a.download = `${fileName}.xlsx`;
    a.click();

    window.URL.revokeObjectURL(url);
    a.remove();
  }


  documentUploadArray: any = []
  fileToUpload: any;
  // DocFileArray: any = [];
  // documentType: any;
  onFileChange(event) {
    if (event.target.files && event.target.files[0]) {
      var fileData = event.target.files;


      for (let i = 0; i < fileData.length; i++) {
        let TemFiles: any = [];
        let fileDetails = {};
        var reader = new FileReader();

        reader.onload = (event: any) => {
          TemFiles.push(event.target.result);

        }
        reader.readAsDataURL(event.target.files[i]);
        fileDetails['name'] = fileData[i].name;
        this.file = fileData[i].name;
        fileDetails['size'] = fileData[i].size;
        fileDetails['type'] = fileData[i].type;
        this.documentType = fileData[i].type;
        fileDetails['files'] = TemFiles;


        this.DocFileArray.push(fileDetails);


      }
    }

  }
  ResetDocument() {
    // this.uplaodDocumentForm.reset();
  }
  loading: boolean; totalCount: any; empListObj: any = {};
  getEmployeeList() {
    this.loading = true;
    this.empListObj['organizationId'] = this.newArray.organizationId;
    this.empListObj['institutionId'] = this.newArray.institutionId;
    this.empListObj['groupId'] = this.newArray.groupId;
    this.empListObj['userType'] = "Student";
    // this.empListObj['page'] = this.page;
    // this.empListObj['employmentType'] = this.employetype;
    // this.empListObj['employeeCode'] = this.empCode ? this.empCode : this.newArray.employeeCode;
    // this.empListObj['currentDepartment'] = this.department;
    // this.empListObj['locationPosted'] = this.location;

    this.http.post(globals.EmployeeMaster.employeeList, JSON.stringify(this.empListObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data['error'] == false) {
          this.employeelistArray = data['result'];
          data = data['result'];
          this.totalCount = data['pageCount'];
          let limit = 10;
          for (let j = 0; j < this.employeelistArray.length; j++) {
            let offSet = (this.page - 1) * limit;
            this.employeelistArray[j].slNo = offSet + 1 + j;
          }
          // this.dtTrigger.next();
          this.loading = false;
        }
        else {
          Swal.fire({
            text: 'something went wrong',
            iconHtml: '<img src="./../../../assets/images/loading/browser.png"></img>',
          })
        }
      }, (error) => {
        this.loading = false;
        Swal.fire(
          {
            text: 'something went wrong',
            iconHtml: '<img src="./../../../assets/images/loading/browser.png"></img>',
          }
        );
      }
    );

  }


  uploadSubmit() {
    this.file
    this.value['file'] = this.DocFileArray;
    this.value['formCode'] = "PG0001";
    // this.value['docId'] = this.newArray.userId;
    this.value['organizationId'] = this.newArray.organizationId;
    this.value['institutionId'] = this.newArray.institutionId;
    this.value['groupId'] = this.newArray.groupId;
    this.value['userId'] = this.newArray.loginId;
    this.value['url'] = globals.OriginGlobal;

    this.http.post(globals.EmployeeMaster.documentUpload, JSON.stringify(this.value), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
          this.getEmployeeList()
          this.router.navigate(["/master/employee-master-list"])
          this.DocFileArray = [];
          this.closebuttonUpload.nativeElement.click();
          this.file = ""

        }
        else {
          this.files = ""; 
          this.DocFileArray = [];
          this.closebuttonUpload.nativeElement.click();
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });

        }
      }
    )
  }
  id: any; employeeCode: any;
  update(data) {
    // this.id = data.id;
    // this.employeeCode = data.employeeCode
    // this.router.navigate(['hr-and-payroll-management/add-employee', { id: this.id, employeeCode: this.employeeCode }]);
    let list = {
      "employeeCode": data.employeeCode,
      "id": data.id,

    }
    var encrypted = this.EncrDecr.set('123456$#@$^@1ERF', JSON.stringify(list));
    localStorage.setItem('employeeDetails', encrypted);
    this.router.navigate(["hr-and-payroll-management/add-employee"]);
  }

  clear() {
    this.file = ""
  }
  swalMessage: any;
  activeStatus1: any;
  updateStatus(data) {
    if (data.isActive == 1) {
      this.activeStatus1 = 0;
      this.swalMessage = 'If you De-Activate this Employee,he/she will not be able to login'
    } else if (data.isActive == 0) {

      this.activeStatus1 = 1;
      this.swalMessage = 'Are you sure, you want active this employee'
    }
    let list = {
      "employeeCode": data.employeeCode,
      "activeStatus": this.activeStatus1,
      "organizationId": data.organizationId,
      "institutionId": data.institutionId,
      "groupId": data.groupId,
      "locationPosted": data.locationPosted,
    }

    Swal.fire({
      text: `${this.swalMessage}`,
      // text: "The De-Activated Drug will avaliable for sales untill the stock gets over",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        this.http.post(globals.EmployeeMaster.blockEmp, JSON.stringify(list), { headers: globals.HeaderValue1 }).subscribe(
          data => {
            if (data['error'] == false) {
              Swal.fire({
                text: data['message'],
                icon: 'success'
              });
              this.getEmployeeList()
              // this.router.navigate(['/pharmacy-management/pharmacy-sales-list']);
            }
            else {
              Swal.fire({
                text: data['message'],
                icon: 'error'
              });
            }
          }
        )
      }
      if (result.dismiss === Swal.DismissReason.cancel) {
        this.getEmployeeList()
      }
    });


  }
  // get template to send mail
  tempempObj: any = {}; tempemployeelistArray: any = []; textEditor: any;
  empEmail: any = []
  getTemplate(list, data) {
    this.textEditor = '';
    this.tempempObj['organizationId'] = this.newArray.organizationId;
    this.tempempObj['institutionId'] = this.newArray.institutionId;
    this.tempempObj['groupId'] = this.newArray.groupId;
    this.tempempObj['page'] = this.page;
    this.tempempObj['id'] = list.id;
    this.tempempObj['menuId'] = list.menuId;
    this.tempempObj['formCode'] = list.formCode;
    this.tempempObj['templateCode'] = list.templateCode;
    this.http.post(globals.EmployeeMaster.getTemplate, JSON.stringify(this.tempempObj), { headers: globals.HeaderValue1 }).subscribe(
      (data: { result: any }) => {
        if (data['error'] == false) {
          this.tempemployeelistArray = data['result'];
          this.textEditor = this.tempemployeelistArray[0].editor;
        }
      })
    this.empEmail.push(data)
  }

  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '200px',
    minHeight: '0',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Enter text here...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' }
    ],
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ],
  }


  data: any; mailSent: boolean = false;
  childArray: any = [];
  SendMail() {
    this.childArray = this.empEmail
    let obj = {
      "organizationId": this.newArray.organizationId,
      "institutionId": this.newArray.institutionId,
      "groupId": this.newArray.groupId,
      "sendTo": this.childArray,
      "content": this.textEditor
    };
    this.http.post(globals.EmployeeMaster.sendMailToCandidate, JSON.stringify(obj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          Swal.fire({
            text: data['message'],
            icon: 'success'
          });
          this.textEditor = []
          this.closebuttonckeditor.nativeElement.click();
          this.router.navigate(["/hr-and-payroll-management/employee-master"]);
        } else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
        }
      }
    )
    this.mailSent = true;
  }


  clearmodel() {
    this.textEditor = ""
    this.router.navigate(["/hr-and-payroll-management/employee-master"]);
  }

}

