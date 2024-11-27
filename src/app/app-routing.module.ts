import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { LoginComponent } from './login/login.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component'
import { FeesCollectionReportComponent } from './demo/course-module/fees-collection-report/fees-collection-report.component';
import { PdfViewerComponent } from './pdf-viewer/pdf-viewer.component';
import { WebviewerComponent } from './webviewer/webviewer.component';
import { CourseDetailsListComponent } from './demo/course-module/course-details-list/course-details-list.component';
import { CourseDetailComponent } from './demo/course-module/course-detail/course-detail.component';
import { NewCourseDetailsComponent } from './demo/course-module/new-course-details/new-course-details.component';
import { CourseWiseSubjectDetailsComponent } from './demo/course-module/course-wise-subject-details/course-wise-subject-details.component';

const routes: Routes = [
  // { path: '', component: AdminComponent, /* ... */ },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'report', component: FeesCollectionReportComponent },
  { path: 'pdf-report', component: WebviewerComponent },
  { path: 'doc-viewer', component: PdfViewerComponent },
  { path: 'course-list',component:CourseDetailsListComponent},
  { path: 'course-details',component:CourseDetailComponent},
  { path: 'course-subject',component:CourseWiseSubjectDetailsComponent},
  { path: 'new-course-details',component:NewCourseDetailsComponent},

  {
    path: '',
    component: AdminComponent,
    children: [ 
      // ... other child routes in AdminComponent
       // {
      //   path: '',
      //   redirectTo: '/guest/login',
      //   pathMatch: 'full'
      // },
      {
        path: 'default',
        loadComponent: () => import('./demo/default/default.component')
      },
      {
        path: 'typography',
        loadComponent: () => import('./demo/elements/typography/typography.component')
      },
      {
        path: 'color',
        loadComponent: () => import('./demo/elements/element-color/element-color.component')
      },
      {
        path: 'sample-page',
        loadComponent: () => import('./demo/sample-page/sample-page.component')
      },
      {
        path: 'master',
        loadChildren: () => import('./demo/master/master-routing.module').then((m) => m.MasterRoutingModule)
      },
      {
        path: 'course',
        loadChildren: () => import('./demo/course-module/course-module-routing.module').then((m) => m.CourseModuleRoutingModule)
      },
    ]
  },
  // ... other routes
];


// const routes: Routes = [
//   {
//     path:'login',
//     component:LoginComponent,
//     // redirectTo: '/login',
//     // pathMatch: 'full'
//   },
//   { path: 'login', redirectTo: '/login', pathMatch: 'full' },

//   { path: 'reset-password',
//      component: ResetPasswordComponent },
//   {
//     path: '',
//     component: AdminComponent,
//     children: [
//       // {
//       //   path: '',
//       //   redirectTo: '/guest/login',
//       //   pathMatch: 'full'
//       // },
//       {
//         path: 'default',
//         loadComponent: () => import('./demo/default/default.component')
//       },
//       {
//         path: 'typography',
//         loadComponent: () => import('./demo/elements/typography/typography.component')
//       },
//       {
//         path: 'color',
//         loadComponent: () => import('./demo/elements/element-color/element-color.component')
//       },
//       {
//         path: 'sample-page',
//         loadComponent: () => import('./demo/sample-page/sample-page.component')
//       },
//       {
//         path: 'master',
//         loadChildren: () => import('./demo/master/master-routing.module').then((m) => m.MasterRoutingModule)
//       },
//       {
//         path: 'course',
//         loadChildren: () => import('./demo/course-module/course-module-routing.module').then((m) => m.CourseModuleRoutingModule)
//       }
//     ]
//   },
//   // {
//   //   path: '',
//   //   component: LoginComponent,
//   //   children: [
//   //     {
//   //       path: 'guest',
//   //       loadChildren: () => import('./demo/pages/authentication/authentication.module').then((m) => m.AuthenticationModule)
//   //     }
//   //   ]
//   // }
// ];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
