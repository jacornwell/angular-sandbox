
import { Injector } from '@angular/core';
import { createCustomElement } from '@angular/elements';

import { TableRowActionComponent } from './table-row-action.component';

export function registerTableRowActionElement(injector: Injector): void {
    // Register a name for the custom element instance. 
    // Use a different selector name than the component selector to avoid conflicts with Angular's component rendering.
    const elementName = 'app-wc-table-row-action';

    if (customElements.get(elementName)) {
        return;
    }

    const element = createCustomElement(
        TableRowActionComponent,
        { injector }
    );

    customElements.define(elementName, element);
}
