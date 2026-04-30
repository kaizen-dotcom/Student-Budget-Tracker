import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonHeader, 
  IonToolbar, 
  IonTitle, 
  IonContent, 
  IonButtons, 
  IonButton, 
  IonIcon, 
  IonItem, 
  IonLabel, 
  IonInput 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonInput
  ]
})
export class ProfilePage implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  // User data
  displayName: string = 'User';
  username: string = 'user123';
  email: string = 'user@example.com';
  transactions: number = 127;
  daysActive: number = 45;
  profileImage: string = 'assets/default-avatar.png';
  
  // Edit mode
  isEditMode: boolean = false;
  editName: string = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadUserData();
  }
  goBack() {
    this.router.navigate(['/settings']);
  }

  loadUserData() {
    // Load saved data from localStorage
    const savedName = localStorage.getItem('userName');
    const savedImage = localStorage.getItem('profileImage');
    
    if (savedName) {
      this.displayName = savedName;
      this.username = savedName.toLowerCase().replace(/\s/g, '');
    }
    
    if (savedImage) {
      this.profileImage = savedImage;
    }
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (this.isEditMode) {
      this.editName = this.displayName;
    }
  }

  saveProfile() {
    if (this.editName.trim()) {
      this.displayName = this.editName.trim();
      this.username = this.displayName.toLowerCase().replace(/\s/g, '');
      
      localStorage.setItem('userName', this.displayName);
      
      
      this.isEditMode = false;
      
      console.log('Profile saved successfully');
    }
  }

  triggerImageUpload() {
    this.fileInput.nativeElement.click();
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        console.error('File size too large. Max 5MB');
        return;
      }
      
      // Check file type
      if (!file.type.startsWith('image/')) {
        console.error('Please select an image file');
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profileImage = e.target.result;
        // Save to localStorage
        localStorage.setItem('profileImage', this.profileImage);
        
      };
      reader.readAsDataURL(file);
    }
  }

  // Method to update transactions 
  updateTransactions(count: number) {
    this.transactions = count;
  }

  // Method to update days active 
  updateDaysActive(days: number) {
    this.daysActive = days;
  }
}