import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ClipboardService } from 'ngx-clipboard';

@Component({
  selector: 'app-modal-sinal',
  templateUrl: './modal-sinal.component.html',
  styleUrls: ['./modal-sinal.component.scss']
})
export class ModalSinalComponent implements OnInit {
  setas: boolean = false;
  indexGlobal: number = 0;
  share: string = '';
  videos: string[] = [];
  videoSource: String | undefined;
  status = "Compartilhar";
  toggle = true;
  svgPlay = false;
  isDisabledPrev = false;
  isDisabledNext = false;

  @ViewChild('videoSinal') videoSinal!: ElementRef;

  @Input() set conjUrl(videos: string[]) {
    if (videos.length) {
      this.videos = videos;
      this.setas = (this.videos.length > 1) ? true : false;
      this.urlStream(0);
    }
  }

  constructor(private router: Router, private clipboardApi: ClipboardService) { }

  ngOnInit(): void {  }

  // copyUrl(urlElement: any) {
  //   console.log(urlElement);
  //   this.status = 'Link copiado';
  //   this.toggle = false;
  //   urlElement.select();
  //   document.execCommand("copy")
  //   urlElement.setSelectionRange(0, 0);
  //   setTimeout(() => {
  //     this.toggle = true;
  //     this.status = 'Compartilhar';
  //   }, 2500);
  // }

  copyUrl(url: string) {
    navigator.clipboard.writeText(url);
  }

  urlStream(n: number) {
    this.indexGlobal = n;
    this.videoSource = this.videos[n];
    this.svgPlay = false;
    this.videoElement();
    this.videoNext(n);
    this.videoPrev(n);
    this.shareLink(n);
  }

  videoElement() {
    const videoElement = this.videoSinal.nativeElement;
    videoElement.src = this.videoSource;
    videoElement.muted = true;
    videoElement.currentTime = 0;
    videoElement.play();
  }

  shareLink(index: number) {
    const src = this.videos[index]
    this.share = document.location.host + "/share?sinalario=" + (src).split('/')[4];
  }

  copyText() {
    console.log('teste');
    this.clipboardApi.copyFromContent('www.googe.com.br')
  }

  videoNext(index: number) {
    !this.videos[index + 1] ? this.isDisabledNext = true : this.isDisabledNext = false;
  }

  videoPrev(index: number) {
    index <= 0 ? this.isDisabledPrev = true : this.isDisabledPrev = false;
  }

  onPlay() {
    this.svgPlay = false;
    this.videoSinal.nativeElement.paused ? this.videoSinal.nativeElement.play() : this.videoSinal.nativeElement.pause();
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

  toHome() {
    this.router.navigateByUrl('home');
  }
}
