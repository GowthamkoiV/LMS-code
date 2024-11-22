import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, FormsModule, Validators, FormGroup, FormBuilder } from '@angular/forms';
// import { Select2OptionData } from 'ng-select2';
import { Options } from 'select2';
import * as globals from '../../../global';
import { HttpClient } from "@angular/common/http";
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
// import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-menu-permission',
  templateUrl: './menu-permission.component.html',
  styleUrls: ['./menu-permission.component.scss']
})
export class MenuPermissionComponent {

  /**
 * Menu Permission 
 *
 * Author = Pooja
 *
 * 30-11-2023
 */
  loading: boolean;
  mainMenu = []; subMenu = []; tailMenu = []; tailMenuList = []; pageId: any;
  roleName: any; tailmenu: any; subMenuName: any;
  role_type: any; organisationName: any; groupName: any; businessName: any;
  ButtonValue: any;
  PermissionForm: UntypedFormGroup;
  public options: Options;
  userType: any; button = 'Permission'
  SubMenuBlock: boolean; InnerMenuBlock: boolean;
  PerTable: boolean; saveButton: boolean;
  hideSave: boolean = true;
  submitPermissionButton:boolean;
  userTypeList = [
    { id: 1, name: 'Teacher' },
    { id: 2, name: 'Student' },
    { id: 3, name: 'Parent' },
  ];

  orgNameList: any = []

  GroupList = [
  ]

  bussinessList = [
  ]

  // MenuData = [
  //   { id: 1, name: 'Home' },
  //   { id: 2, name: 'Profile' },
  //   { id: 3, name: 'Settings' },
  //   { id: 4, name: 'Logout' },
  // ]

  SubMenuData = [
    { id: 1, name: 'Dashboard' },
    { id: 2, name: 'User Management' },
    { id: 6, name: 'Courses' },
    { id: 7, name: 'Subjects' },
    { id: 8, name: 'Classes' },
    { id: 12, name: 'Attendance' },
    { id: 13, name: 'Timetable' },
    { id: 14, name: 'Assignments' },
    { id: 15, name: 'Exams' },
    { id: 16, name: 'Reports' },
  ]
  PermissionTable: boolean;
  performUserPermission: any;
  loginDetails: any = {};
  constructor(private fb: UntypedFormBuilder,
    private activatedRouter: ActivatedRoute,
    private http: HttpClient,
    private Router: Router,
    private router: Router) {
    this.ButtonValue = "Save";
    this.PermissionForm = fb.group({
      roleName: ['', Validators.required],
      tailmenu: ['', Validators.required],
      menuName: ['', Validators.required],
      subMenuName: ['', Validators.required],
      businessName: ['', Validators.required],
      groupName: ['', Validators.required],
      organisationName: ['', Validators.required],
      role_type: ['', Validators.required],
      userType: ['', Validators.required],

    });

  }

  public UserLevelData: [];
  UserLevelSelected: string;
  MenuSelected: string;
  SubMenuSelected: string;
  roleList: any = [];
  newArray: any = [];
  ngOnInit() {
    this.getMenuList();
    this.newArray = globals.fetchDataFromLocalStore();
    this.performUserPermission = globals.userPermissionToPerform();
    this.loginDetails = localStorage.getItem('LMSLOGGEDINUSERDATA');
    const data = JSON.parse(this.loginDetails);
    // this.userTypeBasedLogin =  data['userTypeId'],
    this.userId =  data['userId'],
    // this.getRoleTypeList();
    this.SubMenuBlock = true;
    this.InnerMenuBlock = true;
    this.PerTable = true;
    this.options = globals.SelectOptionSingle();
    this.getUserTypeList();
    // this.getRolesList();
    this.getOrganisationList();
  }


  //Organisation id , grp id and bussiness id API Integration
  //vidya




