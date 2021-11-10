import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  urls = ['sobre', 'contato'];

  constructor() { }

  ngOnInit() {
    if (window.innerWidth <= 800) this.urls.unshift('home');
  }

  hamb() {
    if (window.innerWidth <= 800) {
      const hamburger = document.querySelector('.f-item');
      const navLinks = document.querySelector('.f-link');
      const links = document.querySelectorAll('.f-link li');

      navLinks?.classList.toggle('open');
      links.forEach(link => {
        link.classList.toggle('fade');
      });

      hamburger?.classList.toggle('toggle');
    }
  }

}