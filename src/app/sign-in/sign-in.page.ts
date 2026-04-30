import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
  IonIcon
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
  standalone: true,
  imports: [
    CommonModule,      
    FormsModule,     
    IonHeader, 
    IonToolbar, 
    IonTitle, 
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonText,
    IonIcon
  ]
})
export class SignInPage implements OnInit {

  email: string = '';
  password: string = '';
  showEmptyError: boolean = false;
  showInvalidEmailError: boolean = false;

  constructor(private router: Router) { }

  ngOnInit() {
  }

  // Login method with validation
  Login() {
    this.showEmptyError = false;
    this.showInvalidEmailError = false;
    
    // Check if both fields are filled then mag show ug error kung wala
    if (!this.email || !this.password) {
      this.showEmptyError = true;
      return; // Stop login process
    }
    
    // If validation passes, navigate to home
    console.log('Login successful', { email: this.email, password: this.password });
    this.router.navigate(['/home']);
  }

  // Navigate to sign up page
  goToSignup() {
    this.router.navigate(['/sign-up']);
  }

  // Navigate to forgot password page
  ForgotPassword() {
    this.router.navigate(['/forgotpassword']);
  }
}