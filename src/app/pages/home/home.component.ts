import { Component, OnInit } from "@angular/core";
import { Video } from "src/app/models/video.model";
import base64 from "src/app/utils/base64.utils";
import { APIService } from "src/app/services/API.service";
import { Sinal } from "src/types/sinal";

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
    this.getListSinals();
  }

  private getListSinals(): void {
    this.isLoading = true;
    this.api.ListSinals().then(event => {
      this.sinais = event.items;
    }).catch(error => {
      this.isErrorAPI = error
    }).finally( () => {
      this.addSinaisInLocalStorage(this.sinais);
      this.isLoading = false;
    })
  }

  private addSinaisInLocalStorage(sinais: Sinal[]): void {
    if (sinais) {
      let data: any[] = [];
      sinais.map( sinal => {
        const avatarUrl = { url: base64.encoded(sinal.avatar), alt: sinal.avatar };
        const videosData: Video[] = [];
        sinal.videos.map( video => {
          videosData.push({ url: base64.encoded(video, sinal.name) })
        })
        data.push({ id: sinal.id, name: sinal.name, avatar: avatarUrl, videos: videosData, categorias: sinal, updatedAt: sinal.updatedAt });
      })
      this.sinais = data;
      localStorage.setItem('sinais', JSON.stringify(this.sinais));
    }
  }

  onInputEvent(isHiddenComponent: boolean) {
    this.hideComponent = isHiddenComponent;
  }
}
