import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Service } from '../../services/service';
import { Inject } from '@angular/core';
@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(@Inject(Service) private Service: Service) {
    console.log('Home component initialized');
  }

  ngOnInit(): void {
    // Initialization logic here
  }
}
