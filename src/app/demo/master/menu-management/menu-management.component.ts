import { Component, OnInit, Renderer2 } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators, FormsModule } from '@angular/forms';
import * as globals from '../../../global';
import { NgModule } from '@angular/core';
import { HttpClient } from '@angular/common/http';
declare var $: any;
import { Router, ActivatedRoute, Params } from '@angular/router';
// import { Select2OptionData } from 'ng-select2';
import { Options } from 'select2';
import Swal from 'sweetalert2'
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-menu-management',
  templateUrl: './menu-management.component.html',
  styleUrls: ['./menu-management.component.scss']
})
export class MenuManagementComponent {
  loading: boolean; MenuArray: any = []; id: any; organisationName: any;

  PageSettingsForm: UntypedFormGroup;
  organId = [
    {
      id: 1,
      name: 'Organization Name'
    }
  ];
  groupId = [
    {
      id: 1,
      name: "Vydehi"
    }
  ];
  InstitutionId = [
    {
      id: 1,
      name: "LMS"
    }
  ];
  menuName: any
  mainMenuArray = []; mainMenuList = []; subMenuArray = []; subMenuList = []; tailManuArray = []; tailMenuList = []; pageId: any;
  public bedCategoryList: []; mainMenuId: any; subMenuId: any; TailMenuId: any; pageListArray = [];organization:any;
  mainMenu: any; subMenu: any; tailMenu: any; pageDesc: any; pageUrl: any; pageTitle: any; pageIcon: any;
  fetchObj: any;submitMenuManagementButton:boolean;updateMenuManagementButton:boolean;
  userId: any;
  loginDetails: any = {};
  constructor(private fb: UntypedFormBuilder, private http: HttpClient, private activatedRouter: ActivatedRoute, private router: Router, private toastr: ToastrService, private renderer: Renderer2) {
    this.PageSettingsForm = fb.group({
      mainMenu: ['', Validators.required],
      subMenu: ['', null],
      pageDesc: ['', Validators.required],
      pageUrl: ['', Validators.required],
      pageTitle: ['', Validators.required],
      tailMenu: ['', null]
    })


    this.activatedRouter.queryParams.subscribe(params => {
      this.pageId = params['id'];
      if (Number(this.pageId) > 0) {
        this.getPageList(this.pageId)
      }
    })
  }

  ngOnInit(): void {
    this.newArray = globals.fetchDataFromLocalStore();
    this.loginDetails = localStorage.getItem('LMSLOGGEDINUSERDATA');
    const data = JSON.parse(this.loginDetails);
    this.userId =  data['userId'],
    // this.newArray = globals.fetchDataFromLocalStore();
    this.getMainMenuList();
  //   this.getSubMeniList();
  //  this.getTailMenuList();
    // this.getOrganisationList();
  }

