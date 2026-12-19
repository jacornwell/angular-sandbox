import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import DataTable from 'datatables.net';
import 'datatables.net-responsive';
import 'datatables.net-select';

import { mockUsers, User } from '../../mock-data/users.mock';
import { TableRowActionComponent, TableRowActionDetail } from '../../components/table-row-action/table-row-action.component';


@Component({
  imports: [CurrencyPipe, TableRowActionComponent], // Use this if you want to use CurrencyPipe and the component in the template. Otherwise, you can use the custom element directly in the DataTable render function.
  providers: [CurrencyPipe], // Provide the CurrencyPipe here to make it available for injection in this component.
  selector: 'app-users-view',
  styleUrl: './users-view.component.css',
  templateUrl: './users-view.component.html',
  host: {
    '(table-row-action)': 'onTableRowAction($event)'
  }
})
export class UsersViewComponent implements AfterViewInit, OnDestroy {
  @ViewChild('myTable', { static: false }) tableElement!: ElementRef;
  private dtInstance: any;

  //private currencyPipe = inject(CurrencyPipe);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);

  users = mockUsers;

  ngAfterViewInit(): void {
    this.dtInstance = new DataTable(this.tableElement.nativeElement, {
      responsive: true,
      select: true,
      paging: true,
      ordering: true,
      order: [[1, 'asc']],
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

  onTableRowAction(event: Event): void {
    const customEvent = event as CustomEvent<TableRowActionDetail>;
    const action = customEvent.detail;

    console.log('Custom event received:', action);

    switch (action.action) {
      case 'view':
        this.viewUser(action.id);
        break;

      case 'edit':
        this.editUser(action.id);
        break;
    }
  }

  private viewUser(id: string): void {
    console.log('View user:', id);
  }

  private editUser(id: string): void {
    console.log('Edit user:', id);
  }

  ngOnDestroy(): void {
    if (this.dtInstance) {
      this.dtInstance.off('click', 'button[data-delete-user]', this.deleteUserClickHandler);
      this.dtInstance.destroy();
      this.dtInstance = null;
    }
  }
}
