import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController  } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SettingsPage implements OnInit {

  selected='settings';

  constructor(private router: Router, private alertCtrl: AlertController) { }

   select(tab: string) {
    this.selected = tab;
    this.router.navigateByUrl(tab);
  }

  ngOnInit() {
  }
  goToProfile() {
    console.log('Profile clicked');
    this.router.navigateByUrl('/profile');
  }

  goToNotifications() {
    console.log('Notifications clicked');
    this.router.navigateByUrl('/notification');
  }

  goToAbout() {
    console.log('About clicked');
    this.router.navigateByUrl('/about');
  }

  go(path: string) {
    this.router.navigateByUrl(path);
  }

   async logout() {
    const alert = await this.alertCtrl.create({
      header: 'Confirm Logout',
      message: 'Do you want to log out?',
      backdropDismiss: false,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Logout cancelled');
          }
        },
        {
          text: 'Yes',
          cssClass: 'danger',
          handler: () => {
            this.performLogout();
          }
        }
      ]
    });

    await alert.present();
  }

  private performLogout() {
    console.log('User confirmed logout');
    
    // I-redirect sa sign-in page
    this.router.navigateByUrl('/sign-in');
  }

  

}
