import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  imports: [FormsModule, CommonModule],
  templateUrl: './header.component.html',
  standalone: true,
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  // searchText: string = '';

  constructor(public router: Router) {}

  // onSearch(event: Event) {
  //   event.preventDefault();
  //   if (this.searchText.trim()) {
  //     this.router.navigate(['/products'], {queryParams: {name: this.searchText}}).then(() => {
  //       this.searchText = '';
  //     });
  //    } else {
  //     this.router.navigate(['/products']).then(() => {
  //       this.searchText = '';
  //     });
  //   }
  // }
}
