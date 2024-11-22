import { Component, Renderer2 } from '@angular/core';
import * as globals from '../../../global';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
  selector: 'app-academic-year',
  templateUrl: './academic-year.component.html',
  styleUrls: ['./academic-year.component.scss']
})
export class AcademicYearComponent {
  /**
   * Academic Year Master
   *
   * author = Pooja
   *
   * 04-12-2023
   */
  academicFromYearSelected: boolean = false; 
  isEditMode: boolean = false;
  AcademicForm: UntypedFormGroup
  academicYears: any = []
  academicyear: any = {
    selectedToMonthYear: '',
    selectedFromMonthYear: ''
  }
  academicyearchild: any = []
  id: any;
  year: any
  startYear: any
  endYear: any
  fromYear: string;
  toYear: string;
  fromMonth: any;
  toMonth: any;
  hideIdUi: boolean = false
  fromYears: any;
  toYears: any;
  fromMonths: any;
  toMonths: any;
  updateAcademicYear: boolean;
  submitAcademicYear: boolean;
  updateAcademicYearvalid: number = 0;
  newArray: any = []
  constructor(private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private activatedRouter: ActivatedRoute,
    private toastr: ToastrService,
    private renderer: Renderer2,
    private spinner: NgxSpinnerService) {
    // this.AcademicForm = fb.group({
    //   // year: ['', Validators.required],
    // startYear: ['', Validators.required],
    // endYear: ['', Validators.required],
    // })
    this.newArray = globals.fetchDataFromLocalStore()
    this.activatedRouter.queryParams.subscribe(tableElementData => {
      this.id = tableElementData['id']
      if (this.id) {
        this.hideIdUi = true;
        this.getDetails(tableElementData);
      }
    })
  }

  ngOnInit() {
    this.newArray = globals.fetchDataFromLocalStore()
    this.spinner.hide();
  }

  UpdateonMonthYearChange() {
    // Split the value into an array using the '-' as a delimiter
    const part = this.startYear.split('-');
    const parts = this.endYear.split('-');

    // Extract the year and month
    this.fromYear = part[0];
    this.toYear = parts[0];
    this.fromMonth = part[1];
    this.toMonth = parts[1];
    const yearNumeric = parseInt(this.fromYear, 10);
    const monthNumeric = parseInt(this.fromMonth, 10);
    const yeartoNumeric = parseInt(this.toYear, 10);
    const monthtoNumeric = parseInt(this.toMonth, 10);
    if ((!(monthNumeric > monthtoNumeric) && (yearNumeric >= yeartoNumeric))) {
      Swal.fire({
        title: 'Please Enter Valid Month & Year..!',
        icon: 'warning'
      });
      this.endYear = "";
      this.updateAcademicYearvalid = 0
      return
    }
    // else if ((monthNumeric < monthtoNumeric) && (yearNumeric > yeartoNumeric)) {
    else if ((!(monthNumeric < monthtoNumeric) && (yearNumeric <= yeartoNumeric))) {
      Swal.fire({
        // title: 'Please Enter Valid Month & Year..!',
        icon: 'warning'
      });
      this.startYear = this.startYear;
      this.endYear = "";
      this.updateAcademicYearvalid = 0
      return
    }
    else {
      this.updateAcademicYearvalid = 1
    }
  }

  getToday(): string {
    return new Date().toISOString().split("T")[0];
  }
  /**
   * adding academic line items
   */

  addacademicItems() {
    if (this.academicyear.selectedFromMonthYear && this.academicyear.selectedToMonthYear) {
      if (this.academicyear.selectedToMonthYear < this.academicyear.selectedFromMonthYear) {
        this.toastr.error("Please Enter the Correct Formate");
        $('html,body').animate({
          scrollTop: $(".endYear").offset().top - 70
        },
          'slow');
        this.renderer.selectRootElement(".endYear").focus();
        return;
      }
      else {
        this.academicyear = {
          fromYear: this.fromYear,
          selectedFromMonthYear: this.academicyear.selectedFromMonthYear,
          selectedToMonthYear: this.academicyear.selectedToMonthYear,
          toYear: this.toYear,
          fromMonth: this.fromMonth,
          toMonth: this.toMonth,
        }
        this.academicyearchild.push(this.academicyear)
        this.academicyear = {}
      }
    } else {
      Swal.fire({
        title: 'Please Fill the Mandatory Field..!',
        icon: 'info'
      });
    }
  }


  showErrorMessage: boolean = false;
  validateToYear() {
    if (!this.academicFromYearSelected) {
      // "Academic From Year" is not selected
      return ;
    }
  
  
    // Additional validation logic for "Academic Year To"
    
    if (this.academicyear.selectedToMonthYear < this.academicyear.selectedFromMonthYear) {
        this.showErrorMessage = true;
        this.academicyear.selectedToMonthYear = null; // Clear the input
       // this.academicyear.selectedFromMonthYear =null;
       
    } else {
      this.showErrorMessage = false;
    }
    
    if (this.endYear < this.startYear) {
      this.showErrorMessage = true;
      this.endYear = null; // Clear the input
      this.startYear = null;
    } else {
      this.showErrorMessage = false;
    }
  }

