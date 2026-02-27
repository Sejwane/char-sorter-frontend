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
      <p>Please be patient when testing this,it runs on a render free tier so render normally
      goes into sleep mode due to inactivity so when testing it may take some time to
      load as it prepares the backend,you may keep pressing sort it will not take more than a
      minute </p>
      <input [(ngModel)]="inputData" placeholder="Enter a word" style="padding: 8px; width: 250px;">
      <button (click)="sortString()" style="padding: 8px; margin-left: 10px;">Sort!</button>

      <div *ngIf="sortedResult" style="margin-top: 20px;">
        <h3>Result:</h3>
        <p style="background: #f4f4f4; padding: 10px; border-radius: 5px;">{{ sortedResult }}</p>
      </div>

      <hr style="margin: 40px 0;">

      <h2>Bonus: API Tester</h2>
      <input [(ngModel)]="testEmail" placeholder="Your Email" style="padding: 8px;">
      <input [(ngModel)]="testUrl" placeholder="Your API URL" style="padding: 8px; width: 300px; margin-left: 10px;">
      <button (click)="runBonusTest()" style="padding: 8px; margin-left: 10px;">Test Endpoint</button>

      <div *ngIf="testResult" style="margin-top: 20px;">
        <h3>Validation Response:</h3>
        <pre style="background: #eee; padding: 10px; border-radius: 5px;">{{ testResult }}</pre>
      </div>
    </div>
  `
})
export class AppComponent { // Renamed to AppComponent to fix build error
  private http = inject(HttpClient);

  // Sorter logic
  inputData = '';
  sortedResult = '';

  // Bonus logic
  testEmail = '';
  testUrl = '';
  testResult = '';

  sortString() {
    this.http.post<{word: string[]}>('https://char-sorter.onrender.com/api/sort', { data: this.inputData })
      .subscribe(res => {
        this.sortedResult = res.word.join(', ');
      });
  }

  runBonusTest() {
   // Implementing the test form requirement to validate the API endpoint [cite: 27, 28]
    const baseUrl = 'https://yhxzjyykdsfkdrmdxgho.supabase.co/functions/v1/application-task';
    const params = `?url=${this.testUrl}&email=${this.testEmail}`;

    this.http.get(baseUrl + params, { responseType: 'text' })
      .subscribe({
        next: (res) => this.testResult = res,
        error: (err) => this.testResult = 'Error: ' + err.message
      });
  }
}
