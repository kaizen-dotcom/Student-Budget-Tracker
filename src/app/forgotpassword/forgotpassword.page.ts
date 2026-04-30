import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import{Router} from '@angular/router';
import { IonContent, IonInput, IonButton, IonIcon  } from '@ionic/angular/standalone';

@Component({
  selector: 'app-forgotpassword',
  templateUrl: './forgotpassword.page.html',
  styleUrls: ['./forgotpassword.page.scss'],
  standalone: true,
  imports: [IonContent, IonInput, IonButton, IonIcon , CommonModule, FormsModule]
})
export class ForgotpasswordPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  /*
  Send nav if click go to validation page
  goToSignIn nav if click go to sign in page
   */
  Send(){
    this.router.navigate(['/validation']);
  }
  goToSignIn() {
    this.router.navigate(['/sign-in']);
  }
}
