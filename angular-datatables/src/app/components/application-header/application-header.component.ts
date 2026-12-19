import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-application-header',
  styleUrl: './application-header.component.css',
  templateUrl: './application-header.component.html',
})
export class ApplicationHeaderComponent {}
