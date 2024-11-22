import { Component } from '@angular/core';
import { Subject } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-creation-list',
  templateUrl: './user-creation-list.component.html',
  styleUrls: ['./user-creation-list.component.scss']
})
export class UserCreationListComponent {

  /**
   * system codes
   *
   * author = Pooja
   *
   * 04-12-2023
   */

  userlistArray: any = []
  page: number = 1
  dtOptions: any = {};
  dtTrigger: Subject<any> = new Subject();
  dataTableColomnDef: any;

  constructor(private activatedRouter: ActivatedRoute, private router: Router) {

  }

  ngOnInt() {
    this.getAcademicList()
  }

  /**
   * function to get user list 
   */

  getAcademicList() {

  }

  /**
   * updating user details
   * @param id 
   */


  update(id) {

  }



}
