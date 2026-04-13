import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from "@angular/forms";
import { AuthService } from '../auth.service' ;


@Component({
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrl:'./register.css'
})
export class RegisterComponent {

  model = {
    userName: '',
    password: '',
    roleId: 3
  };

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.auth.register(this.model).subscribe(() => {
      this.router.navigate(['/auth/login']);
    });
  }
}