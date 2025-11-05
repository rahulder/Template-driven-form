import { Component, inject, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { LoginService } from './services/login.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'tdf';
  loginService: LoginService = inject(LoginService);

  @ViewChild('registrationForm') form: NgForm | undefined;

  onFormSubmitted() {
    const data = {
      fname: this.form?.value.firstname,
      lname: this.form?.value.lastname,
      email: this.form?.value.email,
      phone: this.form?.value.phone,
    };
    this.loginService.createMethod(data);
  }
}
