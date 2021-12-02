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
  indexIndicator: number = 0;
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
      this.indexGlobal = event.videos.length;
      console.log("indexGlobal", this.indexGlobal);
      // this.setas = event.videos.length > 1 ? true : false;
      this.videoElement(0);
    }).catch(error => {
      console.log(error);
    })
  }

  constructor(private api: APIService) { }

  ngOnInit(): void { }

  copyUrl(url: string) {
    this.status = 'Link copiado';
    this.toggle = false;
    navigator.clipboard.writeText(url);
    setTimeout(() => {
      this.toggle = true;
      this.status = 'Compartilhar';
    }, 2500);
  }
  
  videoElement(item: number) {
    this.videoSource = this.videos[item];
    this.svgPlay = false;
    this.indexIndicator = item;
    console.log("modal no videoElement", this.indexIndicator);
    const videoElement = this.videoSinal.nativeElement;
    videoElement.src = this.videoSource;
    videoElement.muted = true;
    videoElement.currentTime = 0;
    videoElement.play();
    this.share = document.location.host + '/share?sinalario=' + this.id;
  }

  // videoNext(index: number) {
  //   !this.videos[index + 1]
  //     ? (this.isDisabledNext = true)
  //     : (this.isDisabledNext = false);
  // }

  // videoPrev(index: number) {
  //   this.indexIndicator === this.indexGlobal-1 ? true : false
  // }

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