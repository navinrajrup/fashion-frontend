import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash-component',
  standalone: false,
  templateUrl: './splashComponent.html',
  styleUrl: './splashComponent.scss'
})
export class SplashComponent implements OnInit {

  private router = inject(Router);

  ngOnInit(): void {

    setTimeout(() => {
      this.router.navigateByUrl('/home', {
        replaceUrl: true
      });
    }, 3000);

  }

}
