import { Component, OnInit } from '@angular/core';
import { APIService } from './API.service';
import { Sinal } from '../types/sinal';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent implements OnInit {
  sinais: Array<Sinal> | any = [];

  constructor(private api: APIService) {}

  async ngOnInit() {
    this.onCreate()
  }

  public onCreate() {

    this.api.ListSinals().then(event => {
      console.log(event.items);
      this.sinais = event.items
    })
    .catch(e => {
      console.log('error listing sinais...', e);
    });
  }
}
