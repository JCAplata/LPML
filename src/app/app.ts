import { Component } from '@angular/core';
import { Login } from './features/auth/login/login';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Login],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
