import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from "@angular/forms";
import { AuthService } from '../auth.service' ;
import { JwtService } from './../../../core/services/jwt.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl:'./login.css',
    imports: [FormsModule]
})
export class LoginComponent {

  model = {
    userName: '',
    password: ''
  };

  constructor(
    private auth: AuthService,
    private jwt: JwtService,
    private router: Router
  ) {}

  login() {
    this.auth.login(this.model).subscribe((res: any) => {

      const token = res.data;
      this.auth.saveToken(token);

      const role = this.jwt.getRole();

      if (role === 'Admin') {
        this.router.navigate(['/admin']);
      }
      else if (role === 'ProductOwner') {
        this.router.navigate(['/products']);
      }
      else if (role === 'User'){
        this.router.navigate(['/products']);
      }else{
        this.router.navigate(['/login']);
        return
      }

    });
  }
}