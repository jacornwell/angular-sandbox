import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApplicationHeaderComponent } from './components/application-header/application-header.component';

@Component({
  imports: [RouterOutlet, ApplicationHeaderComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-datatables');
}
