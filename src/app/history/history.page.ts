import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { TransactionService, Transaction } from '../services/transaction.service';

@Component({
  selector: 'app-history',
  templateUrl: './history.page.html',
  styleUrls: ['./history.page.scss'],
  standalone: true,
  imports: [IonicModule,CommonModule,FormsModule]
})
export class HistoryPage implements OnInit {

  selectedFilter: string = 'all'; // default active
  isHistoryCleared: boolean = false; // Flag to track if history display is cleared

  categories = [
    { name: 'Food', icon: 'cafe', color: 'orange' },
    { name: 'Transport', icon: 'car', color: 'blue' },
    { name: 'Home', icon: 'home', color: 'green' },
    { name: 'Shopping', icon: 'bag-handle', color: 'pink' },
    { name: 'Tech', icon: 'phone-portrait', color: 'purple' },
    { name: 'Health', icon: 'heart', color: 'red' },
    { name: 'Other', icon: 'ellipsis-horizontal', color: 'gray' },
  ];

  constructor(
    private router: Router,
    public transactionService: TransactionService
  ) { }

  ngOnInit() {
  }

  goBack() {
    this.router.navigate(['/home']);
  }

  setFilter(filter: string) {
    this.selectedFilter = filter;
  }

  get transactions() {
    // If history is cleared, return empty array for UI display only
    if (this.isHistoryCleared) {
      return [];
    }

    // Get transaction history from service and apply current filter
    const history = this.transactionService.getTransactionHistory();

    if (this.selectedFilter === 'expenses') {
      return history.filter(item => item.type === 'expense');
    }

    if (this.selectedFilter === 'budget') {
      return history.filter(item => item.type === 'budget');
    }

    return history;
  }

  getTransactionIcon(item: Transaction): string {
    // Return wallet icon for budget transactions, category icon for expenses
    if (item.type === 'budget') {
      return 'wallet-outline';
    }

    const match = this.categories.find(cat => cat.name === item.category);
    return match ? match.icon : 'receipt-outline';
  }

  getTransactionColor(item: Transaction): string {
    // Return primary color for budget transactions, category color for expenses
    if (item.type === 'budget') {
      return 'primary'; // or any default color for budget
    }

    const match = this.categories.find(cat => cat.name === item.category);
    return match ? match.color : 'gray';
  }

  clearHistory() {
    // Only clear the displayed history in UI, NOT the stored transactions
    this.isHistoryCleared = true;
  }

  ToExpense(){
    this.router.navigateByUrl('addexpense');
  }
}
