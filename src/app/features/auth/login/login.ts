import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})

export class Login {

  usuario: string = '';
  password: string = '';

  login() {
    if (this.usuario === 'admin' && this.password === '1234') {
      alert('Bienvenido Administrador');
    } else if (this.usuario === 'mesero' && this.password === '1234') {
      alert('Bienvenido Mesero');
    } else {
      alert('Usuario o contraseña incorrectos');
    }
  }

}
