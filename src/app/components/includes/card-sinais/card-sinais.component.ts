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
    if (sinais.length) {
      this.sinais = this.getFilteredSortedSinais(sinais);;
    }
  }

  private getFilteredSortedSinais(sinais: Sinal[]): any {
    const sinaisFilter = sinais.filter( (item: any) => item.avatar = base64.decoded(item.avatar).url);
    return this.sortedSinais(sinaisFilter);
  }

  private sortedSinais(filteredSinais: any): any {
    return filteredSinais.sort((a: any, b: any) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  videoStream(videos: string[] ) {
    this.videos = videos;
  }

}
