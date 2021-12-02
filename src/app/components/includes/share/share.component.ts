import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { APIService, GetSinalQuery } from 'src/app/services/API.service';

@Component({
  selector: 'app-share',
  templateUrl: './share.component.html',
  styleUrls: ['./share.component.scss'],
})
export class ShareComponent implements OnInit {
  sinais!: GetSinalQuery;
  indexIndicator: number = 0;
  indexGlobal: number = 0;
  videoSource: String | undefined;
  videos: string = '';
  svgPlay = false;

  @ViewChild('videoSinal') videoSinal!: ElementRef;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private api: APIService
  ) {}

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params) => {
      this.api
        .GetSinal(atob(params['sinalario']))
        .then((event) => {
          this.sinais = event;
          this.indexGlobal = event.videos.length;
        })
        .catch((error: any) => {
          console.log(error);
        });
    });
  }

  videoElement(item: number) {
    this.indexIndicator = item;
    const videoElement = this.videoSinal.nativeElement;
    videoElement.src = this.sinais.videos[item.valueOf()];
    videoElement.muted = true;
    videoElement.currentTime = 0;
    videoElement.play();
  }

  urlStream(n: number) {
    this.indexGlobal = n;
    this.videoSource = this.videos[n];
    this.videoElement(n);
  }

  toHome() {
    this.router.navigateByUrl('home');
  }

  onPlay() {
    this.svgPlay = false;
    this.videoSinal.nativeElement.paused
      ? this.videoSinal.nativeElement.play()
      : this.videoSinal.nativeElement.pause();
  }

  onPause() {
    this.svgPlay = true;
  }
}
