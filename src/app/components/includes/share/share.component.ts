import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-share',
  templateUrl: './share.component.html',
  styleUrls: ['./share.component.scss']
})
export class ShareComponent implements OnInit {
  urlSharing: string | null = null;
  defaultBucket = "https://fesai-dev-bucket.s3.amazonaws.com/Sinais/";

  constructor() { }

  ngOnInit(): void {
    const queryString = window.location.search;
    this.urlSharing = this.defaultBucket + (queryString.split('?')[1]).split('=')[0];
  }

}
