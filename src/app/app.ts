import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div style="padding: 2rem; font-family: sans-serif;">
      <h1>Character Sorter</h1>
      <input [(ngModel)]="inputData" placeholder="Enter a word (e.g., developer)" style="padding: 8px; width: 250px;">
      <button (click)="sortString()" style="padding: 8px; margin-left: 10px;">Sort!</button>

      <div *ngIf="sortedResult" style="margin-top: 20px;">
        <h3>Result:</h3>
        <p style="background: #f4f4f4; padding: 10px; border-radius: 5px;">{{ sortedResult }}</p>
      </div>
    </div>
  `
})
export class AppComponent {
  private http = inject(HttpClient);
  inputData = '';
  sortedResult = '';

  sortString() {
    // Replace this URL with your actual live Render URL
    this.http.post<{word: string[]}>('https://char-sorter.onrender.com/api/sort', { data: this.inputData })
      .subscribe(res => {
        this.sortedResult = res.word.join(', ');
      });
  }
}
