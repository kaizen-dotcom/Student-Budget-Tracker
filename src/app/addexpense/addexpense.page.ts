import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addexpense',
  templateUrl: './addexpense.page.html',
  styleUrls: ['./addexpense.page.scss'],
  standalone: true,
  imports: [IonicModule,CommonModule, FormsModule]
})
export class AddexpensePage implements OnInit {

  title: string = '';
  amount: string = '';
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

  constructor(private router: Router) { }
  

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
    if (!this.title || !this.amount) {
      alert('Please fill in all fields');
      return;
    }

    const expense = {
      title: this.title,
      amount: parseFloat(this.amount),
      category: this.category,
      date: this.date,
    };

    console.log('Expense:', expense);

    // reset
    this.title = '';
    this.amount = '';
    this.category = 'Shopping';
    this.date = new Date().toISOString().split('T')[0];
  }

}