  mainmenuId: any
  getMainMenuList() {
    let FeesObject = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
    }
    this.loading = true;
    let temp = [];
    this.http.post(globals.menuManagement.menuArrayList, JSON.stringify(FeesObject), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.mainMenuArray = data['result'];
        this.mainmenuId = this.mainMenuArray[0]['id']
        // if (this.mainMenuArray.length > 0) {
        //   this.mainMenuArray.forEach(element => {
        //     temp.push({ id: element.id, text: element.applicationCodeDesc })
        //   });
        //   this.mainMenuList = temp;
        //   this.loading = false;
        // }

      }
    )
  }
  //Organisation id , grp id and bussiness id API Integration
  //vidya
  Orgname: any; orgNameList: any = [];
  OrgList: any; organizationId: any;
  // getOrganisationList() {
  //   let temp = [];
  //   this.http.post(globals.OrganisationStructure.getAllOrgStructure, JSON.stringify({}), { headers: globals.HeaderValue1 }).subscribe(
  //     data => {
  //       this.OrgList = data['result'];

  //       this.OrgList.forEach(element => {

  //         temp.push({ id: element.id, text: element.organisationName })
  //         this.organizationId = element.id
  //       })
  //       this.orgNameList = temp;
  //     }
  //   )
  // }
  // GrpList: any; GroupList: any = [];
  // grpName: any;
  // getgroupList(e) {
  //   let temp = [];
  //   this.http.post(globals.OrganisationStructure.getAllGroup, JSON.stringify({ "organizationId": e }), { headers: globals.HeaderValue1 }).subscribe(
  //     data => {
  //       this.GrpList = data['result'];
  //       if (this.GrpList.length > 0) {
  //         this.GrpList.forEach(element => {
  //           temp.push({ id: element.id, text: element.groupName })
  //           this.grpName = element.id
  //         });
  //         this.GroupList = temp;
  //       }
  //     }
  //   )
  // }
  // bussinessId: any; bussinessListArray: any = [];
  // buisnessList: any;
  // getBuisnessList(e) {
  //   let temp = [];
  //   this.http.post(globals.OrganisationStructure.getAllBuisnessId, JSON.stringify({ "groupId": e }), { headers: globals.HeaderValue1 }).subscribe(
  //     data => {
  //       this.buisnessList = data['result'];
  //       if (this.buisnessList.length > 0) {
  //         this.buisnessList.forEach(element => {
  //           temp.push({ id: element.id, text: element.businessName })
  //           this.bussinessId = element.id
  //         });
  //         this.bussinessListArray = temp;
  //       }
  //     }
  //   )
  // }
  getSubMeniList() {
    let subObj = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'id': this.mainmenuId
    }
    this.loading = true;
    let temp = [];
    this.http.post(globals.menuManagement.subMenuArrayList, JSON.stringify(subObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.subMenuArray = data['result'];
        // if (this.subMenuArray.length ) {
        //   this.subMenuArray.forEach(element => {
        //     temp.push({ id: element.id, text: element.applicationCodeDesc })
        //   });
        //   this.subMenuList = temp;
        //   this.loading = false;
        // }

      }
    )
  }

  getTailMenuList() {
    let b = {
      'organizationId': this.newArray.organizationId,
      'groupId': this.newArray.groupId,
      'institutionId': this.newArray.institutionId,
      'menuId ': this.id,
      'id': this.mainmenuId
    }
    this.loading = true;
    let temp = [];
      this.http.post(globals.menuManagement.tailmenuArraylist, JSON.stringify(b), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.tailManuArray = data['result'];
        // if (this.tailManuArray.length ) {
        //   this.tailManuArray.forEach(element => {
        //     temp.push({ id: element.id, text: element.applicationCodeDesc })
        //   });
        //   this.tailMenuList = temp;
        //   this.loading = false;
        // }
      }
    )
  }
  mainMenuName: any;
  getmainMenuArray(e) {
    for (let i = 0; i < this.mainMenuArray.length; i++) {
      if (this.mainMenuArray[i].roleName == e) {
        this.mainMenuId = this.mainMenuArray[i].id
        this.mainMenuName = this.mainMenuArray[i].applicationCodeDesc
      }
    }
  }

  selSubMenu(e) {
    for (let i = 0; i < this.subMenuArray.length; i++) {
      if (this.subMenuArray[i].roleName == e) {
        this.subMenuId = this.subMenuArray[i].id
      }
    }
  }

  selTailMenu(e) {
    for (let i = 0; i < this.tailManuArray.length; i++) {
      if (this.tailManuArray[i].roleName == e) {
        this.TailMenuId = this.tailManuArray[i].id
      }
    }
  }

  MenuArrayObj: any = {}; menuOrgArray: any = []; menuOrgObj: any = {}
  menuGrpArray: any = []; menuGrpObj: any = {};
  menuBusinessArray: any = []; menubusinessObj: any = {};
  add() {
    // console.log(this.MenuArrayObj.organisationName,this.MenuArrayObj.groupName ,this.MenuArrayObj.businessName )
    if (this.MenuArrayObj.organisationName != "" || this.MenuArrayObj.organisationName != undefined && this.MenuArrayObj.groupName != "" || this.MenuArrayObj.groupName != undefined && this.MenuArrayObj.businessName != null || this.MenuArrayObj.businessName != undefined) {
      for (const element of this.organId) {
        if (this.MenuArrayObj.organisationName == element.id) {
          this.MenuArrayObj.organisationNameValue = element.name
        }
      }

      for (const element of this.groupId) {
        if (this.MenuArrayObj.groupName == element.id) {
          this.MenuArrayObj.groupNameValue = element.name
        }
      }
      for (const element of this.InstitutionId) {
        if (this.MenuArrayObj.businessName == element.id) {
          this.MenuArrayObj.businessNameValue = element.name
        }
      }



      this.MenuArrayObj = {
        "organisationName": this.MenuArrayObj.organisationName,
        "groupName": this.MenuArrayObj.groupName,
        "businessName": this.MenuArrayObj.businessName,
        "organisationNameValue": this.MenuArrayObj.organisationNameValue,
        "groupNameValue": this.MenuArrayObj.groupNameValue,
        "businessNameValue": this.MenuArrayObj.businessNameValue,
      }
      this.MenuArray.push(this.MenuArrayObj);
      // for (let i = 0; i < this.MenuArray.length; i++) {
      //   let data = Object.keys(this.MenuArray[i])
      //   for (let j = 0; j < data.length; j++) {
      //     if (data[j] == "organisationName") {
      //       this.menuOrgArray[i] = this.MenuArray[i].organisationName
      //     } else if (data[j] == "groupName") {
      //       this.menuGrpArray[i] = this.MenuArray[i].groupName
      //     } else if (data[j] == "businessName") {
      //       this.menuBusinessArray[i] = this.MenuArray[i].businessName
      //     }
      //   }
      // }
      this.MenuArrayObj = {};
      this.MenuArrayObj.organisationName = '';
      this.MenuArrayObj.groupName = '';
      this.MenuArrayObj.businessName = '';
    }
    else {
      Swal.fire({
        title: 'Please Fill the Mandatory Field..!',
        icon: 'error'
      });
    }
  }

  remove(i) {
    this.MenuArray.splice(i, 1);
  }
  disableforEdit: boolean;
  activePharmaLink: any; activeLabLink: any; activeStoreLink: any; activeCSSDLink: any; activeOtLink: any; activeBioMedical: any;


  getPageList(id) {
    this.MenuArrayObj = {};
    let listObj = {
      organizationId: 1,
      groupId: 1,
      institutionId: 1,
      id: id,
    }
    this.disableforEdit = true;

    this.http.post(globals.menuManagement.getMenu, JSON.stringify(listObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        try {
          if (data['menu']) {
            this.pageListArray = data['menu'];

            if (this.pageListArray) {

              this.mainMenu = this.pageListArray['menuName'];
              this.subMenu = this.pageListArray['subMenuName'];
              this.tailMenu = this.pageListArray['tailMenuName'];
              this.pageDesc = this.pageListArray['pageName'];
              this.pageUrl = this.pageListArray['link'];
              this.pageTitle = this.pageListArray['title'];
              this.pageIcon = this.pageListArray['icon'];

              if (this.pageListArray['organizationId'] !== undefined) {
                this.MenuArrayObj.organisationName = this.pageListArray['organizationId'];
              }

              if (this.pageListArray['groupId'] !== undefined) {
                this.MenuArrayObj.groupName = this.pageListArray['groupId'];
              }

              if (this.pageListArray['businessId'] !== undefined) {
                this.MenuArrayObj.businessName = this.pageListArray['businessId'];
              }
            }
          }
        } catch (error) {
          console.error("Error in getPageList:", error);
        }
      },
      error => {
        console.error("HTTP Post Error:", error);
      }
    );
  }




  createMenuObj: any = {};
  updateMenuObj: any = {}; newArray: any;
  isTailMenu: any; isSubMenu: any;
  businessName: any; groupName: any;
  submitPageSettingsForm() {
    if (this.mainMenu == "" || this.mainMenu == null) {
      this.toastr.error("Please Select Main Menu");
      $('html,body').animate({
        scrollTop: $(".mainMenu").offset().top - 70
      },
        'slow');
      return;
    }
    // if (this.subMenu == "" || this.subMenu == null) {
    //   this.toastr.error("Please Select Sub Menu");
    //   $('html,body').animate({
    //     scrollTop: $(".subMenu").offset().top - 70
    //   },
    //     'slow');
    //     this.renderer.selectRootElement(".subMenu").focus();
    //   return;
    // }
    // if (this.tailMenu == "" || this.tailMenu == null) {
    //   this.toastr.error("Please Select Tail Menu");
    //   $('html,body').animate({
    //     scrollTop: $(".tailMenu").offset().top - 70
    //   },
    //     'slow');
    //     this.renderer.selectRootElement(".tailMenu").focus();
    //   return;
    // }
    if (this.pageDesc == "" || this.pageDesc == null) {
      this.toastr.error("Please EnterPage Name");
      $('html,body').animate({
        scrollTop: $(".pageDesc").offset().top - 70
      },
        'slow');
        this.renderer.selectRootElement(".tailMenu").focus();
      return;
    }

    if (this.pageUrl == "" || this.pageUrl == null) {
      this.toastr.error("Please Enter Page Url");
      $('html,body').animate({
        scrollTop: $(".pageUrl").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".pageUrl").focus();
      return;
    }
    if (this.pageTitle == "" || this.pageTitle == null) {
      this.toastr.error("Please Enter Page Title");
      $('html,body').animate({
        scrollTop: $(".pageTitle").offset().top - 70
      },
        'slow');
      this.renderer.selectRootElement(".pageTitle").focus();
      return;
    }
    if(this.subMenu && String(this.subMenu).length > 0){
      this.isSubMenu = 1;
    }
    else{
      this.isSubMenu = 0;
    }
    if(this.tailMenu && String(this.tailMenu).length > 0){
      this.isTailMenu = 1;
    }
    else{
      this.isTailMenu = 0;
    }

    this.submitMenuManagementButton = true;
    this.updateMenuManagementButton = true;
    this.createMenuObj['menuName'] = this.mainMenu;
    this.createMenuObj['menuOrder'] = 1;
    this.createMenuObj['icon'] = 1;
    this.createMenuObj['subMenu'] = this.subMenu;
    this.createMenuObj['tailMenu'] = this.tailMenu;
    this.createMenuObj['isSubMenu'] = this.isSubMenu;
    this.createMenuObj['isTailMenu'] = this.isTailMenu;
    this.createMenuObj['pageName'] = this.pageDesc;
    this.createMenuObj['pageLink'] = this.pageUrl;
    this.createMenuObj['pageTitle'] = this.pageTitle;
    this.createMenuObj['isHomeMenu'] = 1;
    this.createMenuObj['userId'] = this.userId;
    this.createMenuObj['formCode'] = "PG0001";
    // this.createMenuObj['children'] = this.MenuArray;
    // this.createMenuObj['terminalId'] = "R001";
    this.createMenuObj['organizationId'] = 1;
    this.createMenuObj['groupId'] = 1;
    this.createMenuObj['institutionId'] = 1;
    // value['lineitems'] = this.MenuArray;
    if (this.pageId == undefined || this.pageId == null) {
      this.http.post(globals.menuManagement.createMenuManagement, JSON.stringify(this.createMenuObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
            if (data['error'] == false) {
              Swal.fire({
                title: data['message'],
                icon: 'success'
              });
              this.PageSettingsForm.reset();
              this.router.navigate(['/master/menu-creation-list'])
              this.updateMenuManagementButton = true;
              this.submitMenuManagementButton = true;
            } else {
              this.updateMenuManagementButton = false;
              this.submitMenuManagementButton = false;
              Swal.fire({
                title: data['message'],
                icon: 'error'
              });
            }
          }
      )
    } else {
      this.updateMenuObj['organizationId'] = 1;
      this.updateMenuObj['groupId'] = 1;
      this.updateMenuObj['institutionId'] = 1;
      this.updateMenuObj['userId'] = this.userId;
      this.updateMenuObj['formCode'] = "PG0001";
      this.updateMenuObj['id'] = this.pageId;
      this.updateMenuObj['pageName'] = this.pageDesc;
      this.updateMenuObj['pageLink'] = this.pageUrl;
      this.updateMenuObj['pageTitle'] = this.pageTitle;
      this.http.post(globals.menuManagement.updateMenuManagement, JSON.stringify(this.updateMenuObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          if (data['result'].length) {
            if (data['error'] == false) {
              Swal.fire({
                title: data['message'],
                icon: 'success'
              });
              this.router.navigate(['/master/menu-creation-list'])
            } else {
              Swal.fire({
                title: data['message'],
                icon: 'error'
              });
            }
          }
        }
      )
    }
  }
  onCancel() {
    this.router.navigate(['/master/menu-creation-list'])
  }



  onChangeMainMenu(value,key) {
    // let find = this.mainMenuArray.find(x => x?.[key] == value.target.value);
    // if (find) {
    //   this.organizationId = find.id;
    //   this.mainMenu = find.mainMenu;
    //   this.getBusinessList(this.organization)
    // } else {
    //   this.organizationId = 0;
    //   this.mainMenu = value.target.value;
    // }
  }
  // getBusinessList(organization){
  //   let organizationObj = {
  //     organizationId: organization
  //   }
  //   this.http
  //     .post(
  //       global.menuManagement.mainMenuLists,
  //       JSON.stringify(organizationObj),
  //       { headers: global.HeaderValue1 }
  //     )
  //     .subscribe((data) => {
  //       if (data['error'] == false) {
  //         this.subMenuArray = data['result']
  //         this.tailManuArray = data['result']
  //       }
  //     })
  // }
  
}
