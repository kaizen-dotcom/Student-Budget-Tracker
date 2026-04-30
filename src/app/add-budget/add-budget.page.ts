import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';


@Component({
  selector: 'app-add-budget',
  templateUrl: './add-budget.page.html',
  styleUrls: ['./add-budget.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AddBudgetPage implements OnInit {
  budgetName: string = '';
  budgetAmount: number | null = null;
  selected = 'add-budget';

  constructor(private router: Router) { }

   select(tab: string) {
    this.selected = tab;
    this.router.navigateByUrl(tab);
  }


  ngOnInit() {
  }
  go(path: string) {
    this.router.navigateByUrl(path);
  }

}
