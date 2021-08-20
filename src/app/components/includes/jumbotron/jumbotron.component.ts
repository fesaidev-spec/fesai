import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-jumbotron',
  templateUrl: './jumbotron.component.html',
  styleUrls: ['./jumbotron.component.scss']
})
export class JumbotronComponent implements OnInit {

  ngOnInit(): void {
    const element = document.getElementById('home');
    if (element) setTimeout(() => { element.scrollIntoView(); }, 0.1);
  }

}
