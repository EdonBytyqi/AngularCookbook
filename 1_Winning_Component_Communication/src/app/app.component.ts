import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationsButtonComponent } from './notifications-button/notifications-button.component';
import { NotificationsManagerComponent } from './notifications-manager/notifications-manager.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NotificationsButtonComponent, NotificationsManagerComponent],
  template: `
    <div class="app">
      <header class="app__header">
        <h1>Angular Cookbook - Chapter 1</h1>
        <h2>Component Communication using &#64;Input() & &#64;Output()</h2>
        <div class="app__header__notification">
          <app-notifications-button [count]="notificationsCount"></app-notifications-button>
        </div>
      </header>

      <main class="app__main">
        <app-notifications-manager
          [count]="notificationsCount"
          (countChanged)="updateNotificationsCount($event)">
        </app-notifications-manager>
      </main>
    </div>
  `,
  styles: [`
    .app {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .app__header {
      background: white;
      padding: 30px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      text-align: center;
      position: relative;

      h1 {
        margin: 0 0 10px 0;
        color: #333;
        font-size: 28px;
      }

      h2 {
        margin: 0;
        color: #666;
        font-size: 18px;
        font-weight: 400;
      }

      &__notification {
        position: absolute;
        top: 30px;
        right: 30px;
      }
    }

    .app__main {
      padding: 20px;
    }
  `]
})
export class AppComponent {
  notificationsCount = 10;

  updateNotificationsCount(count: number) {
    this.notificationsCount = count;
  }
}
