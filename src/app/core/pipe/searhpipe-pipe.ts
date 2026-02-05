import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searhpipe',
})
export class SearhpipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
