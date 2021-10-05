import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-share',
  templateUrl: './share.component.html',
  styleUrls: ['./share.component.scss']
})
export class ShareComponent implements OnInit {
  urlSharing: string | null = null;
  defaultBucket = "https://fesai-dev-bucket.s3.amazonaws.com/Sinais/";
  nome: string = '';

  constructor(private activatedRoute: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      const sinalario = params['sinalario'];
      this.urlSharing = this.defaultBucket + sinalario;
      // this.nome = (sinalario.split('.')[0]).replace('_', ' ').toUpperCase();
      // console.log(this.nome);
    })
  }

  toHome() {
    this.router.navigateByUrl('home');
  }

}
