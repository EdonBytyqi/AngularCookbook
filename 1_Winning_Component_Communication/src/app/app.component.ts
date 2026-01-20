import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Angular Cookbook</h1>
    <p>Component Communication Examples</p>
  `,
  styles: []
})
export class AppComponent {
  title = 'cc-inputs-outputs';
}
