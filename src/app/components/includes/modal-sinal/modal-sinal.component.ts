import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { APIService } from 'src/app/services/API.service';

@Component({
  selector: 'app-modal-sinal',
  templateUrl: './modal-sinal.component.html',
  styleUrls: ['./modal-sinal.component.scss'],
})
export class ModalSinalComponent implements OnInit {
  id: String | undefined;
  setas: boolean = false;
  indexGlobal: number = 0;
  share: string = '';
  videos: string = '';
  videoSource: String | undefined;
  status = 'Compartilhar';
  toggle = true;
  svgPlay = false;
  isDisabledPrev = false;
  isDisabledNext = false;

  @ViewChild('videoSinal') videoSinal!: ElementRef;

  @Input() set conjUrl(id: string) {
    this.id = btoa(id);
    this.api.GetSinal(id).then(event => {
      this.videos = event.videos;
      this.setas = event.videos.length > 1 ? true : false;
      this.urlStream(0);
    }).catch(error => {
      console.log('Error');
    })
  }

  constructor(private api: APIService) {}

  ngOnInit(): void {}

  copyUrl(url: string) {
    this.status = 'Link copiado';
    this.toggle = false;
    navigator.clipboard.writeText(url);
    setTimeout(() => {
      this.toggle = true;
      this.status = 'Compartilhar';
    }, 2500);
  }

  urlStream(n: number) {
    this.indexGlobal = n;
    this.videoSource = this.videos[n];
    this.svgPlay = false;
    this.videoElement();
    this.videoNext(n);
    this.videoPrev(n);
    this.share = document.location.host + '/share?sinalario=' + this.id;
  }

  videoElement() {
    const videoElement = this.videoSinal.nativeElement;
    videoElement.src = this.videoSource;
    videoElement.muted = true;
    videoElement.currentTime = 0;
    videoElement.play();
  }
  
  videoNext(index: number) {
    !this.videos[index + 1]
      ? (this.isDisabledNext = true)
      : (this.isDisabledNext = false);
  }

  videoPrev(index: number) {
    index <= 0 ? (this.isDisabledPrev = true) : (this.isDisabledPrev = false);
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

  onClose() {
    this.videoSinal.nativeElement.pause();
  }

  onBlur() {
    this.videoSinal.nativeElement.pause();
  }

}