  selectedFromMonthYear: string = '';
  selectedYear: string = '';
  selectedMonth: string = '';

  onMonthYearChange() {
    // Split the value into an array using the '-' as a delimiter
    const part = this.academicyear.selectedFromMonthYear.split('-');
    const parts = this.academicyear.selectedToMonthYear.split('-');

    // Extract the year and month
    this.fromYear = part[0];
    this.toYear = parts[0];
    this.fromMonth = part[1];
    this.toMonth = parts[1];
    const yearNumeric = parseInt(this.fromYear, 10);
    const yeartoNumeric = parseInt(this.toYear, 10);
   
    if (yearNumeric >= 1900 && yearNumeric <= 9999) {
      this.academicFromYearSelected = true;
    } else {
      this.academicFromYearSelected = false;
    }
    if (yearNumeric < 1900) {
      this.academicyear.selectedFromMonthYear = null
      this.academicyear.selectedToMonthYear  = null
      this.toastr.error("Minimum year is 1900")
    }
    if ((yearNumeric || yeartoNumeric) > 9999 ) {
      Swal.fire({
        title: 'Please Enter Valid Year..!',
        icon: 'info'
      });
      this.academicyear.selectedFromMonthYear = "";
      this.academicyear.selectedToMonthYear = "";
    }

     else if (yeartoNumeric > 9999) {
        Swal.fire({
          title: 'Please Enter Valid Year..!',
          icon: 'info'
        });
        this.academicyear.selectedToMonthYear = "";

      }
  }

  onMonthYearChangeForEdit() {
    // Split the value into an array using the '-' as a delimiter
    const partUpdate = this.startYear.split('-');
    const partsUpdate = this.endYear.split('-');

    // Extract the year and month
    this.fromYears = partUpdate[0];
    this.toYears = partsUpdate[0];
    this.fromMonths = partUpdate[1];
    this.toMonths = partsUpdate[1];
    const startYearNumeric = parseInt(this.startYear, 10);
    if (startYearNumeric >= 1900 && startYearNumeric <= 9999) {
      this.academicFromYearSelected = true;
    } else {
      this.academicFromYearSelected = false;
    }
  
    // If in edit mode, keep the "Academic To Year" input disabled
    if (this.isEditMode) {
      this.academicFromYearSelected = false;
    }
    if (this.fromYears < 1900) {
      this.startYear = null
      // this.endYear  = null
      this.toastr.error("Minimum year is 1900")
    }

    if (this.fromYears > 9999) {
      this.startYear = null
      // this.endYear  = null
      this.toastr.error("Maximum year is 9999")
    }

    if (this.toYears < 1900) {
      this.endYear = null
      // this.endYear  = null
      this.toastr.error("Minimum year is 1900")
    }

    if (this.toYears > 9999) {
      this.endYear = null
      // this.endYear  = null
      this.toastr.error("Maximum year is 9999")
    }
    
    if (this.endYear < this.startYear) {
      this.showErrorMessage = true;
      this.endYear = null; // Clear the input
      this.startYear = null;
    } else {
      this.showErrorMessage = false;
    }
  }


  /**
   * removing academic line items 
   * @param i 
   */

  removestatutoryitems(i) {
    this.academicyearchild.splice(i, 1);
  }



  /**
   * creating academic years
   */

