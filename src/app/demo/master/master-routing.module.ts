import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrganizationStructureComponent } from './organization-structure/organization-structure.component';
import { AcademicYearComponent } from './academic-year/academic-year.component';
import { CourseMasterComponent } from './course-master/course-master.component';
import { SyllabusMasterComponent } from './syllabus-master/syllabus-master.component';
import { UserCreationComponent } from './user-creation/user-creation.component';
import { SystemCodesComponent } from './system-codes/system-codes.component';
import { OrganizationStructionListComponent } from './organization-struction-list/organization-struction-list.component';
import { AcademicYearListComponent } from './academic-year-list/academic-year-list.component';
import { UserCreationListComponent } from './user-creation-list/user-creation-list.component';
import { CourseListComponent } from './course-list/course-list.component';
import { MenuPermissionComponent } from './menu-permission/menu-permission.component';
import { DepartmentMaster } from 'src/app/global';
import { DepartmentMasterListComponent } from './department-master-list/department-master-list.component';
import { DepartmentMasterComponent } from './department-master/department-master.component';
import { ManageEmployeeMasterComponent } from './manage-employee-master/manage-employee-master.component';
import { EmployeeMasterListComponent } from './employee-master-list/employee-master-list.component';
import { TimeTableMasterComponent } from './time-table-master/time-table-master.component';
import { SyllabusListComponent } from './syllabus-list/syllabus-list.component';
import { MenuManagementComponent } from './menu-management/menu-management.component';
import { TimeTableListComponent } from './time-table-list/time-table-list.component';
import { MenuManagementListComponent } from './menu-management-list/menu-management-list.component'
import { FeePackageComponent } from './fee-package/fee-package.component';
import { FeePackageListComponent } from './fee-package-list/fee-package-list.component';
import { FeesMasterComponent } from './fees-master/fees-master.component';
import { FeesMasterListComponent } from './fees-master-list/fees-master-list.component';
import { ContentUploadComponent } from './content-upload/content-upload.component';

const routes: Routes = [
  {
    path: 'organization-structure',
    component: OrganizationStructureComponent,
    data: {
      route: '/master/organization-structure'
    }
  },
  {
    path: 'acadmic-year',
    component: AcademicYearComponent,
    data: {
      route: '/master/acadmic-year'
    }
  },
  {
    path: 'course-master',
    component: CourseMasterComponent,
    data: {
      route: '/master/course-master'
    }
  },
  {
    path: 'syllabus-master',
    component: SyllabusMasterComponent,
    data: {
      route: '/master/syllabus-master'
    }
  },
  {
    path: 'user-creation',
    component: UserCreationComponent,
    data: {
      route: '/master/user-creation'
    }
  },
  {
    path: 'system-codes',
    component: SystemCodesComponent,
    data: {
      route: '/master/system-codes'
    }
  },
  {
    path: 'organization-structure-list',
    component: OrganizationStructionListComponent,
    data: {
      route: '/master/organization-structure-list'
    }
  },
  {
    path: 'acadmic-year-list',
    component: AcademicYearListComponent,
    data: {
      route: '/master/acadmic-year-list'
    }
  },
  {
    path: 'user-creation-list',
    component: UserCreationListComponent,
    data: {
      route: '/master/user-creation-list'
    }
  },
  {
    path: 'course-list',
    component: CourseListComponent,
    data: {
      route: '/master/course-list'
    }
  },
  {
    path: 'menu-permission',
    component: MenuPermissionComponent,
    data: {
      route: '/master/menu-permission'
    }
  },
  {
    path: 'menu-creation',
    component: MenuManagementComponent,
    data: {
      route: '/master/menu-creation'
    }
  },
  {
    path: 'menu-creation-list',
    component: MenuManagementListComponent,
    data: {
      route: '/master/menu-creation-list'
    }
  },
  {
    path: 'department-master',
    component: DepartmentMasterComponent,
    data: {
      route: '/master/department-master'
    }
  },
  {
    path: 'department-master-list',
    component: DepartmentMasterListComponent,
    data: {
      route: '/master/department-master-list'
    }
  },
  {
    path: 'employee-master',
    component: ManageEmployeeMasterComponent,
    data: {
      route: '/master/employee-master'
    }
  },
  {
    path: 'employee-master-list',
    component: EmployeeMasterListComponent,
    data: {
      route: '/master/employee-master-list'
    }
  },
  {
    path: 'time-table',
    component: TimeTableMasterComponent,
    data: {
      route: '/master/time-table'
    }
  },
  {
    path: 'time-table-list',
    component: TimeTableListComponent,
    data: {
      route: '/master/time-table-list'
    }
  },
  {
    path: 'syllabus-list',
    component: SyllabusListComponent,
    data: {
      route: '/master/syllabus-list'
    }
  },
  {
    path: 'fee-package',
    component: FeePackageComponent,
    data: {
      route: '/master/fee-package'
    }
  },
  {
    path: 'fee-package-list',
    component: FeePackageListComponent,
    data: {
      route: '/master/fee-package-list'
    }
  },
  {
    path: 'fees-master',
    component: FeesMasterComponent,
    data: {
      route: '/master/fees-master'
    }
  },
  {
    path: 'fees-master-list',
    component: FeesMasterListComponent,
    data: {
      route: '/master/fees-master-list'
    }
  },
  {
    path: 'content-upload',
    component: ContentUploadComponent,
    data: {
      route: '/master/content-upload'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasterRoutingModule { }
