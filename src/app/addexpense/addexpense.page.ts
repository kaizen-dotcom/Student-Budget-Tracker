import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { TransactionService } from '../services/transaction.service';

@Component({
  selector: 'app-addexpense',
  templateUrl: './addexpense.page.html',
  styleUrls: ['./addexpense.page.scss'],
  standalone: true,
  imports: [IonicModule,CommonModule, FormsModule]
})
export class AddexpensePage implements OnInit {

  title: string = '';
  amount: number | null = null;
  category: string = 'Shopping';
  date: string = new Date().toISOString().split('T')[0];
  selected = 'add-expense';

  categories = [
  { name: 'Shopping', icon: 'bag-handle', color: 'pink' },
  { name: 'Food', icon: 'cafe', color: 'orange' },
  { name: 'Transport', icon: 'car', color: 'blue' },
  { name: 'Home', icon: 'home', color: 'green' },
  { name: 'Tech', icon: 'phone-portrait', color: 'purple' },
  { name: 'Health', icon: 'heart', color: 'red' },
  { name: 'Other', icon: 'ellipsis-horizontal', color: 'gray' },
  ];

  constructor(
    private router: Router,
    private transactionService: TransactionService,
    private toastController: ToastController
  ) { }
  

  ngOnInit() {}

   select(tab: string) {
    this.selected = tab;
    this.router.navigateByUrl(tab);
  }

  go(path: string) {
    this.router.navigateByUrl(path);
  }

  setCategory(cat: string) {
    this.category = cat;
  }

  handleSubmit() {
    if (this.amount === null || this.amount <= 0) {
      alert('Please enter a valid amount.');
      return;
    }

    const addedExpense = {
      title: this.title.trim(),
      category: this.category,
      amount: this.amount,
      date: this.date,
    };

    // Add expense to the shared transaction array
    this.transactionService.addExpense(
      addedExpense.title,
      addedExpense.category,
      addedExpense.amount,
      addedExpense.date
    );

    console.log('Expense added:', addedExpense);

    // Reset the form fields for the next expense
    this.title = '';
    this.amount = null;
    this.category = 'Shopping';
    this.date = new Date().toISOString().split('T')[0];

    this.presentToast('Expense saved successfully.');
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
