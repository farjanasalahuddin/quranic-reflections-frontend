import { Pipe, PipeTransform } from '@angular/core';
import { marked } from 'marked';

@Pipe({
  name: 'markdown'
})
export class MarkdownPipe implements PipeTransform {

  transform(text: string | null | undefined): string {
    if (!text) {
      return '';
    }
    return marked.parse(text, { gfm: true, breaks: true, async: false }) as string;
  }

}
