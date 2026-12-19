import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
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
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  users = mockUsers;

  ngAfterViewInit(): void {
    this.dtInstance = new DataTable(this.tableElement.nativeElement, {
      responsive: true,
      select: true,
      paging: true,
      ordering: true,
      searching: true,
      pageLength: 10,
      columnDefs: [
        { orderable: false, targets: 'no-sort' }
      ]
    });

    this.dtInstance.on('click', 'button[data-delete-user]', this.deleteUserClickHandler);
  }

  private readonly deleteUserClickHandler = (event: Event): void => {
    const target = event.target as Element;
    const button = target.closest('button[data-delete-user]') as HTMLButtonElement | null;
    if (!button) {
      return;
    }

    const rowNode = button.closest('tr');
    if (!rowNode) {
      return;
    }

    const userId = button.dataset['userId'];
    if (!userId) {
      return;
    }

    this.users = this.users.filter(user => user.id !== userId);
    this.changeDetectorRef.detectChanges();
    this.dtInstance.row(rowNode).remove().draw(false);
  };

  ngOnDestroy(): void {
    if (this.dtInstance) {
      this.dtInstance.off('click', 'button[data-delete-user]', this.deleteUserClickHandler);
      this.dtInstance.destroy();
      this.dtInstance = null;
    }
  }
}
