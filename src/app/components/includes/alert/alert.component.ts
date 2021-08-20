import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent implements OnInit {

  ngOnInit(): void {
  }

  isAlert: boolean = false;
  message: string = "";
  isSuccess: boolean = false;
  url: string = "";

  @Input() set paramsAlerta(alert: { message: string, url:string, type: string }) {
    if (alert !== undefined && alert.message !== '') {
      this.isAlert = true;
      this.message = alert.message;
      this.url = alert.url;
      this.isSuccess = alert.type === 'success' ? true : false;
    } else {
      this.isAlert = false;
    }
  }

}
