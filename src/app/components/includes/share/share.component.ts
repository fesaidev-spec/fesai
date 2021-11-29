import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { APIService, GetSinalQuery } from 'src/app/services/API.service';

@Component({
  selector: 'app-share',
  templateUrl: './share.component.html',
  styleUrls: ['./share.component.scss']
})
export class ShareComponent implements OnInit {
  sinais!: GetSinalQuery;
  numero: Number = 0;
  totalVideos: number = 0;

  @ViewChild('videoSinal') videoSinal!: ElementRef;

  constructor(private activatedRoute: ActivatedRoute, private router: Router, private api: APIService) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe(params => {
      this.api.GetSinal(atob(params['sinalario'])).then(event => {
        this.sinais = event;
        this.totalVideos = event.videos.length;
      }).catch((error: any) => {
        console.log(error);
      })
    })
  }

  videoStream(item: number){
    this.numero = item;
    const videoElement = this.videoSinal.nativeElement;
    videoElement.src = this.sinais.videos[item.valueOf()];
    videoElement.muted = true;
    videoElement.currentTime = 0;
    videoElement.play();
  }

  toHome() {
    this.router.navigateByUrl('home');
  }

}
