import { Component } from '@angular/core';
import { IonicModule} from '@ionic/angular';
import { CommonModule } from '@angular/common';   
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { TransactionService, Transaction } from '../services/transaction.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule],
})
export class HomePage {

  selected = 'home';

  categories = [
    { name: 'Food', icon: 'cafe', color:'orange'},
    { name: 'Transport', icon: 'car',color: 'blue' },
    { name: 'Home', icon: 'home', color: 'green' },
    { name: 'Shopping', icon: 'bag-handle', color: 'pink' },
    { name: 'Tech', icon: 'phone-portrait', color: 'purple' },
    { name: 'Health', icon: 'heart', color: 'red' },
    { name: 'Other', icon: 'ellipsis-horizontal', color: 'gray' },
  ];

  constructor(
    private router: Router,
    public transactionService: TransactionService
  ) {}

  get totalBudget(): number {
    return this.transactionService.getTotalBudget();
  }

  get totalExpenses(): number {
    return this.transactionService.getTotalExpenses();
  }

  get remainingBalance(): number {
    return this.transactionService.getRemainingBalance();
  }

  get recentTransactions(): Transaction[] {
    return this.transactionService.getRecentTransactions();
  }

  get categoryTotals() {
    return this.categories.map(category => ({
      name: category.name,
      icon: category.icon,
      amount: this.transactionService.transactions
        .filter(transaction => transaction.type === 'expense')
        .filter(transaction => (transaction.category || 'Other') === category.name)
        .reduce((sum, transaction) => sum + transaction.amount, 0),
    }));
  }

  getTransactionIcon(item: Transaction): string {
    if (item.type === 'budget') {
      return 'wallet-outline';
    }

    const categoryMatch = this.categories.find(cat => cat.name === item.category);
    return categoryMatch ? categoryMatch.icon : 'receipt-outline';
  }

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
