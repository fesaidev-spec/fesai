import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-share',
  templateUrl: './share.component.html',
  styleUrls: ['./share.component.scss']
})
export class ShareComponent implements OnInit {
  urlSharing: string | null = null;
  nome: string = '';
  activatedRoute: any;

  constructor() { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      const sinalario = params['sinalario'];
      this.urlSharing = this.defaultBucket + sinalario;
    })
  }

  toHome() {
    this.router.navigateByUrl('home');
  }

}
