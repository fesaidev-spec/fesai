import { Component, OnInit } from "@angular/core";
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
    this.getListSinals();
  }

  private getListSinals(): void {
    console.log("Sinais API");
    this.isLoading = true;
    this.api.ListSinals(undefined, 200, undefined).then(event => {
      this.sinais = event.items
    }).catch(error => {
      this.isErrorAPI = error
    }).finally( () => {
      this.isLoading = false;
    })
  }

  onInputEvent(isHiddenComponent: boolean) {
    this.hideComponent = isHiddenComponent;
  }
}