  yearObj: any = {}
  onSubmit() {
    if (this.academicyearchild.length <= 0) {
      Swal.fire({
        title: "Please Enter Line Item To Submit",
      });
      return;
    }
    if (this.startYear <= this.endYear) {
      Swal.fire({
        title: "Please Enter the Correct Formart",
      });
      return;
    }
    
    //   if(this.startYear=="" ||this. == null) {

    //     this.toastr.error("Please Enter the Code Description");
    //   $('html,body').animate({
    //     scrollTop: $(".codeTypeDesc").offset().top - 70
    //   },
    //     'slow');
    //   return;
    // }
    // if(this.codeId == "" || this.codeId ==null) {
    //   this.toastr.error("Please Enter the Code Id");
    //   $('html,body').animate({
    //     scrollTop: $(".codeId").offset().top - 70
    //   },
    //   'slow');
    //       this.renderer.selectRootElement(".subMenu").focus();
    //     return;
    // }
    // if (this.academicyear.fromYear == "" || this.academicyear.fromYear == null || this.academicyear.fromYear == undefined) {

    //   this.toastr.error("Please Select the From Date");
    //   $('html,body').animate({
    //     scrollTop: $(".academicyear.fromYear").offset().top - 70
    //   },
    //     'slow');
    //     this.renderer.selectRootElement(".academicyear.fromYear").focus();
    //   return;
    // }

    // if (this.academicyear.selectedToMonthYear == "" || this.academicyear.selectedToMonthYear == null || this.academicyear.selectedToMonthYear == undefined) {
    //   this.toastr.error("Please Select the End Date")
    //   $('html,body').animate({
    //     scrollTop: $(".academicyear.selectedToMonthYear").offset().top - 70
    //   },
    //     'slow');
    //    this.renderer.selectRootElement(".academicyear.selectedToMonthYear").focus();
    //   return;
    // }

    this.validateToYear();
    this.submitAcademicYear = true;
    this.yearObj['organizationId'] = 1
    this.yearObj['groupId'] = 1
    this.yearObj['institutionId'] = 1
    this.yearObj['children'] = this.academicyearchild.map(x => {
      return {
        fromYear: Number(x.fromYear),
        toYear: Number(x.toYear),
        fromMonth: Number(x.fromMonth),
        toMonth: Number(x.toMonth),
      }
    })
    this.yearObj['userId'] = "LMS0001"
    this.yearObj['formCode'] = "PG0001"
    this.spinner.show();
    this.http.post(globals.AcademicYearMaster.createAcademicYear, JSON.stringify(this.yearObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.spinner.show();
        // if(this.academicyear.fromYear=="" || this.academicyear.fromYear==null||this.academicyear.fromYear==undefined){
        if (data['error'] == false) {
          Swal.fire({
            title: data['message'],
            icon: 'success'
          })
          this.router.navigateByUrl('/master/acadmic-year-list')
          this.submitAcademicYear = true;
          this.spinner.show();
        }
        // }
        // if(this.academicyear.fromYear=="" || this.academicyear.fromYear==null||this.academicyear.fromYear==undefined){
        else {
          this.submitAcademicYear = false
          this.spinner.hide();
          if (data['message'] == "Validation error") {
            Swal.fire({
              title: "Academic Year Already Exists.",
              icon: 'error'
            })
          } else {
            Swal.fire({
              title: data['message'],
              icon: 'error'
            })
          }
        }
        // }
      }
    )
  }



  academicDetails: any = [];
  updateObj: any = {};
  updateAcademicDetails() {
    if (!this.endYear || !this.startYear) {
      this.toastr.error("Please Enter All Mandatory Fields")
      return
    }
    this.validateToYear();
    // this.UpdateonMonthYearChange()
    // if (this.updateAcademicYearvalid == 0) {
    //   return
    // }
      this.onMonthYearChangeForEdit()
      this.updateAcademicYear = true;
      this.updateObj['organizationId'] = this.newArray.organizationId
      this.updateObj['groupId'] = this.newArray.groupId
      this.updateObj['institutionId'] = this.newArray.institutionId
      this.updateObj['userId'] = "LMS0001"
      this.updateObj['formCode'] = "PG0001"
      this.updateObj['fromYear'] = Number(this.fromYears);
      this.updateObj['toYear'] = Number(this.toYears);
      this.updateObj['fromMonth'] = Number(this.fromMonths);
      this.updateObj['toMonth'] = Number(this.toMonths);
      this.updateObj['id'] = this.id
      this.spinner.show();
      this.http.post(globals.AcademicYearMaster.updateAcademicYear, JSON.stringify(this.updateObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          this.spinner.show();
          if (data['error'] == false) {
            Swal.fire({
              title: data['message'],
              icon: 'success'
            })
            this.router.navigateByUrl('/master/acadmic-year-list')
            this.updateAcademicYear = true;
            this.spinner.show();
          }
          else {
            this.spinner.hide();
            this.updateAcademicYear = false;
            if (data['message'] == "Validation error") {
              Swal.fire({
                title: "Academic Year Already Created.",
                icon: 'error'
              })
            } else {
              Swal.fire({
                title: data['message'],
                icon: 'error'
              })
            }
          }
        }
      )
  }


  details: any = {}
  courseDetails: any = {}
  getDetails(tableElementData) {
    this.details['organizationId'] = this.newArray.organizationId
    this.details['groupId'] = this.newArray.groupId
    this.details['institutionId'] = this.newArray.institutionId
    this.details['id'] = this.id;
    this.http.post(globals.AcademicYearMaster.getAcademicDetails, JSON.stringify(this.details), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        if (data['error'] == false) {
          this.academicDetails = data["result"];
          this.id = this.academicDetails['id']
          this.startYear = this.academicDetails['fromYear'] + '-' + (this.academicDetails['fromMonth'] < 10 ? '0' : '') + this.academicDetails['fromMonth']
          this.endYear = this.academicDetails['toYear'] + '-' + (this.academicDetails['toMonth'] < 10 ? '0' : '') + this.academicDetails['toMonth']
        }
        else {
          Swal.fire({
            text: data['message'],
            icon: 'error'
          });
        }
      },
    );
  }

  /**
   * clearing the fields and line items 
   */

  onclick() {
    this.academicyearchild = []
    this.academicyear = []
  }

}
