import { Component, Input } from '@angular/core';
import { Sinal } from 'src/app/models/sinal'
import base64 from 'src/app/utils/base64.utils';

@Component({
  selector: 'app-card-sinais',
  templateUrl: './card-sinais.component.html',
  styleUrls: ['./card-sinais.component.scss']
})
export class CardSinaisComponent{
  sinais: Sinal[] = [];
  videos: string[] = [];

  @Input() set paramsCard(sinais: Sinal[]) {
    this.sinais = this.sortedSinais(sinais);
  }

  private sortedSinais(filteredSinais: any): any {
    return filteredSinais.sort((a: any, b: any) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  videoStream(videos: string[] ) {
    this.videos = videos;
  }

}
