import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild, Renderer2 } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { Observable, ReplaySubject, Subject, take } from "rxjs";
import { FormGroup, FormControl, Validators, FormBuilder, UntypedFormGroup, AbstractControl, ValidationErrors } from '@angular/forms';
import { CompressImageService } from "../../../compress-image.service";
import * as global from '../../../global'
import { HttpClient } from '@angular/common/http';
import { EncrDecrService } from 'src/app/EncrDecrService.service';
import { ToastrService } from "ngx-toastr";
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from "@angular/router";

function websiteValidator(control: AbstractControl): ValidationErrors | null {
  const value = control.value.toLowerCase();

  // Add your validation logic here
  const isValid = /^https?:\/\/(www\.)?example\.com/.test(value);

  return isValid ? null : { invalidWebsite: true };
}

@Component({
  selector: 'app-organization-structure',
  templateUrl: './organization-structure.component.html',
  styleUrls: ['./organization-structure.component.scss'],
  // imports: [CommonModule, SharedModule],
})

/**
 * Organization Structure
 *
 * author = Pooja
 * API Integration Raksha
 *
 * 30-11-2023
 */

export class OrganizationStructureComponent implements OnInit {
  @ViewChild('closeButton') closeButton;
  @ViewChild('closeStatutoryButton') closeStatutoryButton;
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject();
  dataTableColomnDef: any;
  organizationId: any
  organizationForm: UntypedFormGroup;
  BranchSubmitForm: UntypedFormGroup;
  statutorysubmitForm: UntypedFormGroup;
  organization: any;
  locationDetails: any = {}
  locationchildArray: any = []
  statutoryDetails: any = {}
  statutorychildArray: any = []
  branchlist: any = []
  emailValidate: any
  disableAfterAdd: boolean
  isFieldDisabled = false;
  cars = [
    { id: 1, name: 'Volvo' },
    { id: 2, name: 'Saab' },
    { id: 3, name: 'Opel' },
    { id: 4, name: 'Audi' },
    { id: 5, name: 'BMW' },
    { id: 6, name: 'Range Rovar' },
    { id: 7, name: 'Polo' },
    { id: 8, name: 'Kia' },
    { id: 9, name: 'Maruthi' },
  ];
  documentDescription: any;
  documentType: any;
  groupId: any;
  institutionId: any;
  institutionHead: any;
  optionalDiscription: any;
  hideAdd: boolean = false;
  hideOptAdd: boolean = true;
  value: any;
  base64String: string;
  getBrachByIdArray: any = [];
  branchId: any;
  id: any;
  statutoryId: any;
  showBranchId: boolean = false;
  showBranchIdUpdate: boolean = true;
  address: any;
  pinCode: any;
  postOffice: any;
  taluk: any;
  district: any;
  state: any;
  country: any;
  email: any;
  mobile: any;
  landline: number;
  webSite: any;
  institutionShortName: string;
  institutionName: string;
  branchName: string;
  branchShortName: string;
  branchlandline: string;
  branchMobile: string;
  branchHead: string;
  branchEmail: string;
  branchAddress: string;
  branchpinCode: string;
  branchPostOffice: any;
  branchTaluk: string;
  branchTalukAppCode: string;
  branchDistric: string;
  branchDistricAppCode: string;
  branchState: string;
  branchStateAppCode: string;
  branchCountry: string;
  branchCountryAppCode: string;
  decryptedArray: any;
  decryptedObject: any;
  logoName: any;
  constructor(private fb: FormBuilder, private compressImage: CompressImageService, private toastr: ToastrService, private http: HttpClient, private EncrDecr: EncrDecrService, private renderer: Renderer2, private spinner: NgxSpinnerService, private router: Router) {
    this.organizationForm = fb.group(
      {
        institutionShortName: ["", Validators.required],
        institutionName: ["", Validators.required],
        institutionHead: ["", Validators.required],
        optionalDiscription: ["", Validators.required],
        address: ["", Validators.required],
        pinCode: ["", Validators.required],
        postOffice: ["", Validators.required],
        taluk: ["", Validators.required],
        district: ["", Validators.required],
        state: ["", Validators.required],
        country: ["", Validators.required],
        email: ["", Validators.email],
        mobile: ["", Validators.required],
        landline: [0],
        webSite: ["", Validators.required, websiteValidator],
        // logoName: ['', Validators.required]
      }
    )
    this.BranchSubmitForm = fb.group(
      {
        branchName: ["", Validators.required],
        branchShortName: ["", Validators.required],
        branchHead: ["", Validators.required],
        mobile: ["", Validators.required],
        landline: ["", Validators.required],
        email: ["", Validators.email],
        address: ["", Validators.required],
        pinCode: ["", Validators.required],
        // branchPostOffice: ["", Validators.required],
        taluk: ["", Validators.required],
        district: ["", Validators.required],
        state: ["", Validators.required],
        country: ["", Validators.required],
        // branchDoc: ["", Validators.required],
      });

    this.statutorysubmitForm = fb.group(
      {
        // branch: ["", Validators.required],
        // documentType: ["", Validators.required],
        // documentname: ["", Validators.required],
        // documentNumber: ["", Validators.required],
        // docUpload: ["", Validators.required],
      });

    if (localStorage.getItem("institutionUpdate")) {
      this.decryptedObject = (localStorage.getItem("institutionUpdate"));
      this.decryptedArray = this.EncrDecr.get('123456$#@$^@1ERF', (this.decryptedObject));
    }
    if (this.decryptedArray) {
      this.getIstitutionalData(JSON.parse(this.decryptedArray))
    }
  }

