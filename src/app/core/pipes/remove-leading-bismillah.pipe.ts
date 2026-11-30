import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'removeLeadingBismillah'
})
export class RemoveLeadingBismillahPipe implements PipeTransform {

  transform(text: string, surahId: number, ayahId: number): string {
    const bismillah =  "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ";

    if (surahId!= 1 && ayahId === 1 && text?.startsWith(bismillah)) {
      return text.replace(bismillah, '').trim();
    }

    return text;
  }

}
