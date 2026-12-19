import { Component, inject, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import DataTable from 'datatables.net';
import 'datatables.net-responsive';
import 'datatables.net-select';

import { mockUsers } from '../../mock-data/users.mock';


@Component({
  imports: [CurrencyPipe],
  selector: 'app-users-view',
  styleUrl: './users-view.component.css',
  templateUrl: './users-view.component.html',
})
export class UsersViewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('myTable', { static: false }) tableElement!: ElementRef;
  private dtInstance: any;

  users = mockUsers;

  ngAfterViewInit(): void {
    this.dtInstance = new DataTable(this.tableElement.nativeElement, {
      responsive: true,
      select: true,
      paging: true,
      ordering: true,
      searching: true,
      pageLength: 10
    });
  }

  ngOnDestroy(): void {
    if (this.dtInstance) {
      this.dtInstance.destroy();
      this.dtInstance = null;
    }
  }
}
