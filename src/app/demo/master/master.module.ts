import { NgModule,CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MasterRoutingModule } from './master-routing.module';
import { OrganizationStructureComponent } from './organization-structure/organization-structure.component';
import { AcademicYearComponent } from './academic-year/academic-year.component';
import { UserCreationComponent } from './user-creation/user-creation.component';
import { CourseMasterComponent } from './course-master/course-master.component';
import { SyllabusMasterComponent } from './syllabus-master/syllabus-master.component';
import { SystemCodesComponent } from './system-codes/system-codes.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { DataTablesModule } from 'angular-datatables';
import { NgSelectModule } from '@ng-select/ng-select';
import { OrganizationStructionListComponent } from './organization-struction-list/organization-struction-list.component';
import { AcademicYearListComponent } from './academic-year-list/academic-year-list.component';
import { UserCreationListComponent } from './user-creation-list/user-creation-list.component';
import { CourseListComponent } from './course-list/course-list.component';
import { MenuPermissionComponent } from './menu-permission/menu-permission.component';
import { DepartmentMasterComponent } from './department-master/department-master.component';
import { DepartmentMasterListComponent } from './department-master-list/department-master-list.component';
import { EmployeeMasterListComponent } from './employee-master-list/employee-master-list.component';
import { ManageEmployeeMasterComponent } from './manage-employee-master/manage-employee-master.component';
import { CKEditorModule } from 'ng2-ckeditor';
import { CameraComponent } from './camera/camera.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { WebcamModule } from 'ngx-webcam';
import { ToastrModule } from 'ngx-toastr';
import { MenuManagementComponent } from './menu-management/menu-management.component'
import { TimeTableMasterComponent } from './time-table-master/time-table-master.component';
import { SyllabusListComponent } from './syllabus-list/syllabus-list.component';
import { TimeTableListComponent } from './time-table-list/time-table-list.component';
import { ImageEditorModule } from '@syncfusion/ej2-angular-image-editor';
// import { enableRipple } from '@syncfusion/ej2-base';

import { MenuManagementListComponent } from './menu-management-list/menu-management-list.component';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FeePackageComponent } from './fee-package/fee-package.component';
import { FeePackageListComponent } from './fee-package-list/fee-package-list.component';
import { FeesMasterComponent } from './fees-master/fees-master.component';
import { FeesMasterListComponent } from './fees-master-list/fees-master-list.component';
import { TagInputModule } from 'ngx-chips';
import { MyProfileComponent } from './my-profile/my-profile.component';
import { ContentUploadComponent } from './content-upload/content-upload.component';

// enableRipple(true);

@NgModule({
    declarations: [
        OrganizationStructureComponent,
        AcademicYearComponent,
        UserCreationComponent,
        CourseMasterComponent,
        SyllabusMasterComponent,
        SystemCodesComponent,
        OrganizationStructionListComponent,
        AcademicYearListComponent,
        UserCreationListComponent,
        CourseListComponent,
        MenuPermissionComponent,
        DepartmentMasterComponent,
        DepartmentMasterListComponent,
        EmployeeMasterListComponent,
        ManageEmployeeMasterComponent,
        CameraComponent,
        MenuManagementComponent,
        TimeTableMasterComponent,
        SyllabusListComponent,
        TimeTableListComponent,
        MenuManagementListComponent,
        FeePackageComponent,
        FeePackageListComponent,
        FeesMasterComponent,
        FeesMasterListComponent,
        MyProfileComponent,
        ContentUploadComponent
    ],
    imports: [
        CommonModule,
        MasterRoutingModule,
        BrowserModule,
        FormsModule,
        ReactiveFormsModule,
        DataTablesModule,
        NgSelectModule,
        CKEditorModule,
        NgxPaginationModule,
        WebcamModule,
        ToastrModule.forRoot(),
        ImageEditorModule,
        NgxSpinnerModule.forRoot(),
        TagInputModule
    ],
    
    exports:[MyProfileComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class MasterModule { }
