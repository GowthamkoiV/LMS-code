import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CourseDetailComponent } from './course-detail/course-detail.component';
import { ExamResultUploadComponent } from './exam-result-upload/exam-result-upload.component';
import { AttendanceDetailComponent } from './attendance-detail/attendance-detail.component';
import { ImageAnnotateComponent } from './image-annotate/image-annotate.component';
import { ExamResultListComponent } from './exam-result-list/exam-result-list.component';
import { FeesCollectionListComponent } from './fees-collection-list/fees-collection-list.component';
import { FeesCollectionComponent } from './fees-collection/fees-collection.component';
import { FeesCollectionReportComponent } from './fees-collection-report/fees-collection-report.component';
import { CourseDetailsListComponent } from './course-details-list/course-details-list.component';
import { CourseWiseSubjectDetailsComponent } from './course-wise-subject-details/course-wise-subject-details.component';
import { NewCourseDetailsComponent } from './new-course-details/new-course-details.component';

const routes: Routes = [
  {

    path: 'course-detail',
    component: CourseDetailComponent,
    data: {
      route: '/course/course-detail'
    }
  },
  {
    path: 'exam-result',
    component: ExamResultUploadComponent,
    data: {
      route: '/course/exam-result'
    }
  },
  {
    path: 'attendance-detail',
    component: AttendanceDetailComponent,
    data: {
      route: '/course/attendance-detail'

    }
  },
  {
    path: 'image-annotate',
    component: ImageAnnotateComponent,
    data: {
      route: '/course/image-annotate'
    }
  },
  {
    path: 'exam-result-list',
    component: ExamResultListComponent,
    data: {
      route: '/course/exam-result-list'
    }
  },
  {
    path: 'fees-collection-list',
    component: FeesCollectionListComponent,
    data: {
      route: '/course/fees-collection-list'
    }
  },
  {
    path: 'fees-collection',
    component: FeesCollectionComponent,
    data: {
      route: '/course/fees-collection'
    }
  },
  {
    path: 'course-list',
    component: CourseDetailsListComponent,
    data: {
      route: '/course/course-list'
    }
  },
  {
    path: 'course-wise-subject-list',
    component: CourseWiseSubjectDetailsComponent,
    data: {
      route: '/course/course-wise-subject-list'
    }
  },
  {
    path: 'new-course-detail',
    component: NewCourseDetailsComponent,
    data: {
      route: '/course/new-course-detail'
    }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CourseModuleRoutingModule { }