  Orgname: any;
  OrgList: any; organizationId: any;
  getOrganisationList() {
    let temp = [];
    this.http.post(globals.InstitutionStructure.listOffAllOrganization, JSON.stringify({}), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.OrgList = data['result'];

        this.OrgList.forEach(element => {

          temp.push({ id: element.id, text: element.organisationName })
          // this.organizationId = element.id
        })
        this.orgNameList = temp;
      }
    )
  }

  organizationName: any;
  /**
   * data change function for orgnization structure to fetch the selected data
   * @param value selected organization
   * @param key to match the data we are taking key, here key is organization name
   */
  onChangeOrganization(value, key) { ;
    
    let find = this.orgNameList.find(x => x.id == value.id);
    if (find) {
      this.organizationId = find.id;
      this.organizationName = find.organisationName;
      this.getBusinessList(this.organizationId)
    } else {
      this.organizationId = 0;
      this.organizationName = value.id;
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
        globals.InstitutionStructure.listOfAllGroup,
        JSON.stringify(organizationObj),
        { headers: globals.HeaderValue1 }
      )
      .subscribe((data) => {
        if (data['error'] == false) {
          this.listOfGroupArray = data['result']
        }
      })
  }

  
  GrpList: any;
  grpName: any;
  getgroupList(e) {
    let temp = [];
    this.http.post(globals.menuPermission.menuArrayList, JSON.stringify({ "organizationId": this.organisationName, "groupId": this.groupName,
   }), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.GrpList = data['result'];
        if (this.GrpList.length > 0) {
          this.GrpList.forEach(element => {
            temp.push({ id: element.id, text: element.institutionName })
            // this.grpName = element.id
          });
          this.bussinessList = temp;
        }
      }
    )
  }
  bussinessId: any; bussinessListArray: any = [];
  buisnessList: any;
  getBuisnessList(e) {
    let temp = [];
    this.http.post(globals.menuPermission.menuPermission, JSON.stringify({ "groupId": e }), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.buisnessList = data['result'];
        if (this.buisnessList.length > 0) {
          this.buisnessList.forEach(element => {
            temp.push({ id: element.id, text: element.businessName })
            // this.bussinessId = element.id
          });
          this.bussinessListArray = temp;
        }
      }
    )
  }
  SelectedOrgName: any; SelectedGrpName: any; SelectedBuisName: any;
  // changeOrganisation(e): void {
  //   this.SelectedOrgName = e.target.value;
  //   this.getgroupList(e.target.value);
  // }


  // changegroup(e): void {
  //   this.SelectedGrpName = e.target.value;
  //   this.getBuisnessList(e.target.value);
  // }


  // changeBuisness(e): void {
  //   this.SelectedBuisName = e.target.value;
  //   // this.getStorecodeList(e);
  // }

  List = []; roleTypeList = []; codeTypeObj: any = {};
  getRoleTypeList(e) {
    if (e == 21793) {
      this.codeTypeObj['codeType'] = "ROLETY"
    }
    else if (e == 21792) {
      this.codeTypeObj['codeType'] = "DT"
    }
    let temp = [];
    this.http.post(globals.menuPermission.menuPermission, JSON.stringify(this.codeTypeObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.List = data['result'];
        if (this.List.length > 0) {
          this.List.forEach(element => {
            temp.push({ id: element.id, text: element.applicationCodeDesc })
          });
          this.roleTypeList = temp;
        }
      }
    )
  }

  //Roles

  RoleList = []; RoleListArray = [];
  getRoleListArray(e) {
    if (this.userType == 21793) {
      this.codeTypeObj['codeType'] = "ROLES"
    }
    else if (this.userType == 21792) {
      this.codeTypeObj['codeType'] = "DA"
    }
    let temp = [];
    this.http.post(globals.menuPermission.menuPermission, JSON.stringify(this.codeTypeObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.RoleList = data['result'];
        if (this.RoleList.length > 0) {
          this.RoleList.forEach(element => {
            temp.push({ id: element.id, text: element.applicationCodeDesc })
          });
          this.RoleListArray = temp;
        }
      }
    )
  }

  // user Type

  userList = [];
  getUserTypeList() {
    let tempNew = {
      "codeType": "role",
      "codeId": "R",
      "organizationId": 1,
      "groupId": 1,
      "institutionId": 1,
    }
    let temp = [];
    this.http.post(globals.SystemCodes.getbyidsystemCode, JSON.stringify(tempNew), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.userList = data['result'];
        // if (this.userList.length > 0) {
        //   this.userList.forEach(element => {
        //     temp.push({ id: element.id, text: element.applicationCodeDesc })
        //   });
        //   this.userTypeList = temp;
        // }
      }
    )
  }





  RoleArray: any = [];
  roleId: any; roleListArray: any = [];
  getroleList(e) {
    let temp = [];
    this.http.post(globals.menuPermission.menuPermission, JSON.stringify({ "id": e }), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.roleList = data['response'];
        if (this.roleList.length > 0) {
          this.roleList.forEach(element => {
            temp.push({ id: element.id, text: element.roleName })
          });
          this.RoleArray = temp;
        }
      }
    )
  }
  roles: any;
  roleTypeChanged(e) {
    for (let i = 0; i < this.roleList.length; i++) {
      if (this.roleList[i].roleName == e) {
        this.roleId = this.roleList[i].id
      }
    }
  }

  menulist: any = [];
  Userchanged(e: any): void {
    this.role_type = e.value;
  }
  Menuchanged(e: any): void {
    this.MenuSelected = e;

    this.subMenuName = "";
    if (this.MenuSelected != "") {
      this.menuList.forEach(element => {
        if (element.id == this.MenuSelected) {
          if (element.Submenu.length > 0) {
            this.SubMenuBlock = false;
            this.PerTable = true;
            this.getSubmenuList(element.id);

          } else {
            this.SubMenuBlock = true;
            if (this.roleId != "") {
              // this.getPagesList();
            }
          }
        }
      });
    } else {
      // Swal.fire({
      //   text: 'Please select Menu',
      //   icon: 'error'
      // });
    }
    this.saveButton = false
    this.hideSave = true
  }
  Submenuchanged(e: any): void {
    this.SubMenuSelected = e;
    if (this.SubMenuSelected != "") {
      // this.getPagesList();
    }
  }

  allRoles = []
  rolesObj: any = {};
  getRolesList() {
    this.rolesObj['organizationId'] = 1;
    this.rolesObj['groupId'] = 1;
    this.rolesObj['institutionId'] = 1;
    this.allRoles = [];
    let temp4 = [];
    this.http.post(globals.menuPermission.menuPermission, JSON.stringify(this.rolesObj), { headers: globals.HeaderValue1 }
    ).subscribe(
      data => {
        this.allRoles = data['result'];
        this.allRoles.forEach(element => {
          temp4.push({ id: element.id, text: element.roleName })
        });
        this.allRoles = temp4;
      }
    )
  }

  pagesListArray: any = [];
  menuName: any;
  pagesList: any = []; pagespermission = {};
  getPagesList(e) {
    this.PerTable = false;
    let menuListObj = {
      "organizationId": this.organisationName,
      "institutionId": this.businessName,
      "groupId": this.groupName,
      "menuId": this.menuName,
      "userType": this.userType,
      // "menuId": this.menuName,
      // "menuId": this.menuName,
    }
    if (this.roleId) {
      this.http.post(globals.menuPermission.getMenuListPermission, JSON.stringify(menuListObj), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          this.pagesListArray = data['result'];
          this.pagesList = this.pagesListArray['List'];
          this.formCode = this.pagesListArray.formCode;
          this.permissionId = this.pagesListArray.permissionId;
          this.pagesList.forEach(element => {
            element.AddCheck = (element.add == "1") ? "checked" : '';
            element.EditCheck = (element.edit == "1") ? "checked" : '';
            element.ViewCheck = (element.view == "1") ? "checked" : '';
            element.DeleteCheck = (element.delete == "1") ? "checked" : '';
            element.PrintCheck = (element.print == "1") ? "checked" : '';
            element.isActiveCheck = (element.isActive == "1") ? "checked" : '';
            this.subMenuName = element.subMenuId;
            this.tailmenu = element.tailMenuId;
          });
        }
      )
    }
    // if(this.roleId== "" || this.roleId== undefined || this.menuName == this.menuName)
    else {
      this.http.post(globals.menuPermission.getMenuListPermission, JSON.stringify({
        "userType": this.userType,
        "organizationId": this.organisationName,
        "institutionId": this.businessName,
        "groupId": this.groupName,
        "menuId": this.menuName,
        // "roleTypeId": this.role_type,
        // "roleId": this.roleName,
        // "tailMenuId": '0',
        // "subMenuId": Sid
      }), { headers: globals.HeaderValue1 }).subscribe(
        data => {
          this.pagesListArray = data['result'];
          this.pagesList = this.pagesListArray['List'];
          this.formCode = this.pagesListArray.formCode;
          this.permissionId = this.pagesListArray.permissionId;
          this.pagesList.forEach(element => {
            
            element.AddCheck = (element.add == "1") ? "checked" : 0;
            element.EditCheck = (element.edit == "1") ? "checked" : 0;
            element.ViewCheck = (element.view == "1") ? "checked" : 0;
            element.DeleteCheck = (element.delete == "1") ? "checked" : 0;
            element.PrintCheck = (element.print == "1") ? "checked" : 0;
            element.isActiveCheck = (element.isActive == "1") ? "checked" : 0;
            element.isAuthorized = (element.authorized == "1") ? "checked" : 0;
            this.subMenuName = element.subMenuId;
            this.tailmenu = element.tailMenuId;
            // for(let i = 0; i <= this.pagesListArray.length; i++){
            //   this.permissionId = this.pagesListArray[i].PermissionId;
            // }
          });
          
        }
      )
    }
  }

  menuList: any = []; MenuData: any = [];
  menuPermissionObj: any = []; formCode: any; permissionId: any;
  getMenuList() {

    this.menuPermissionObj['organizationId'] = 1;
    this.menuPermissionObj['groupId'] = 1;
    this.menuPermissionObj['institutionId'] = 1;
    this.http.post(globals.menuPermission.mainMenuList, JSON.stringify(this.menuPermissionObj), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.menuList = data['result'];
        // if (this.menuList.length > 0) {
        //   let OptionData: any = [];
        //   let value = {
        //     id: '',
        //     text: ''
        //   }
        //   OptionData.push(value);
        //   this.menuList.forEach(element => {
        //     OptionData.push({
        //       id: element.id,
        //       text: element.pageName
        //     })
        //     this.MenuData = OptionData;
        //   });
        // } else {
        //   this.MenuData = [];

        // }

      }
    )
  }
  submenuList: any = [];
  getSubmenuList(Id) {
    this.http.post(globals.menuPermission.menuPermission, JSON.stringify({
      'menuId': Id
    }), { headers: globals.HeaderValue1 }).subscribe(
      data => {
        this.submenuList = data['result'];
        if (this.submenuList.length > 0) {
          let OptionData: any = [];
          this.submenuList.forEach(element => {
            OptionData.push({
              id: element.id,
              text: element.subMenuName
            })
            this.SubMenuData = OptionData;
          });
        } else {
          this.SubMenuData = [];
        }
      }
    )
  }

  PagePermList: any = []; managePerList: any = {}; userTypeBasedLogin: any; userId: any;
  addPermission() {

    if (this.menuName == "" || this.menuName == undefined || this.menuName == null && this.userType == "" || this.userType == undefined || this.userType == null
     && this.organisationName == "" || this.organisationName == undefined || this.organisationName == null && this.groupName == "" || this.groupName == undefined || this.groupName == null
      && this.businessName == "" || this.businessName == undefined || this.businessName == null) {

      Swal.fire({
        icon: 'warning',
        title: "Please Fill All Mandatory Fields"
      })
      return;
    }
    if (this.pagesList[0].listId == 0) {
      this.pagesList.forEach(element => {
        // element.listId = element.listId
        element.Add_Perm = (element.AddCheck == true || element.AddCheck == "checked") ? 1 : 0;
        element.Edit_Perm = (element.EditCheck == true || element.EditCheck == "checked") ? 1 : 0;
        element.View_Perm = (element.ViewCheck == true || element.ViewCheck == "checked") ? 1 : 0;
        element.Delete_Perm = (element.DeleteCheck == true || element.DeleteCheck == "checked") ? 1 : 0;
        element.Print_Perm = (element.PrintCheck == true || element.PrintCheck == "checked") ? 1 : 0;
        element.isActive_Perm = (element.isActiveCheck == true || element.isActiveCheck == "checked") ? 1 : 0;
        element.authorized = (element.isAuthorized == true || element.isAuthorized == "checked") ? 1 : 0;
        element.subMenu = element.subMenuId;
        element.tailMenu = element.tailMenuId;
        let pages = {
          "pageId": element.id,
          // "listId": element.listId ? element.listId : 0,
          "add": element.Add_Perm,
          "edit": element.Edit_Perm,
          "view": element.View_Perm,
          "delete": element.Delete_Perm,
          "print": element.Print_Perm,
          "isActive": element.isActive_Perm,
          "authorized": element.authorized,
          "subMenu" : (element.subMenu == "" || element.subMenu == undefined) ? "0" : element.subMenu,
          "tailMenu" : (element.tailMenu == "" || element.tailMenu == undefined) ? "0" : element.tailMenu,
        }
        this.PagePermList.push(pages);
      });

      

      this.managePerList['organizationId'] = this.organisationName;
      this.managePerList['groupId'] = this.groupName;
      this.managePerList['institutionId'] = this.businessName;
      // this.managePerList['formName'] = 'menuPermission';
      this.managePerList['terminalId'] = '1';
      this.managePerList['userId'] = this.userId;
      this.managePerList['userType'] = this.userType;
      this.managePerList['formCode'] = this.formCode;
      // this.managePerList['userTypeId'] = this.userType;
      //   this.managePerList['role'] = this.roleName;
      //   this.managePerList['roleTypeId'] = parseInt(this.role_type);
      this.managePerList['menu'] = this.menuName;
      this.managePerList['pages'] = this.PagePermList;
      

      this.saveButton = true
      this.hideSave = false
      this.submitPermissionButton = true;
      if (this.menuName == "" || this.menuName == undefined  && this.userType == "" || this.userType == undefined
      && this.organisationName == "" || this.organisationName == undefined && this.groupName == "" || this.groupName == undefined
       && this.businessName == "" || this.businessName == undefined) {
        this.submitPermissionButton = true;
        Swal.fire({
          title: 'Error!',
          text: "Please Fill Mandatory(*) Fileds"
        })
      } else {

        this.http.post(globals.menuPermission.createMenuPermission, JSON.stringify(this.managePerList), { headers: globals.HeaderValue1 }).subscribe(
          data => {

            if (data['error'] == false) {

              Swal.fire({
                // title: 'Success',
                text: data['message'],
                icon: 'success'
              })
              this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
                this.router.navigate(["/master/menu-permission"]);
              });
              this.submitPermissionButton = true;
              this.saveButton = true
              this.hideSave = false
              this.userType = ""
              this.organisationName = ""
              this.groupName = ""
              this.roleName = "";
              this.businessName = ""
              this.menuName = "";
              this.subMenuName = "";
              this.managePerList = {};
              this.PagePermList = [];
              this.pagesList = [];
              this.pagesListArray = [];
              this.PerTable = true;
              this.SubMenuBlock = true;
            } else {
              this.submitPermissionButton = false;
              Swal.fire({
                // title: 'Error!',
                text: data['message'],
                icon: 'error'
              })
              this.saveButton = false
              this.hideSave = true
              this.PagePermList = []
            }
          }
        )
      }
    }
    else {
      this.saveButton = true
      this.hideSave = false
      this.pagesList.forEach(element => {
        // element.listId = element.listId
        element.pageId = element.id
        element.Add_Perm = (element.AddCheck == true || element.AddCheck == "checked") ? 1 : 0;
        element.Edit_Perm = (element.EditCheck == true || element.EditCheck == "checked") ? 1 : 0;
        element.View_Perm = (element.ViewCheck == true || element.ViewCheck == "checked") ? 1 : 0;
        element.Delete_Perm = (element.DeleteCheck == true || element.DeleteCheck == "checked") ? 1 : 0;
        element.Print_Perm = (element.PrintCheck == true || element.PrintCheck == "checked") ? 1 : 0;
        element.isActive_Perm = (element.isActiveCheck == true || element.isActiveCheck == "checked") ? 1 : 0;
        element.authorized = (element.isAuthorized == true || element.isAuthorized == "checked") ? 1 : 0;
        element.permissionId = element.PermissionId;
        element.subMenu = element.subMenuId;
        element.tailMenu = element.tailMenuId;
        let permissionDetails = {
          "listId": element.listId,
          "pageId": element.pageId,
          "add": element.Add_Perm,
          "edit": element.Edit_Perm,
          "view": element.View_Perm,
          "delete": element.Delete_Perm,
          "print": element.Print_Perm,
          "isActive": element.isActive_Perm,
          "authorized": element.authorized,
          "subMenu" : (element.subMenu == "" || element.subMenu == undefined) ? "0" : element.subMenu,
          "tailMenu" : (element.tailMenu == "" || element.tailMenu == undefined) ? "0" : element.tailMenu,
          // "PermissionId": element.permissionId,
        }
        this.PagePermList.push(permissionDetails);

      });

      this.managePerList['organizationId'] = this.organisationName;
      this.managePerList['groupId'] = this.groupName;
      this.managePerList['institutionId'] = this.businessName;
      this.managePerList['PermissionId'] = this.permissionId;
      // this.managePerList['formName'] = 'menuPermission';
      this.managePerList['terminalId'] = '1';
      this.managePerList['userId'] = this.userId;
      this.managePerList['userType'] = this.userType;
      this.managePerList['formCode'] = this.formCode;
      // this.managePerList['userTypeId'] = this.userType;
      //   this.managePerList['role'] = this.roleName;
      //   this.managePerList['roleTypeId'] = parseInt(this.role_type);
      this.managePerList['menu'] = this.menuName;
      // this.managePerList['subMenu'] = (this.subMenuName == "" || this.subMenuName == undefined) ? "0" : this.subMenuName;
      // this.managePerList['tailMenu'] = (this.tailmenu == "" || this.tailmenu == undefined) ? "0" : this.tailmenu;
      this.managePerList['pages'] = this.PagePermList;

      if (this.menuName == "" || this.menuName == undefined) {

        Swal.fire({
          title: 'Error!',
          text: "Please Fill Mandatory(*) Fileds"
        })
      } else {
        this.http.post(globals.menuPermission.updateMenuPermission, JSON.stringify(this.managePerList), { headers: globals.HeaderValue1 }).subscribe(
          data => {

          if (data['error'] == false) {

            Swal.fire({
              // title: 'Success',
              text: data['message'],
              icon: 'success'
            })
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigate(["/master/menu-permission"]);
            });
            this.saveButton = true
            this.hideSave = false
            this.roleName = "";
            this.menuName = "";
            this.subMenuName = "";
            this.managePerList = {};
            this.PagePermList = [];
            this.pagesList = [];
            this.pagesListArray = [];
            this.PerTable = true;
            this.SubMenuBlock = true;
          } else {
            Swal.fire({
              // title: 'Error!',
              text: data['message'],
              icon: 'error'
            })
            this.saveButton = false
            this.hideSave = true
            this.PagePermList = []
          }
        }
      )
    }
  }
}

  // tailMenuObj = {};
  // getTailMenu() {
  //   this.tailMenuObj['menuId'] = this.mainMenu;
  //   this.tailMenuObj['subMenuId'] = this.subMenu
  //   this.loading = true;
  //   let temp7 = [];
  //   this.http.post(globals.menuPermission.menuPermission, JSON.stringify(this.tailMenuObj), { headers: globals.HeaderValue1 }).subscribe(
  //     data => {
  //       this.tailMenu = data['data'];
  //       this.tailMenu.forEach(element => {
  //         temp7.push({ id: element.id, text: element.PageList })
  //       });
  //       this.tailMenuList = temp7;
  //       this.loading = false;
  //     }
  //   )
  // }
  
}