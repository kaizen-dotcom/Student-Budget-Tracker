import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { TransactionService } from '../services/transaction.service';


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

  constructor(
    private router: Router,
    public transactionService: TransactionService,
    private toastController: ToastController
  ) { }

   select(tab: string) {
    this.selected = tab;
    this.router.navigateByUrl(tab);
  }


  ngOnInit() {
  }

  go(path: string) {
    this.router.navigateByUrl(path);
  }

  async saveBudget() {
    if (this.budgetAmount === null || this.budgetAmount <= 0) {
      alert('Please enter a valid budget amount.');
      return;
    }

    const amountToSave = this.budgetAmount;
    this.transactionService.addBudget(amountToSave);

    console.log('Budget added:', amountToSave);

    // Reset the budget amount field after saving
    this.budgetAmount = null;
    this.budgetName = '';

    await this.presentToast('Budget saved successfully.');
    this.router.navigateByUrl('/home');
  }

  private async presentToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 1600,
      position: 'bottom',
      color: 'success',
    });
    await toast.present();
  }

}
