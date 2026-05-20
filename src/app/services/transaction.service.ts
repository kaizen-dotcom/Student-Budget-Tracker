import { Injectable } from '@angular/core';

export type TransactionType = 'budget' | 'expense';

export interface Transaction {
  id: number;
  type: TransactionType;
  category?: string;
  amount: number;
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private readonly storageKey = 'budget-tracker-transactions';
  transactions: Transaction[] = [];

  constructor() {
    this.loadData();
  }

  // Load saved transactions from localStorage
  loadData(): void {
    const saved = localStorage.getItem(this.storageKey);

    if (!saved) {
      this.transactions = [];
      return;
    }

    try {
      const parsed: Transaction[] = JSON.parse(saved);
      if (Array.isArray(parsed)) {

        // Normalize values to keep type safety
        this.transactions = parsed.map(item => ({
          id: Number(item.id) || Date.now(),
          type: item.type === 'expense' ? 'expense' : 'budget',
          category: item.category ? String(item.category) : undefined,
          amount: Number(item.amount) || 0,
          date: item.date ? String(item.date) : new Date().toISOString().split('T')[0],
        }));
        
      } else {
        this.transactions = [];
      }
    } catch (error) {
      console.error('Failed to parse transactions from localStorage', error);
      this.transactions = [];
    }
  }

  // Save the current transaction array to localStorage
  saveData(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.transactions));
  }

  private getNextId(): number {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  // Add a new expense transaction
  addExpense(title: string, category: string, amount: number, date: string): void {
    const expense: Transaction = {
      id: this.getNextId(),
      type: 'expense',
      category: category || 'Other',
      amount: Number(amount),
      date: date || new Date().toISOString().split('T')[0],
    };

    this.transactions.unshift(expense);
    this.saveData();
  }

  // Add a new budget transaction
  addBudget(amount: number, date?: string): void {
    const budget: Transaction = {
      id: this.getNextId(),
      type: 'budget',
      amount: Number(amount),
      date: date || new Date().toISOString().split('T')[0],
    };

    this.transactions.unshift(budget);
    this.saveData();
  }

  // Get total budget amount from all budget transactions
  getTotalBudget(): number {
    return this.transactions
      .filter(transaction => transaction.type === 'budget')
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  // Get total expense amount from all expense transactions
  getTotalExpenses(): number {
    return this.transactions
      .filter(transaction => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0);
  }

  // Remaining balance is computed from budgets minus expenses
  getRemainingBalance(): number {
    return this.getTotalBudget() - this.getTotalExpenses();
  }

  // Return all transactions sorted newest first
  getTransactionHistory(): Transaction[] {
    return this.transactions
      .slice()
      .sort((a, b) => {
        const aTime = new Date(a.date).getTime();
        const bTime = new Date(b.date).getTime();
        return bTime - aTime || b.id - a.id;
      });
  }

  // Clear all saved transactions
  clearHistory(): void {
    this.transactions = [];
    this.saveData();
  }

  // Return a small list of recent transactions for dashboard use
  getRecentTransactions(limit = 5): Transaction[] {
    return this.getTransactionHistory().slice(0, limit);
  }
}
