import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-typewriter',
  templateUrl: './typewriter.component.html',
  styleUrls: ['./typewriter.component.scss']
})
export class TypewriterComponent implements OnInit {

  arr: string[] = ["Informática", "Design", "Infraestrutura", "Metodologia"];
  typewriter_display: string = "";
  _canType: boolean = true;
  _writerIndex = 0;

  constructor() { }

  ngOnInit(): void {
    this.typingInitiating(this._writerIndex);
  }

  typingInitiating(index: number): void {
    if (this._canType) {
      if (this.arr[index] !== undefined) {
        this.typeStringWithDelay(this.arr[index]);
      } else {
        this._writerIndex = 0;
        this.typeStringWithDelay(this.arr[this._writerIndex]);
      }
    }
  }

  typeStringWithDelay(element: string, index: number = 0): void {
    if (element[index] !== undefined) {
      setTimeout(() => {
        this.typewriter_display += element[index];
        this.typeStringWithDelay(element, index + 1);
      }, 150);
    } else {
      setTimeout(() => {
        this.eraseStringWithDelay();
      }, 1050);
    }
  }

  eraseStringWithDelay: () => void = () => {
    if (this.typewriter_display.length > 0) {
      setTimeout(() => {
        this.typewriter_display = this.typewriter_display.substring(0, this.typewriter_display.length - 1);
        this.eraseStringWithDelay();
      }, 150);
    } else {
      this._writerIndex += 1;
      this.typingInitiating(this._writerIndex);
    }
  }

}
