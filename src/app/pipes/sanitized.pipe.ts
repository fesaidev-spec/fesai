import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

@Pipe({
  name: 'sanitized'
})
export class SanitizedPipe implements PipeTransform {
  constructor(private saniti: DomSanitizer) {}

  transform(value: any): any {
    console.log(value);
    return this.saniti.bypassSecurityTrustHtml(value);
  }

}
