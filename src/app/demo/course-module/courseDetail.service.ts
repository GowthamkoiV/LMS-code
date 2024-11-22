import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseDetailsService {
  private chapterDetailsArraySubject: BehaviorSubject<any[]> = new BehaviorSubject<any[]>(null);

  setChapterDetails(chapterDetails: any[]) {
    this.chapterDetailsArraySubject.next(chapterDetails);
  }

  getChapterDetails() {
    return this.chapterDetailsArraySubject.asObservable();
  }
}