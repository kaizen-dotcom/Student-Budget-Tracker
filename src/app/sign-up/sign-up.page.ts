import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { 
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
  IonIcon,
  IonButtons,
  IonBackButton 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonIcon,
    IonButtons,
    IonBackButton
  ]
})
export class SignUpPage implements OnInit {

  constructor(private router: Router) {}

  ngOnInit() {}

 
  loginData = {
    name: '',
    email: '',
    password: ''
  };
  showPassword = false;

  login() {
    this.router.navigate(['/sign-in']);
  }

  signIn() {
    if (!this.loginData.name || !this.loginData.email || !this.loginData.password) {
      alert('Lahat ng fields ay required!');
      return;
    }

    console.log('User Data:', this.loginData);

    this.router.navigate(['/home']);
  }
}