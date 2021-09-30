import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-share',
  templateUrl: './share.component.html',
  styleUrls: ['./share.component.scss']
})
export class ShareComponent implements OnInit {
  urlAWS: string | null = null;

  constructor() { }

  ngOnInit(): void {
    const queryString = window.location.search;
    this.urlAWS = "https://fesai-dev-bucket.s3.amazonaws.com/Sinais/"+(queryString.split('?')[1]).split('=')[0];
  }

}
