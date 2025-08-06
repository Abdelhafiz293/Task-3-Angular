import { Component, OnInit } from '@angular/core';
import { Inject } from '@angular/core';
import { Service } from '../../services/service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {
  constructor(@Inject(Service) private Service: Service) {
    console.log('About component initialized');
  }

  ngOnInit(): void {
    // Initialization logic here
  }
}
