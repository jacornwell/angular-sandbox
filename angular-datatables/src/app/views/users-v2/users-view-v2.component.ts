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

  private readonly useHtmlStringForActionCell = false;

  actionRowId: string | ((row: unknown) => unknown) = 'id';
  actionRowName: (row: unknown) => string = (row) => {
    const record = row as Record<string, unknown>;
    const firstName = record['firstName'];
    const lastName = record['lastName'];
    const name = record['name'];

    return [firstName, lastName]
      .filter(value => value !== undefined && value !== null && String(value).length > 0)
      .map(String)
      .join(' ')
      || (name === undefined || name === null ? '' : String(name));
  };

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
              if(this.useHtmlStringForActionCell) {
                return this.getTableRowActionHtmlString(row);
              }

              return this.getTableRowActionElement(row);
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
          data: 'active',
          orderable: false,
          searchable: false,
          render: (_data: unknown, type: string, row: User) => {
            if (type === 'display' || type === 'filter') {
              const checked = row.active ? ' checked' : '';
              return `<input
                type="checkbox"
                class="w-6 h-6 rounded"
                data-active-toggle
                data-user-id="${row.id}"
                aria-label="Toggle active for ${row.firstName} ${row.lastName}"${checked}>`;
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
    this.dtInstance.on('click', 'input[data-active-toggle]', this.activeToggleClickHandler, true);
    this.dtInstance.on('change', 'input[data-active-toggle]', this.activeToggleChangeHandler);
  }

  private getActionRowContext(row: unknown): { id: string; name: string } | null {
    const id = typeof this.actionRowId === 'function'
      ? this.actionRowId(row)
      : this.getRowValue(row, this.actionRowId);

    if (id === undefined || id === null || String(id).length === 0) {
      return null;
    }

    return {
      id: String(id),
      name: this.actionRowName(row)
    };
  }

  private getRowValue(row: unknown, path: string): unknown {
    return path.split('.').reduce<unknown>((value, key) => {
      if (typeof value !== 'object' || value === null) {
        return undefined;
      }

      return (value as Record<string, unknown>)[key];
    }, row);
  }

  private getTableRowActionElement(row: unknown): HTMLElement | null {
    const context = this.getActionRowContext(row);
    if (!context) {
      return null;
    }

    const element = document.createElement('app-wc-table-row-action');
    element.setAttribute('row-id', context.id);
    element.setAttribute('row-name', context.name);
    element.setAttribute('row-action', 'view');
    element.setAttribute('label', `View`);
    return element;
  }

  private getTableRowActionHtmlString(row: unknown): string | null {
    const context = this.getActionRowContext(row);
    if (!context) {
      return null;
    }

    return `<app-wc-table-row-action
      row-id="${context.id}"
      row-name="${context.name}"
      row-action="view"
      label="View (${context.id})">
    </app-wc-table-row-action>`;
  }

  private htmlStringToDocumentFragment(html: string): DocumentFragment {
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content;
  }

  private ensureActionCells(): void {
    if (!this.dtInstance) {
      return;
    }

    const table = this.tableElement.nativeElement as HTMLTableElement;
    const visibleRows = table.querySelectorAll<HTMLTableRowElement>('tbody tr:not(.child)');
    visibleRows.forEach((rowNode) => {
      if (rowNode.classList.contains('child') || rowNode.closest('tr.child')) {
        return;
      }

      const dataTableRow = this.dtInstance.row(rowNode);
      if (dataTableRow.node() !== rowNode) {
        return;
      }

      const row = dataTableRow.data() as unknown;
      if (row === undefined || row === null) {
        return;
      }

      const responsiveControl = rowNode.querySelector<HTMLTableCellElement>('td.dtr-control');
      const actionCell = responsiveControl ?? rowNode.querySelector<HTMLTableCellElement>('td:first-child');
      if (!actionCell || actionCell.querySelector('app-wc-table-row-action')) {
        return;
      }

      if (this.useHtmlStringForActionCell) {
        const html = this.getTableRowActionHtmlString(row);
        if (html !== null) {
          actionCell.replaceChildren(this.htmlStringToDocumentFragment(html));
        }
      } else {
        const elem = this.getTableRowActionElement(row);
        if (elem !== null) {
          actionCell.replaceChildren(elem);
        }
      }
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

  private readonly activeToggleChangeHandler = (event: Event): void => {
    const target = event.target as HTMLInputElement;
    const checkbox = target.closest('input[data-active-toggle]') as HTMLInputElement | null;
    if (!checkbox) {
      return;
    }

    const rowNode = checkbox.closest('tr');
    if (!rowNode) {
      return;
    }

    const parentRowNode = this.getResponsiveParentRow(rowNode);
    if (!parentRowNode) {
      return;
    }

    const dataTableRow = this.dtInstance.row(parentRowNode);
    if (dataTableRow.node() !== parentRowNode) {
      return;
    }

    const row = dataTableRow.data() as User | undefined;
    if (!row) {
      return;
    }

    row.active = checkbox.checked;
    dataTableRow.invalidate();
    this.dtInstance.draw(false);
  };

  private getResponsiveParentRow(rowNode: HTMLTableRowElement): HTMLTableRowElement | null {
    if (!rowNode.classList.contains('child') && !rowNode.closest('tr.child')) {
      return rowNode;
    }

    let sibling = rowNode.previousElementSibling;
    while (sibling instanceof HTMLTableRowElement && sibling.classList.contains('child')) {
      sibling = sibling.previousElementSibling;
    }

    return sibling instanceof HTMLTableRowElement &&
      !sibling.classList.contains('child')
      ? sibling
      : null;
  }

  private readonly activeToggleClickHandler = (event: Event): void => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.matches('input[data-active-toggle]')) {
      event.stopPropagation();
    }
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
      this.dtInstance.off('click', 'input[data-active-toggle]', this.activeToggleClickHandler, true);
      this.dtInstance.off('change', 'input[data-active-toggle]', this.activeToggleChangeHandler);
      this.dtInstance.destroy();
      this.dtInstance = null;
    }
  }
}
