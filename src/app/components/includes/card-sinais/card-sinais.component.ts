import { Component, Input, OnInit } from '@angular/core';
import { Sinal } from 'src/app/models/sinal'
import { PagerService } from 'src/app/services/pager-services';

@Component({
  selector: 'app-card-sinais',
  templateUrl: './card-sinais.component.html',
  styleUrls: ['./card-sinais.component.scss']
})
export class CardSinaisComponent{
  videos: any;
  sinais: Sinal[] = [];
  id: string = '';
  testesvg: any;

  constructor(
    private pagerService: PagerService
  ){}

  private allItems: any[] = [];
  pager: any = {};
  pagedItems: any[] = [];

  @Input() set paramsCard(sinais: Sinal[]) {
    this.sinais = this.sortedSinais(sinais);
    this.allItems = this.sinais;
    this.setPage(1);
  }

  private sortedSinais(filteredSinais: any): any {
    return filteredSinais.sort((a: any, b: any) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  setPage(page: number){
    this.pager = this.pagerService.getPager(this.allItems.length, page);
    this.pagedItems = this.allItems.slice(this.pager.startIndex, this.pager.endIndex + 1);
  }

  videoStream(id: string) {
    this.id = id;
  }

}
