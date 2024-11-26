import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseModuleRoutingModule } from './course-module-routing.module';
import { CourseDetailComponent } from './course-detail/course-detail.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { FlatpickrModule } from 'angularx-flatpickr';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
// import { DemoComponent } from './component';
import { ExamResultUploadComponent } from './exam-result-upload/exam-result-upload.component';
import { AttendanceDetailComponent } from './attendance-detail/attendance-detail.component';
import { ImageAnnotateComponent } from './image-annotate/image-annotate.component';
// import { } from '../../video'
import { ImageEditorModule } from '@syncfusion/ej2-angular-image-editor';
import { ExamResultListComponent } from './exam-result-list/exam-result-list.component';
import { DataTablesModule } from 'angular-datatables';
import { FeesCollectionListComponent } from './fees-collection-list/fees-collection-list.component';
import { FeesCollectionComponent } from './fees-collection/fees-collection.component';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FeesCollectionReportComponent } from './fees-collection-report/fees-collection-report.component';
import { PdfViewerModule } from 'ng2-pdf-viewer';
import { NgWhiteboardModule } from 'ng-whiteboard';
import { CanvasWhiteboardModule } from 'ng2-canvas-whiteboard';
import { NgxDocViewerModule } from 'ngx-doc-viewer';
import { CourseWiseSubjectDetailsComponent } from './course-wise-subject-details/course-wise-subject-details.component'
import { CourseDetailsListComponent } from './course-details-list/course-details-list.component'
// import { NavBarComponent } from '../../theme/layout/admin/nav-bar/nav-bar.component';
import { NgxCaptureModule } from 'ngx-capture'
// import { ImageViewerModule } from 'ng2-image-viewer';
import { MasterModule } from '../master/master.module';
import { VideoPlayerComponent } from './video-player/video-player.component';


import { NgxGalleryModule, NgxGalleryOptions, NgxGalleryImage } from '@kolkov/ngx-gallery';
import { NewCourseDetailsComponent } from './new-course-details/new-course-details.component';
@NgModule({
  declarations: [
    CourseDetailComponent,
    ExamResultUploadComponent,
    AttendanceDetailComponent,
    ImageAnnotateComponent,
    ExamResultListComponent,
    FeesCollectionListComponent,
    FeesCollectionComponent,
    FeesCollectionReportComponent,
    CourseDetailsListComponent,
    CourseWiseSubjectDetailsComponent,
    VideoPlayerComponent,
    NewCourseDetailsComponent
    // NavBarComponent
  ],
  imports: [
    CommonModule,
    CourseModuleRoutingModule,
    FormsModule,
    NgSelectModule,
    ReactiveFormsModule,
    NgbModalModule,
    ImageEditorModule,
    DataTablesModule,
    FlatpickrModule.forRoot(),
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    }),
    AutocompleteLibModule,
    // NgxSpinnerModule,
    PdfViewerModule,
    NgWhiteboardModule,
    CanvasWhiteboardModule,
    NgxSpinnerModule.forRoot(),
    NgxDocViewerModule,
    NgxCaptureModule,
    MasterModule,
    NgxGalleryModule
    // ImageViewerModule
  ]
})
export class CourseModuleModule { }
