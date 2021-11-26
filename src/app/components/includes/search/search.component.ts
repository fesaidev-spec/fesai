import { Component, EventEmitter, Input, Output } from "@angular/core";
import { Sinal } from 'src/app/models/sinal';
declare var $: any;

@Component({
  selector: "app-search",
  templateUrl: "./search.component.html",
  styleUrls: ["./search.component.scss"]
})

export class SearchComponent {
  autoCompleteList: Sinal[] = [];
  sinais: Sinal[] = [];
  typedSinal: string = "";
  alert: any;
  hideTitle = false;
  redirURL = 'https://forms.gle/J154cKazAhkWpGK59';

  @Output() inputEventChange = new EventEmitter<any>();
  
  @Input() set sinaisData(sinais: Sinal[]) {
    this.sinais = sinais;
    this.autoCompleteList = this.sinais;
  }

  ngOnInit() {
    $("#limpar").hide();
    $("#limpar").click(() => {
      $("#f-input_pesquisa").val("");
      this.searchEvent("");
      $("#limpar").hide();
  });
 }

  onFocus(event: any) {
    this.inputEventChange.emit(true);
    this.hideTitle = true;
    $("#limpar").show();
  }

  getSignalsFilters(text: string) {
    return this.sinais.filter((sinal) => sinal.name.toLowerCase().indexOf(text.toLowerCase()) !== -1);
  }

  toBack(){
    this.inputEventChange.emit(false);
    this.hideTitle = false;
    this.autoCompleteList = this.sinais;
    this.clearAlert();
  }

  searchEvent(value: string) {
    if (value !== null && value !== "") {
      this.autoCompleteList = this.getSignalsFilters(value);
      this.autoCompleteList.length > 0 ? this.showAlertSuccess(value) : this.showAlertDanger();
    }else{
      this.autoCompleteList = this.sinais;
      this.clearAlert();
    }
  }

  showAlertSuccess(sinalName: string) {
    this.alert = { message: this.getMessage(this.autoCompleteList.length, sinalName), type: "success" };
  }

  getMessage(qtdSinais: number, name: string) {
    return qtdSinais >= 2 ? `Encontrado ${qtdSinais} sinais: ${name}` : `Encontrado 1 sinal: ${name}`;
  }

  showAlertDanger() {
    this.alert = { message: "Faltou um sinal? Acesse Google Forms: ", url: this.redirURL, type: "danger" };
  }

  clearAlert() {
    this.alert = { message: "", type: "" };
  }

}