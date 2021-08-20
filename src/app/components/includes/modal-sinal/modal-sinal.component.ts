import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Video } from 'src/app/models/video.model';
import base64 from 'src/app/utils/base64.utils';

@Component({
  selector: 'app-modal-sinal',
  templateUrl: './modal-sinal.component.html',
  styleUrls: ['./modal-sinal.component.scss']
})
export class ModalSinalComponent implements OnInit {
  setas: boolean;
  n: number;
  share: string;
  id: string;
  nome: string;
  videos: Video[];
  decodedVideo: any;
  status = "Copiar";
  toggle = true;
  svgPlay = false;
  isDisabledPrev = false;
  isDisabledNext = false;

  @ViewChild('videoSinal') videoSinal: ElementRef;

  @Input() set conjUrl(videos: any) {
    if (videos) {
      this.videos = videos;
      this.setas = (this.videos.length > 1) ? true : false;
      this.urlStream(0);
    }
  }

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.params.subscribe(parametros => {
      if (parametros['id']) {
        try {
          const videoDecoded = base64.videoDecoded(parametros['id']);
          if (base64.isBase64Matcher(videoDecoded.cod)) {
            this.id = videoDecoded.id
            this.nome = videoDecoded.name;
          } else {
            this.router.navigateByUrl('404');
          }
        } catch (error) {
          this.router.navigateByUrl('404/');
        }
      }
    });
  }

  copyUrl(urlElement) {
    this.status = 'Copiado';
    this.toggle = false;
    urlElement.select();
    document.execCommand("copy");
    urlElement.setSelectionRange(0, 0);
    setTimeout(() => {
      this.toggle = true;
      this.status = 'Copiar';
    }, 2500);
  }

  urlStream(n: number) {
    this.decodedVideo = base64.videoDecoded(this.videos[n].url);
    this.svgPlay = false;
    //NEXT
    !this.videos[n + 1] ? this.isDisabledNext = true : this.isDisabledNext = false;
    //PREV
    n <= 0 ? this.isDisabledPrev = true : this.isDisabledPrev = false;
    const video = this.videoSinal.nativeElement;
    video.src = this.decodedVideo.id;
    video.muted = true;
    video.currentTime = 0;
    video.play();
    this.n = n;

    //Compartilhar//
    this.share = document.location.host + '/modal/' + this.videos[n].url;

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
