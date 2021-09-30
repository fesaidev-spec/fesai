import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import base64 from 'src/app/utils/base64.utils';
import { HighlightSpanKind } from 'typescript';

@Component({
  selector: 'app-modal-sinal',
  templateUrl: './modal-sinal.component.html',
  styleUrls: ['./modal-sinal.component.scss']
})
export class ModalSinalComponent implements OnInit {
  setas: boolean = false;
  n: number = 0;
  share: string = '';
  id: boolean = false;
  name: string = '';
  videos: string[] = [];
  videoURL: string | null = null;
  decodedVideo: any;
  status = "Copiar";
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
      console.log(this.urlStream);
      
    }
  }

  constructor(private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.route.params.subscribe(parametro => {
      if (parametro['id']) {
        try { 
          if (base64.decoded(parametro['id'])) {
            this.id = true;
            let decodedValue = base64.decoded(parametro['id']);
            this.videoURL = decodedValue.url;
            this.name = decodedValue.name;
          } else {
            this.router.navigateByUrl('404');
          }
        } catch (error) {
          this.router.navigateByUrl('404');
        }
      }
    });
  }

  copyUrl(urlElement: any) {
    this.status = 'Copiado';
    this.toggle = false;
    urlElement.select();
    document.execCommand("copy");
    urlElement.setSelectionRange(0, 0);
    console.log(urlElement);
    
    setTimeout(() => {
      this.toggle = true;
      this.status = 'Copiar';
    }, 2500);
  }

  urlStream(n: number) {
    this.decodedVideo = this.videos[n];
    this.svgPlay = false;
    //NEXT
    !this.videos[n + 1] ? this.isDisabledNext = true : this.isDisabledNext = false;
    //PREV
    n <= 0 ? this.isDisabledPrev = true : this.isDisabledPrev = false;
    const video = this.videoSinal.nativeElement;
    video.src = this.decodedVideo;
    video.muted = true;
    video.currentTime = 0;
    video.play();
    this.n = n;

    //Compartilhar//
    this.share = document.location.host + "/share?" + (video.src).split('/')[4];
    console.log(this.videoURL);
    console.log(this.videoSinal);
    console.log(this.videos);
    console.log(this.videos[n]);
    console.log(video.src);
    
    
    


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
