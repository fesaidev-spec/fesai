import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Sinal } from 'src/app/models/sinal.model';
import { Video } from 'src/app/models/video.model';
import base64 from 'src/app/utils/base64.utils';

@Component({
  selector: 'app-card-sinais',
  templateUrl: './card-sinais.component.html',
  styleUrls: ['./card-sinais.component.scss']
})
export class CardSinaisComponent{
  sinais: Sinal[];
  videos: Video[];

  @Input() set paramsCard(sinais: Sinal[]) {
    if (sinais) {
      let sinaisCopy = JSON.parse(JSON.stringify(sinais));
      sinaisCopy.filter(element => element.avatar.url = base64.avatarDecoded(element.avatar.url));
      const sortedSinais = sinaisCopy.sort((a,b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      this.sinais = sortedSinais;
    }
  }

  videoStream(videos: Video[]){
    this.videos = videos;
  }

}
