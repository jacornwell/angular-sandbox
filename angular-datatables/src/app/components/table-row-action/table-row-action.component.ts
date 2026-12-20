import {
  Component,
  ElementRef,
  input,
  inject
} from '@angular/core';

export interface TableRowActionDetail {
  id: string;
  name: string;
  action: 'view' | 'edit';
}

@Component({
  selector: 'app-table-row-action',
  standalone: true,
  template: `
    <button
      type="button"
      class="primary-button"
      (click)="onClick($event)">
      {{ label() }}
    </button>
  `
})
export class TableRowActionComponent {

  rowId = input.required<string>();
  rowName = input.required<string>();
  rowAction = input.required<'view' | 'edit'>();
  label = input('View');

  private elementRef = inject(ElementRef<HTMLElement>);

  onClick(event: Event): void {
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();

    const detail: TableRowActionDetail = {
      id: this.rowId(),
      name: this.rowName(),
      action: this.rowAction()
    };

    this.elementRef.nativeElement.dispatchEvent(
      new CustomEvent<TableRowActionDetail>('table-row-action', {
        detail,
        bubbles: true,
        composed: true
      })
    );
  }
}
