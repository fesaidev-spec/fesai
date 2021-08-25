import { Component, OnInit } from "@angular/core";
import base64 from "src/app/utils/base64.utils";
import { APIService } from "src/app/services/API.service";
import type { Sinal } from "src/app/models/sinal";

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  sinais: Sinal[] | any = [];
  isErrorAPI: any;
  isLoading: boolean = false;
  hideComponent: boolean = false;

  constructor(private api: APIService) {}

  ngOnInit(): void {
    this.onGetData();
  }
  
  private onGetData(): void {
    if (localStorage.length)
      this.sinais = JSON.parse(localStorage.getItem('sinais') || '{}');
    else
      this.getListSinals();
  }

  private getListSinals(): void {
    this.isLoading = true;
    this.api.ListSinals().then(event => {
      this.sinais = event.items;
      this.addSinaisInLocalStorage(this.sinais);
    }).catch(error => {
      this.isErrorAPI = error
    }).finally( () => {
      this.isLoading = false;
    })
  }

  private addSinaisInLocalStorage(sinais: Sinal[]): void {
    if (sinais) {
      let data: any[] = [];
      sinais.map(sinal => {
        const id = sinal.id;
        const name = sinal.name;
        const avatar = base64.encoded({ name: name, url: sinal.avatar });
        const videos: any[] = [];
        sinal.videos.map(video => {
          videos.push(base64.encoded({ name: name, url: video}));
        })
        data.push({ id: id, name: name, avatar: avatar, videos: videos})
      })
      localStorage.setItem('sinais', JSON.stringify(data));
      this.sinais = JSON.parse(localStorage.getItem('sinais') || '{}');
    }
  }

  onInputEvent(isHiddenComponent: boolean) {
    this.hideComponent = isHiddenComponent;
  }
}
