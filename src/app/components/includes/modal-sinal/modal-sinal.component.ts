import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { APIService } from 'src/app/services/API.service';
declare var $: any;

@Component({
  selector: 'app-modal-sinal',
  templateUrl: './modal-sinal.component.html',
  styleUrls: ['./modal-sinal.component.scss'],
})
export class ModalSinalComponent implements OnInit {
  nome: String | undefined;
  id: String | undefined;
  setas: boolean = false;
  indexIndicator: number = 0;
  indexGlobal: number = 0;
  share: string = '';
  videos: string[] = [];
  videoSource: String | undefined;
  status = 'Compartilhar';
  toggle = true;
  svgPlay = false;
  isDisabledPrev = false;
  isDisabledNext = false;

  @ViewChild('videoSinal', {static: true}) videoSinal!: ElementRef;

  @Input() set conjUrl(id: string) {
    if(id){
      try{
        this.id = btoa(id);
        this.buscaIdApi(id, false);
      }catch(e){
        this.router.navigateByUrl('404');
      }
    }
  }

  constructor(
    private api: APIService,
    private activatedRoute: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params) => {
      if(params['sinalario']){
        try{
          this.buscaIdApi(atob(params['sinalario']), true);
        }catch(e){
          this.router.navigateByUrl('404');
        }
      }
    });
  }

  buscaIdApi(id: string, params: Boolean){
    this.api.GetSinal(id).then(event => {
      if (!event) { this.router.navigateByUrl('404'); return; }
      this.id = btoa(id);
      if(params) $("#buttonVModal").first().trigger('click');
      this.nome = event.name;
      this.videos = event.videos;
      this.indexGlobal = event.videos.length;
      this.videoElement(0);
      }
    ).catch(() => this.router.navigateByUrl('error401'));
  }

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
    if (item < 0 || item >= this.videos.length) return;
    this.videoSource = this.videos[item];
    this.svgPlay = false;
    this.indexIndicator = item;
    const videoElement = this.videoSinal.nativeElement;
    videoElement.src = this.videoSource;
    videoElement.muted = true;
    videoElement.currentTime = 0;
    videoElement.play().catch(() => { this.svgPlay = true; });
    this.share = new URL('#/?sinalario=' + encodeURIComponent(String(this.id)), document.baseURI).href;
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