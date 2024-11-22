import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { HttpClientModule, HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminComponent } from './theme/layout/admin/admin.component';
import { NavigationItem } from './theme/layout/admin/navigation/navigation';
import { NavBarComponent } from './theme/layout/admin/nav-bar/nav-bar.component';
import { NavLeftComponent } from './theme/layout/admin/nav-bar/nav-left/nav-left.component';
import { NavRightComponent } from './theme/layout/admin/nav-bar/nav-right/nav-right.component';
import { NavigationComponent } from './theme/layout/admin/navigation/navigation.component';
import { NavLogoComponent } from './theme/layout/admin/nav-bar/nav-logo/nav-logo.component';
import { NavContentComponent } from './theme/layout/admin/navigation/nav-content/nav-content.component';
import { NavGroupComponent } from './theme/layout/admin/navigation/nav-content/nav-group/nav-group.component';
import { NavCollapseComponent } from './theme/layout/admin/navigation/nav-content/nav-collapse/nav-collapse.component';
import { NavItemComponent } from './theme/layout/admin/navigation/nav-content/nav-item/nav-item.component';
import { SharedModule } from './theme/shared/shared.module';
import { ConfigurationComponent } from './theme/layout/admin/configuration/configuration.component';
// import { interceptorProviders } from './interceptors-list';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { NgSelectModule } from '@ng-select/ng-select';
import { MasterModule } from "./demo/master/master.module";
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VideoProcessingService } from './video-processing-service';
import { CourseModuleModule } from './demo/course-module/course-module.module';
import { DataTablesModule } from "angular-datatables";
import { ToastrModule } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { NgxSpinnerModule } from "ngx-spinner";

import { MyHttpInterceptor } from './auth/http-interceptor';
import { ResetPasswordComponent } from './reset-password/reset-password.component'
import { NgWhiteboardModule } from 'ng-whiteboard';
import { PdfViewerComponent } from './pdf-viewer/pdf-viewer.component';
import { WebviewerComponent } from './webviewer/webviewer.component';


@NgModule({
  declarations: [
    AppComponent,
    AdminComponent,
    NavBarComponent,
    NavLeftComponent,
    NavRightComponent,
    NavigationComponent,
    NavLogoComponent,
    NavContentComponent,
    NavGroupComponent,
    NavItemComponent,
    NavCollapseComponent,
    ConfigurationComponent,
    GuestComponent,
    LoginComponent,
    ResetPasswordComponent,
    PdfViewerComponent,
    WebviewerComponent,
  ],
  imports: [
    ToastrModule.forRoot({
    positionClass: 'toast-top-right', // You can customize the position
    preventDuplicates: true, // Prevent duplicates
    // progressBar: true, // Show a progress bar
  }), BrowserModule, AppRoutingModule,
    SharedModule,
    BrowserAnimationsModule,
    NgSelectModule,
    FormsModule,
    CourseModuleModule,
    DataTablesModule,
    MasterModule,
    ReactiveFormsModule,
    HttpClientModule,
    NgxSpinnerModule.forRoot(),
    NgWhiteboardModule,
  ],

  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  providers: [NavigationItem, VideoProcessingService, DatePipe,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: MyHttpInterceptor,
      multi: true
    },
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
