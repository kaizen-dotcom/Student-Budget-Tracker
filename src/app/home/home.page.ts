import { Component } from '@angular/core';
import { IonicModule} from '@ionic/angular';
import { CommonModule } from '@angular/common';   
import{Router} from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule],
})
export class HomePage {

  selected = 'home';

  constructor(private router: Router) {}

  select(tab: string) {
    this.selected = tab;
    this.router.navigateByUrl(tab);
  }

  viewall() {
    this.router.navigate(['/history']);
    console.log('View All clicked');
  }

  go(path: string) {
    this.router.navigateByUrl(path);
  }
}
