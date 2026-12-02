import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-contact",
  templateUrl: "./contact.component.html",
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
    const element = document.getElementById(document.location.hash.replace(/^#\//, '').split('?')[0]);
    if (element) setTimeout(() => { element.scrollIntoView(); }, 0.1);
  }

}
