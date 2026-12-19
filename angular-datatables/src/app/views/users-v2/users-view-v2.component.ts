import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import DataTable from 'datatables.net';
import 'datatables.net-responsive';
import 'datatables.net-select';

import { mockUsers, User } from '../../mock-data/users.mock';
import { TableRowActionDetail } from '../../components/table-row-action/table-row-action.component';


@Component({
  providers: [CurrencyPipe], // Provide the CurrencyPipe here to make it available for injection in this component.
  selector: 'app-users-view-v2',
  styleUrl: './users-view-v2.component.css',
  templateUrl: './users-view-v2.component.html',
  host: {
    '(table-row-action)': 'onTableRowAction($event)'
  }
})
export class UsersViewV2Component implements AfterViewInit, OnDestroy {
  @ViewChild('myTable', { static: false }) tableElement!: ElementRef;
  private dtInstance: any;

  private currencyPipe = inject(CurrencyPipe);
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
      drawCallback: () => {
        window.setTimeout(() => this.ensureActionCells(), 0);
      },
      columnDefs: [
        { orderable: false, targets: 'no-sort' }
      ],
      data: this.users,
      columns: [
        {
          data: null,
          orderable: false,
          searchable: false,
          render: (_data: unknown, type: string, row: User) => {
            if (type === 'display' || type === 'filter') {
              //return this.getTableRowActionElement(row);
              return this.getTableRowActionHtmlString(row);
            }

            return '';
          }
        },
        { data: 'id' },
        { data: 'firstName' },
        { data: 'lastName' },
        { data: 'position' },
        { data: 'office' },
        { 
          data: 'salary',
          render: (_data: unknown, type: string, row: User) => {
            if (type === 'display' || type === 'filter') {
              return this.currencyPipe.transform(row.salary | 0, 'USD', 'symbol', '1.0-0');
            }

            return row.salary;
          }
        },
        { 
          data: 'active',
          render: (_data: unknown, type: string, row: User) => {
            if (type === 'display' || type === 'filter') {
              if (row.active === true) {
                return `<span class="inline-block mr-2 size-2.5 rounded-full bg-emerald-500"></span><span>Active</span>`;
              }
  
              return `<span class="inline-block mr-2 size-2.5 rounded-full bg-rose-500"></span><span>Inactive</span>`;
            }

            return row.active;
          }
        },
        {
          data: null,
          orderable: false,
          searchable: false,
          render: (_data: unknown, type: string, row: User) => {
            if (type === 'display' || type === 'filter') {
              return `<button
                type="button"
                class="primary-button"
                data-user-id="${row.id}"
                data-delete-user>
                <svg xmlns="http://w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 6h18" />
                  <path d="M8 6V4h8v2" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                </svg>
                <span class="sr-only">Delete User</span>
              </button>`;
            }
            
            return '';
          }
        }
      ]
    });

    this.dtInstance.on('click', 'button[data-delete-user]', this.deleteUserClickHandler);
  }

  private getTableRowActionElement(user: User): HTMLElement {
    const element = document.createElement('app-wc-table-row-action');
    element.setAttribute('row-id', user.id);
    element.setAttribute('row-name', `${user.firstName} ${user.lastName}`);
    element.setAttribute('row-action', 'view');
    element.setAttribute('label', `View (${user.id})`);
    return element;
  }

  private getTableRowActionHtmlString(user: User): string {
    return `<app-wc-table-row-action
      row-id="${user.id}"
      row-name="${user.firstName} ${user.lastName}"
      row-action="view"
      label="View (${user.id})">
    </app-wc-table-row-action>`;
  }

  private ensureActionCells(): void {
    if (!this.dtInstance) {
      return;
    }

    const table = this.tableElement.nativeElement as HTMLTableElement;
    const visibleRows = table.querySelectorAll<HTMLTableRowElement>('tbody tr');
    visibleRows.forEach((rowNode) => {
      const rowId = [...rowNode.cells]
        .map(cell => cell.textContent?.trim())
        .find(text => text?.startsWith('UID'));
      const row: User | undefined = this.users.find(user => user.id === rowId);
      if (!row) {
        return;
      }

      const responsiveControl = rowNode.querySelector<HTMLTableCellElement>('td.dtr-control');
      const actionCell = responsiveControl ?? rowNode.querySelector<HTMLTableCellElement>('td:first-child');
      if (!actionCell || actionCell.querySelector('app-wc-table-row-action')) {
        return;
      }

      //const element = this.getTableRowActionElement(row);
      const element = this.getTableRowActionHtmlString(row);
      actionCell.replaceChildren(element);
    });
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