  get website() {
    return this.organizationForm.get('website');
  }

  newArray: any = []
  ngOnInit(): void {
    this.newArray = JSON.parse(localStorage.getItem("LMSLOGGEDINUSERDATA"))
    this.getOrganizationDetails(); // fetch created oranization list
    this.getDocumentTypeList();
  }

  doctypelist = [
    { id: 1, name: 'Doc 1' },
    { id: 2, name: 'Doc 2' },
    { id: 3, name: 'Doc 3' },
    { id: 4, name: 'Doc 4' },
    { id: 5, name: 'Doc 5' },
  ]

  /**
   * submit organization form
   * @param organization structure form value
   */

  instituteId: number; newOrgId: number; newGroupId: number;
  onSubmitOrganization(value) {
    if (this.organizationName == "" || this.organizationName == null) {
      this.toastr.error("Please Enter the Organization Name");
      $('html,body').animate({
        scrollTop: $(".organizationName").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.groupName == "" || this.groupName == null) {
      this.toastr.error("Please Enter the Group Name");
      $('html,body').animate({
        scrollTop: $(".groupName").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".groupName").focus();
      return;
    }
    if (this.institutionShortName == "" || this.institutionShortName == null) {
      this.toastr.error("Please Enter the Institution Short Name");
      $('html,body').animate({
        scrollTop: $(".institutionShortName").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".institutionName").focus();
      return;
    }
    if (this.institutionName == "" || this.institutionName == null) {
      this.toastr.error("Please Enter the Instituion Name");
      $('html,body').animate({
        scrollTop: $(".institutionName").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".institutionName").focus();
      return;
    }
    if (this.institutionHead == "" || this.institutionHead == null) {
      this.toastr.error("Please Enter the InstituionHead");
      $('html,body').animate({
        scrollTop: $(".institutionHead").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".institutionHead").focus();
      return;
    }
    if (this.optionalDiscription == "" || this.optionalDiscription == null) {
      this.toastr.error("Please Enter the OptionalDescription");
      $('html,body').animate({
        scrollTop: $(".optionalDiscription").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".optionalDiscription").focus();
      return;
    }
    if (this.address == "" || this.address == null) {
      this.toastr.error("Please Enter the Address");
      $('html,body').animate({
        scrollTop: $(".address").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".address").focus();
      return;
    }
    if (this.pinCode == "" || this.pinCode == null) {
      this.toastr.error("Please Enter the PinCode");
      $('html,body').animate({
        scrollTop: $(".pinCode").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".pinCode").focus();
      return;
    }
    if (this.postOffice == "" || this.postOffice == null) {
      this.toastr.error("Please Select the PostOffice");
      $('html,body').animate({
        scrollTop: $(".postOffice").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".postOffice").focus();
      return;
    }
    if (this.taluk == "" || this.taluk == null) {
      this.toastr.error("Please Enter the Taluk");
      $('html,body').animate({
        scrollTop: $(".taluk").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".taluk").focus();
      return;
    }
    if (this.district == "" || this.district == null) {
      this.toastr.error("Please Enter the District");
      $('html,body').animate({
        scrollTop: $(".district").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".district").focus();
      return;
    }
    if (this.state == "" || this.state == null) {
      this.toastr.error("Please Enter the State");
      $('html,body').animate({
        scrollTop: $(".state").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".state").focus();
      return;
    }
    if (this.country == "" || this.country == null) {
      this.toastr.error("Please Enter the Country");
      $('html,body').animate({
        scrollTop: $(".country").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".country").focus();
      return;
    }
    if (this.email == "" || this.email == null) {
      this.toastr.error("Please Enter the Email");
      $('html,body').animate({
        scrollTop: $(".email").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".email").focus();
      return;
    }
    if (this.mobile == undefined || this.mobile == null) {
      this.toastr.error("Please Enter the Mobile Number");
      $('html,body').animate({
        scrollTop: $(".mobile").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".mobile").focus();
      return;
    }
    // if (this.landline == undefined || this.landline== null) {
    //   this.toastr.error("Please Enter the Landline Number");
    //   $('html,body').animate({
    //     scrollTop: $(".landline").offset().top - 70
    //   },
    //     'slow');
    //     this.renderer.selectRootElement(".landline").focus();
    //   return;
    // }
    if (this.webSite == "" || this.webSite == null) {
      this.toastr.error("Please Enter the Website");
      $('html,body').animate({
        scrollTop: $(".webSite").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".webSite").focus();
      return;
    }
    this.selectMobile()
    let uploadedLogo
    if (this.instituteId) {
      value['id'] = this.instituteId
    }
    value['taluk'] = this.talukAppCode;
    value['state'] = this.stateAppCode;
    value['country'] = this.countryAppCode;
    value['district'] = this.districtAppCode;
    value['institutionCode'] = this.institutionShortName;
    value['organisationName'] = this.organizationName;
    value['groupName'] = this.groupName;
    value['organizationId'] = this.organizationId;
    value['groupId'] = this.groupId;
    value['postOffice'] = this.postOffice.toString();
    value['userId'] = this.newArray.userId;
    value['formCode'] = "INS001"
    value['logo_base64'] = this.fileDetails.files ? this.fileDetails.files[0] : ""
    value['pinCode'] = Number(this.pinCode)
    value['mobile'] = Number(this.mobile)
    value['landline'] = Number(this.landline) ? this.landline : 0;
    this.http
      .post(
        global.InstitutionStructure.createInstitutionStructure,
        JSON.stringify(value),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.hideOptAdd = false;
          this.hideAdd = true;
          this.disableAfterAdd = true;
          this.isFieldDisabled = true;
          this.instituteId = data['result'].id;
          this.newOrgId = data['result'].organizationId;
          this.newGroupId = data['result'].groupId;
          if (this.decryptedArray) {
            this.toastr.success("Institution Updated Successfully")
          } else {
            this.toastr.success("Institution Added Successfully")
          }
        } else {
          this.toastr.error(data['message'])
        }
      })
  }


  /**
   * adding location line items
   */
  addlocItems() {
    if (this.locationDetails.branchName && this.locationDetails.address && this.locationDetails.pincode && this.locationDetails.postoffice &&
      this.locationDetails.taluk && this.locationDetails.district && this.locationDetails.state && this.locationDetails.country) {
      this.locationchildArray.push(this.locationDetails);
      this.locationDetails = {};
      this.getbranchlist();
    }
    else {
      // Swal.fire({
      //   text: 'Please Fill the Mandatory Feild..!',
      //   icon: 'error'
      // });
      alert('Please Fill the Mandatory Feild..!')
    }
  }

  /**
   * getting branch names entered in location details as branch names dropdown in statutory information 
   */

  getbranchlist() {
    const BranchNames = Array.from(new Set(this.locationchildArray.map(item => item.branchName)));
    this.branchlist = BranchNames;
  }

  /**
   * removing location line items
   * @param i 
   */

  removelocitems(i) {
    this.locationchildArray.splice(i, 1);
  }

  /**
   * uploading user signature
   */

  base64textString: String = "";
  filename: any; base64Output: string;
  DocFileArray: any = []; fileDetails: any = {}; imageUrls: any; fileData: any;
  onFileChange(event) {
    if (event.target.files && event.target.files[0]) {
      const newFileData = event.target.files;
      if (newFileData[0].size > 200000000000) {
        Swal.fire({
          text: 'Image Size should not exceed 20Mb',
          icon: 'error'
        });
      } else {
        // Clear previous file details
        this.fileDetails = {};
        this.DocFileArray = [];

        for (let i = 0; i < newFileData.length; i++) {
          let TemFiles: any = [];
          this.fileDetails = {
            name: '',
            size: '',
            type: '',
            files: ''
          };
          var reader = new FileReader();
          reader.onload = (event: any) => {
            TemFiles.push(event.target.result);
          }
          reader.readAsDataURL(newFileData[i]);
          this.fileDetails['name'] = newFileData[i].name;
          this.documentDescription = newFileData[i].name;
          this.fileDetails['size'] = newFileData[i].size;
          this.fileDetails['type'] = newFileData[i].type;
          this.documentType = newFileData[i].type;
          this.fileDetails['files'] = TemFiles;
          this.DocFileArray.push(this.fileDetails);
        }
      }
    }
  }


  fileDetails2: any = {}
  onFileChangeDocument(event) {
    if (event.target.files && event.target.files[0]) {
      const newFileData = event.target.files;
      if (newFileData[0].size > 200000000000) {
        Swal.fire({
          text: 'Image Size should not exceed 20Mb',
          icon: 'error'
        });
      } else {
        // Clear previous file details
        this.fileDetails2 = {};
        this.DocFileArray = [];

        for (let i = 0; i < newFileData.length; i++) {
          let TemFiles: any = [];
          this.fileDetails2 = {
            name: '',
            size: '',
            type: '',
            files: ''
          };
          var reader = new FileReader();
          reader.onload = (event: any) => {
            TemFiles.push(event.target.result);
          }
          reader.readAsDataURL(newFileData[i]);
          this.fileDetails2['name'] = newFileData[i].name;
          this.documentDescription = newFileData[i].name;
          this.fileDetails2['size'] = newFileData[i].size;
          this.fileDetails2['type'] = newFileData[i].type;
          this.documentType = newFileData[i].type;
          this.fileDetails2['files'] = TemFiles;
          this.DocFileArray.push(this.fileDetails2);
        }
      }
    }
  }

  ImageView: any;
  view(x: any) {
    // this.router.navigate(['/extra/vendor', { vendorCode: x.vendorCode, action:"view"}]);
    this.ImageView = x.document;
    // this.ImageView = this.sanitizer.bypassSecurityTrustResourceUrl(value);
    let printContents, popupWin;
    popupWin = window.open("", "_blank", "top=0,left=0,height=100%,width=auto");
    popupWin?.document.open();
    // let read= new FileReader()
    // read.readAsDataURL(this.ImageView)
    // read.onload = (ev:any)=>{
    //   this.ImageView = ev.target.result
    // }

    popupWin?.document.write(`
      <html>
        <head>
        </head>
        <style>
        </style>
    <body>
    <object data="data:image/png;base64,${this.ImageView}" width="100%" height="501" style="height: 100vh;"></object>
    </body>
      </html>`);
    popupWin?.document.close();
  }

  /**
   * adding statutory line items
   */

  addstatutoryItems() {
    if (this.statutoryDetails.statutorybranch && this.statutoryDetails.docType && this.statutoryDetails.docName &&
      this.statutoryDetails.docNo) {
      this.statutorychildArray.push(this.statutoryDetails);
      this.statutoryDetails = {};
    }
    else {
      // Swal.fire({
      //   text: 'Please Fill the Mandatory Feild..!',
      //   icon: 'error'
      // });
      alert('Please Fill the Mandatory Feild..!')
    }
  }

  /**
   * removing statutory line items
   * @param i 
   */

  removestatutoryitems(i) {
    this.statutorychildArray.splice(i, 1);
  }

  omit_special_char_formail(val) {
    if (
      (val.keyCode >= 32 && val.keyCode <= 45) ||
      val.keyCode == 47 ||
      (val.keyCode >= 58 && val.keyCode <= 63) ||
      (val.keyCode >= 91 && val.keyCode <= 94) ||
      val.keyCode == 96 ||
      (val.keyCode >= 123 && val.keyCode <= 127)
    ) {
      return "Should Not Enter Special Character except '@', '.', '_'";
    } else {
      return null;
    }
  }

  selectMobile() {
    if (this.mobile.length < 6) {
      this.toastr.error('Please enter a valid mobile number with at least 10 digits.');
      $("html,body").animate({
        scrollTop: $(".mobileNumber1").offset().top - 70,
      });
      this.mobile = "";
      return;
    }
  }

  selectEmail(e) {
    this.emailValidate = this.omit_special_char_formail(e);
    setTimeout(() => {
      this.emailValidate = "";
    }, 5000);
  }


  /**
   * Fetch the details of taluk,distric,state and country details
   * @param pincode Value of pincode what they have written
   */

  branchUploadImage: any;
  getBrachById(id, organizationId, groupId, institutionId) {
    this.showBranchId = true;
    this.showBranchIdUpdate = false;
    let tempNew = {
      "id": id,
      "organizationId": organizationId,
      "groupId": groupId,
      "institutionId": institutionId,
    }
    let temp = [];
    this.http.post(global.InstitutionStructure.getBrachById, JSON.stringify(tempNew), { headers: global.HeaderValue1 }).subscribe(
      data => {
        this.getBrachByIdArray = data['branch'];
        this.branchId = this.getBrachByIdArray.id;
        this.branchName = this.getBrachByIdArray.branchName;
        this.branchShortName = this.getBrachByIdArray.branchShortName;
        this.branchHead = this.getBrachByIdArray.branchHead;
        this.branchMobile = this.getBrachByIdArray.mobile;
        this.branchlandline = this.getBrachByIdArray.landline;
        this.branchUploadImage = this.getBrachByIdArray.logo_base64;
        this.branchEmail = this.getBrachByIdArray.email;
        this.branchAddress = this.getBrachByIdArray.address;
        this.branchDoc = this.getBrachByIdArray.document;
        this.branchpinCode = this.getBrachByIdArray.pinCode;
        this.onChangePincodeBranch(this.branchpinCode);
        this.branchPostOffice = Number(this.getBrachByIdArray.postOffice);
        this.branchTaluk = this.getBrachByIdArray.thalukName;
        this.branchDistric = this.getBrachByIdArray.districtName;
        this.branchState = this.getBrachByIdArray.stateName;
        this.branchCountry = this.getBrachByIdArray.countryName;
        // if (this.userList.length > 0) {
        //   this.userList.forEach(element => {
        //     temp.push({ id: element.id, text: element.applicationCodeDesc })
        //   });
        //   this.userTypeList = temp;
        // }
      }
    )
  }

  getStatutoryByIdArray: any = []; documentUploadedImage: any;
  getStatutoryById(id, organizationId, groupId, institutionId) {
    let tempNew = {
      "id": id,
      "organizationId": organizationId,
      "groupId": groupId,
      "institutionId": institutionId,
    }
    let temp = [];
    this.http.post(global.InstitutionStructure.getStatutory, JSON.stringify(tempNew), { headers: global.HeaderValue1 }).subscribe(
      data => {
        this.getStatutoryByIdArray = data['branch'];

        this.statutoryId = this.getStatutoryByIdArray.id
        this.branch = this.getStatutoryByIdArray.branchCode;
        this.document = this.getStatutoryByIdArray.documentType;
        this.documentname = this.getStatutoryByIdArray.documentName;
        this.documentNumber = this.getStatutoryByIdArray.documentNumber;
        this.docUpload = this.getStatutoryByIdArray.document;
        this.documentUploadedImage = this.getStatutoryByIdArray.document;

      }
    )
  }


  postOfficeArray = [];
  talukAppCode: string;
  districtAppCode: string;
  stateAppCode: string;
  countryAppCode: string;
  onChangePincode(pincode) {
    if (pincode) {
      let pincodeObject = {
        "organizationId": 1,
        "groupId": 1,
        "institutionId": 1,
        "pinCode": pincode
      }
      this.http
        .post(
          global.InstitutionStructure.getPincodeDetails,
          JSON.stringify(pincodeObject),
          { headers: global.HeaderValue1 }
        )
        .subscribe((data) => {
          if (data['error'] == false) {
            this.postOfficeArray = data['result'];
            this.taluk = this.postOfficeArray[0].thaluk;
            this.talukAppCode = this.postOfficeArray[0].talukCodeId;
            this.district = this.postOfficeArray[0].district;
            this.districtAppCode = this.postOfficeArray[0].districtCodeId;
            this.state = this.postOfficeArray[0].state;
            this.stateAppCode = this.postOfficeArray[0].stateCodeId;
            this.country = this.postOfficeArray[0].country;
            this.countryAppCode = this.postOfficeArray[0].countryCodeId;
          }
        })
    }
  }

  branchPostOfficeArray: any = []
  /**
   *  Fetch the details of taluk,distric,state and country details
   * @param pincode 
   */
  onChangePincodeBranch(pincode) {
    if (pincode) {
      let pincodeObject = {
        "organizationId": 1,
        "groupId": 1,
        "institutionId": 1,
        "pinCode": this.branchpinCode
      }
      this.http
        .post(
          global.InstitutionStructure.getPincodeDetails,
          JSON.stringify(pincodeObject),
          { headers: global.HeaderValue1 }
        )
        .subscribe((data) => {
          if (data['error'] == false) {
            this.branchPostOfficeArray = data['result'];
            this.branchTaluk = this.branchPostOfficeArray[0].thaluk;
            this.branchTalukAppCode = this.branchPostOfficeArray[0].talukCodeId;
            this.branchDistric = this.branchPostOfficeArray[0].district;
            this.branchDistricAppCode = this.branchPostOfficeArray[0].districtCodeId;
            this.branchState = this.branchPostOfficeArray[0].state;
            this.branchStateAppCode = this.branchPostOfficeArray[0].stateCodeId;
            this.branchCountry = this.branchPostOfficeArray[0].country;
            this.branchCountryAppCode = this.branchPostOfficeArray[0].countryCodeId;
          }
        })
    }
  }

  /**
   * Fetch the organization
   */
  organizationListArray: any = [];
  getOrganizationDetails() {
    this.http
      .post(
        global.InstitutionStructure.listOffAllOrganization,
        JSON.stringify({}),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.organizationListArray = data['result']
        }
      })
  }


  organizationName: any;
  /**
   * data change function for orgnization structure to fetch the selected data
   * @param value selected organization
   * @param key to match the data we are taking key, here key is organization name
   */
  onChangeOrganization(value, key) {
    let find = this.organizationListArray.find(x => x?.[key] == value.target.value);
    if (find) {
      this.organizationId = find.id;
      this.organizationName = find.organisationName;
      this.getBusinessList(this.organizationId)
    } else {
      this.organizationId = 0;
      this.organizationName = value.target.value;
    }
  }

  /**
    * Fetch the group based on organization
    */

  listOfGroupArray: any = [];
  getBusinessList(organization) {
    let organizationObj = {
      organizationId: organization
    }
    this.http
      .post(
        global.InstitutionStructure.listOfAllGroup,
        JSON.stringify(organizationObj),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.listOfGroupArray = data['result']
        }
      })
  }

  /**
 * data change function for group structure to fetch the selected data
 * @param value selected group
 * @param key to match the data we are taking key, here key is group name
 */

  groupName: string;
  onChangeGroup(value, key) {
    let findNew = this.listOfGroupArray.find(x => x?.[key] == value.target.value);
    if (findNew) {
      this.groupId = findNew.id;
      this.groupName = findNew.groupName;
    } else {
      this.groupId = 0;
      this.groupName = value.target.value;
    }
  }


  addBranch() {

    this.showBranchId = false;
    this.showBranchIdUpdate = true;
    this.branchTalukAppCode = "";
    this.branchStateAppCode = "";
    this.branchCountryAppCode = "";
    this.branchDistricAppCode = "";
    // this.postOffice = "";
    this.branchDoc = "";
    this.base64textString = "";
    this.branchpinCode = "";
    this.branchMobile = "";
    this.branchShortName = "";
    this.base64textString = "";
    this.BranchSubmitForm.reset();
  }

  //submit branch

  submitBranch() {
    if (this.branchName == "" || this.branchName == null) {
      this.toastr.error("Please Enter the Branch Name");
      $('html,body').animate({
        scrollTop: $(".branchName").offset().top - 70
      },
        'slow');
      return;
    }
    if (this.branchShortName == "" || this.branchShortName == null) {
      this.toastr.error("Please Enter the Branch Short Name");
      $('html,body').animate({
        scrollTop: $(".branchShortName").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchShortName").focus();
      return;
    }
    if (this.branchHead == "" || this.branchHead == null) {
      this.toastr.error("Please Enter the Branch Head");
      $('html,body').animate({
        scrollTop: $(".branchHead").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchHead").focus();
      return;
    }
    if (this.branchMobile == "" || this.branchMobile == null) {
      this.toastr.error("Please Enter the Branch Mobile Number");
      $('html,body').animate({
        scrollTop: $(".branchMobile").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchMobile").focus();
      return;
    }
    if (this.branchlandline == "" || this.branchlandline == null) {
      this.toastr.error("Please Enter the Branch LandLine Number");
      $('html,body').animate({
        scrollTop: $(".branchlandline").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchlandline").focus();
      return;
    }
    if (this.branchEmail == "" || this.branchEmail == null) {
      this.toastr.error("Please Enter the Branch Email");
      $('html,body').animate({
        scrollTop: $(".branchEmail").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchEmail").focus();
      return;
    }

    if (this.branchAddress == "" || this.branchAddress == null) {
      this.toastr.error("Please Enter the Branch Address");
      $('html,body').animate({
        scrollTop: $(".branchAddress").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchAddress").focus();
      return;
    }
    if (this.branchpinCode == "" || this.branchpinCode == null) {
      this.toastr.error("Please Enter the Branch PinCode");
      $('html,body').animate({
        scrollTop: $(".branchpinCode").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchpinCode").focus();
      return;
    }
    if (this.branchPostOffice == "" || this.branchPostOffice == null) {
      this.toastr.error("Please Enter the Branch PostOffice");
      $('html,body').animate({
        scrollTop: $(".branchPostOffice").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchPostOffice").focus();
      return;
    }
    if (this.branchTaluk == "" || this.branchTaluk == null) {
      this.toastr.error("Please Enter the Branch Taluk");
      $('html,body').animate({
        scrollTop: $(".branchTaluk").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchTaluk").focus();
      return;
    }
    if (this.branchDistric == "" || this.branchDistric == null) {
      this.toastr.error("Please Enter the Branch District");
      $('html,body').animate({
        scrollTop: $(".branchDistric").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchDistric").focus();
      return;
    }
    if (this.branchState == "" || this.branchState == null) {
      this.toastr.error("Please Enter the Branch State");
      $('html,body').animate({
        scrollTop: $(".branchState").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchState").focus();
      return;
    }
    if (this.branchCountry == "" || this.branchCountry == null) {
      this.toastr.error("Please Enter the Branch Country");
      $('html,body').animate({
        scrollTop: $(".branchCountry").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchCountry").focus();
      return;
    }
    if ((this.branchDoc || this.getBrachByIdArray.logo_base64) == "" || (this.branchDoc || this.getBrachByIdArray.logo_base64) == null || (this.branchDoc || this.getBrachByIdArray.logo_base64) == undefined) {
      this.toastr.error("Please Select the Logo");
      $('html,body').animate({
        scrollTop: $(".branchDoc").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branchDoc").focus();
      return;
    }
  }

  cancelBranch() {
    this.closeButton.nativeElement.click();
    this.branchTalukAppCode = "";
    this.branchStateAppCode = "";
    this.branchCountryAppCode = "";
    this.branchDistricAppCode = "";
    this.postOffice = "";
    this.branchDoc = "";
    this.base64textString = "";
    this.branchpinCode = "";
    this.branchMobile = "";
    this.branchShortName = "";
    this.BranchSubmitForm.reset();
  }

  addstatutory() {
    this.statutoryId = ""
    this.base64String = "";
    this.branch = "";
    this.document = "";
    this.documentname = "";
    this.documentNumber = "";
    this.docUpload = "";
    this.statutorysubmitForm.reset();
  }



  cancelstatutory() {
    this.closeStatutoryButton.nativeElement.click();
    this.base64String = "";
    this.branch = "";
    this.document = "";
    this.documentname = "";
    this.documentNumber = "";
    this.docUpload = "";
    this.statutorysubmitForm.reset();
  }


  /**
   * submit function of branch form
   * @param value form value of branch details
   */

  branchDoc: any;
  onSubmitBranch(value) {

    value['taluk'] = this.branchTalukAppCode
    value['state'] = this.branchStateAppCode;
    value['country'] = this.branchCountryAppCode;
    value['district'] = this.branchDistricAppCode;
    value['organizationId'] = this.newOrgId;
    value['institutionId'] = this.instituteId;
    value['groupId'] = this.newGroupId;
    value['branchPostOffice'] = this.branchPostOffice.toString() ? this.branchPostOffice.toString() : this.getBrachByIdArray.postOffice;
    value['userId'] = "LMS001"
    value['formCode'] = "PG0001"
    value['logo_base64'] = this.fileDetails1.files ? this.fileDetails1.files[0] : "";
    value['pinCode'] = Number(this.branchpinCode)
    value['mobile'] = Number(this.branchMobile)
    value['branchCode'] = this.branchShortName;
    // value['branchId'] = Number(1)
    if (!this.getBrachByIdArray.id) {
      this.http
        .post(
          global.InstitutionStructure.createBranch,
          JSON.stringify(value),
          { headers: global.HeaderValue1 }
        )
        .subscribe((data) => {
          if (data['error'] == false) {
            this.getTheBranchList();
            this.toastr.success("Branch Added Successfully")
            this.closeButton.nativeElement.click();
            this.branchTalukAppCode = "";
            this.branchStateAppCode = "";
            this.branchCountryAppCode = "";
            this.branchDistricAppCode = "";
            this.branchPostOffice = "";
            this.branchDoc = "";
            this.base64textString = "";
            this.branchpinCode = "";
            this.branchMobile = "";
            this.branchShortName = "";
            this.BranchSubmitForm.reset();
            // this.instituteId = data['result'].id
            // this.newOrgId = data['result'].organizationId
            // this.newGroupId = data['result'].groupId
          }
        })
    }
    else {
      value['id'] = this.getBrachByIdArray.id;
      value['taluk'] = this.getBrachByIdArray.taluk;
      value['state'] = this.getBrachByIdArray.state;
      value['country'] = this.getBrachByIdArray.country;
      value['district'] = this.getBrachByIdArray.district;
      value['organizationId'] = this.newOrgId;
      value['institutionId'] = this.instituteId;
      value['groupId'] = this.newGroupId;
      value['postOffice'] = this.postOffice.toString();
      value['userId'] = "LMS001"
      value['formCode'] = "PG0001"
      value['logo_base64'] = this.base64textString;
      value['pinCode'] = Number(this.branchpinCode)
      value['mobile'] = Number(this.branchMobile)
      value['branchCode'] = this.branchShortName;
      // value['branchId'] = Number(1)
      this.http
        .post(
          global.InstitutionStructure.updateBrachById,
          JSON.stringify(value),
          { headers: global.HeaderValue1 }
        )
        .subscribe((data) => {
          if (data['error'] == false) {
            this.getTheBranchList();
            this.toastr.success("Branch Updated Successfully")
            this.closeButton.nativeElement.click();
            this.branchTalukAppCode = "";
            this.branchStateAppCode = "";
            this.branchCountryAppCode = "";
            this.branchDistricAppCode = "";
            this.branchPostOffice = "";
            this.branchDoc = "";
            this.base64textString = "";
            this.branchpinCode = "";
            this.branchMobile = "";
            this.branchShortName = "";
            this.BranchSubmitForm.reset();
            // this.instituteId = data['result'].id
            // this.newOrgId = data['result'].organizationId
            // this.newGroupId = data['result'].groupId
          }
        })
    }
  }


  /**
   * 
   * @param value institution form values
   */

  branch: any;
  document: any;
  documentname: any;
  documentNumber: any;
  docUpload: any;
  onSubmitStatutory(value) {
    if (this.branch == "" || this.branch == null) {
      this.toastr.error("Please Enter the Branch Name");
      $('html,body').animate({
        scrollTop: $(".branch").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".branch").focus();
      return;
    }
    if (this.document == "" || this.document == null) {
      this.toastr.error("Please Enter the Document");
      $('html,body').animate({
        scrollTop: $(".document").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".document").focus();
      return;
    }
    if (this.documentname == "" || this.documentname == null) {
      this.toastr.error("Please Enter the Document Name");
      $('html,body').animate({
        scrollTop: $(".documentname").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".documentname").focus();
      return;
    }
    // if (this.branchDoc== "" || this.branchDoc== null) {
    //   this.toastr.error("Please Enter the Branch Document");
    //   $('html,body').animate({
    //     scrollTop: $(".branchDoc").offset().top - 70
    //   },
    //     'slow');
    //     this.renderer.selectRootElement(".branchDoc").focus();
    //   return;    
    // }
    if (this.documentNumber == "" || this.documentNumber == null) {
      this.toastr.error("Please Enter the Document Number");
      $('html,body').animate({
        scrollTop: $(".documentNumber").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".documentNumber").focus();
      return;
    }
    if (this.docUpload == "" || this.docUpload == null) {
      this.toastr.error("Please Upload Document");
      $('html,body').animate({
        scrollTop: $(".docUpload").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".docUpload").focus();
      return;
    }
    value['branchCode'] = this.branch;
    value['statutoryCode'] = this.document;
    value['documentType'] = this.document;
    value['documentName'] = this.documentname;
    value['documentNumber'] = this.documentNumber;
    value['organizationId'] = this.newOrgId;
    value['institutionId'] = this.instituteId;
    value['groupId'] = this.newGroupId;

    value['docUpload'] = this.fileDetails2.files ? this.fileDetails2.files[0] : "";
    value['userId'] = "LMS001";
    value['formCode'] = "PG0001";
    // value['logo_base64'] = this.base64textString
    this.http
      .post(
        global.InstitutionStructure.createStatutory,
        JSON.stringify(value),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.getTheStatutoryList();
          this.toastr.success("Statutory Added Successfully");
          this.closeStatutoryButton.nativeElement.click();
          this.base64String = "";
          this.branch = "";
          this.document = "";
          this.documentname = "";
          this.documentNumber = "";
          this.docUpload = "";
          this.statutorysubmitForm.reset();
        }
      })
  }

  onUpdateStatutory(value) {
    value['id'] = this.getStatutoryByIdArray.id;
    value['branchCode'] = this.branch;
    value['statutoryCode'] = this.document;
    value['documentType'] = this.document;
    value['documentName'] = this.documentname;
    value['documentNumber'] = this.documentNumber;
    value['organizationId'] = this.newOrgId;
    value['institutionId'] = this.instituteId;
    value['groupId'] = this.newGroupId;
    value['docUpload'] = this.fileDetails2.files ? this.fileDetails2.files[0] : "";
    value['userId'] = "LMS001"
    value['formCode'] = "PG0001"
    // value['logo_base64'] = this.base64textString
    this.http
      .post(
        global.InstitutionStructure.updateStatutory,
        JSON.stringify(value),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.getTheStatutoryList();
          this.toastr.success("Statutory Updated Successfully");
          this.closeStatutoryButton.nativeElement.click();
          this.base64String = "";
          this.branch = "";
          this.document = "";
          this.documentname = "";
          this.documentNumber = "";
          this.docUpload = "";
          this.statutorysubmitForm.reset();
        }
      })
  }

  swalFire() {
    if (!this.hideOptAdd) {
      Swal.fire({
        text: 'Institution Structure Created Successfully',
        icon: 'success'
      });
      this.router.navigate(["/master/organization-structure-list"]);
    }

    else {
      Swal.fire({
        text: 'Please Add Institution',
        icon: 'warning'
      });
    }
  }

  onClickAddBranchDetails(value) {
    this.onSubmitOrganization(value)
  }


  docList = [];
  getDocumentTypeList() {
    let tempNew = {
      "codeType": "document_type",
      "codeId": "DT",
      "organizationId": 1,
      "groupId": 1,
      "institutionId": 1,
    }
    let temp = [];
    this.http.post(global.SystemCodes.getbyidsystemCode, JSON.stringify(tempNew), { headers: global.HeaderValue1 }).subscribe(
      data => {
        this.docList = data['result'];
      }
    )
  }

  /**
   * to fetch the file what they have uploaded and convert to base64 formate
   * @param event files what they have uploaded
   */
  DocFileArray1: any = []; fileDetails1: any = {}; imageUrls1: any; fileData1: any;
  onFileChangeBranch(event) {
    if (event.target.files && event.target.files[0]) {
      const newFileData = event.target.files;
      if (newFileData[0].size > 200000000000) {
        Swal.fire({
          text: 'Image Size should not exceed 20Mb',
          icon: 'error'
        });
      } else {
        // Clear previous file details
        this.fileDetails1 = {};
        this.DocFileArray = [];

        for (let i = 0; i < newFileData.length; i++) {
          let TemFiles: any = [];
          this.fileDetails1 = {
            name: '',
            size: '',
            type: '',
            files: ''
          };
          var reader = new FileReader();
          reader.onload = (event: any) => {
            TemFiles.push(event.target.result);
          }
          reader.readAsDataURL(newFileData[i]);
          this.fileDetails1['name'] = newFileData[i].name;
          this.documentDescription = newFileData[i].name;
          this.fileDetails1['size'] = newFileData[i].size;
          this.fileDetails1['type'] = newFileData[i].type;
          this.documentType = newFileData[i].type;
          this.fileDetails1['files'] = TemFiles;
          this.DocFileArray.push(this.fileDetails1);
        }
      }
    }
  }

  allBranchList: any = []; branchNameListArray: any = [];
  getTheBranchList() {
    let temp = {
      'organizationId': this.newOrgId,
      'institutionId': this.instituteId,
      'groupId': this.newGroupId,
    }
    this.http
      .post(
        global.InstitutionStructure.listOfAllBranch,
        JSON.stringify(temp),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.allBranchList = data['result'];
          this.branchId = this.allBranchList.id;
          this.branchNameListArray = data['result']
        }
      })
  }

  allStatutoryList: any = []; statutoryNameListArray: any = [];
  getTheStatutoryList() {
    let temp = {
      'organizationId': this.newOrgId,
      'institutionId': this.instituteId,
      'groupId': this.newGroupId,
    }
    this.http
      .post(
        global.InstitutionStructure.listStatutory,
        JSON.stringify(temp),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.allStatutoryList = data['result']
          this.statutoryNameListArray = data['result']
        }
      })
  }

  institutionEditObject: any = {};
  getIstitutionalData(value) {

    let tempDetailsObject = {
      "organizationId": value.organizationId,
      "groupId": value.groupId,
      "id": value.update
    }
    this.http
      .post(
        global.InstitutionStructure.getInstitutionDetailsById,
        JSON.stringify(tempDetailsObject),
        { headers: global.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.institutionEditObject = data['result']
          this.organizationName = data['result'].organisationName;
          this.organizationId = data['result'].organizationId;
          this.groupName = data['result'].groupName;
          this.groupId = data['result'].groupId;
          this.instituteId = data['result'].id;
          this.newOrgId = data['result'].organizationId;
          this.newGroupId = data['result'].groupId;
          this.logoName = data['result'].logo_base64;
          this.institutionShortName = data['result'].institutionShortName;
          this.institutionName = data['result'].institutionName;
          this.institutionHead = data['result'].institutionHead;
          this.optionalDiscription = data['result'].optionalDiscription;
          this.address = data['result'].address
          this.pinCode = data['result'].pinCode;
          this.onChangePincode(this.pinCode);
          this.postOffice = Number(data['result'].postOffice);
          this.email = data['result'].email
          this.mobile = data['result'].mobile
          this.landline = data['result'].landline
          this.webSite = data['result'].webSite;
          this.hideOptAdd = false
          this.getTheStatutoryList();
          this.getTheBranchList();
        }
      })
  }

  onChangeBranchMobileNumber(e) {
    if (e.target.value.length < 10) {
      Swal.fire({
        text: "PLease check mobile number",
        icon: 'warning'
      });
      this.branchMobile = ""
    }
  }

  ViewUpload() {
    this.ImageView = this.logoName;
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
    <object data="${this.logoName}" width="100%" height="501" style="height: 100vh;"></object>
    </body>
      </html>`);
    popupWin.document.close();
  }


  ViewUploadBranch() {
    this.ImageView = this.branchUploadImage;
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
    <object data="${this.branchUploadImage}" width="100%" height="501" style="height: 100vh;"></object>
    </body>
      </html>`);
    popupWin.document.close();
  }

  ViewUploadDocument() {
    this.ImageView = this.documentUploadedImage;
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
    <object data="${this.documentUploadedImage}" width="100%" height="501" style="height: 100vh;"></object>
    </body>
      </html>`);
    popupWin.document.close();
  }
}
