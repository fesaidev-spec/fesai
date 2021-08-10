import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { APIService } from './API.service';
import { Sinal } from '../types/sinal';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})

export class AppComponent implements OnInit {
  title = 'amplify-angular-app';
  sinais: Array<Sinal> = [];

  constructor(private api: APIService) {
    this.sinais = [];
  }

  async ngOnInit() {
  }

  public onCreate() {
    this.api.ListSinals().then(event => {
      console.log(event.items);
      this.sinais = event.items?.values;
    })
    .catch(e => {
      console.log('error creating restaurant...', e);
    });
  }
}
