import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { loadReports, ModerationQueue } from '../core/store/moderation/moderation.action';
import { selectModerationPageData } from '../core/store/moderation/moderation.selector';
import { map } from 'rxjs';

@Component({
  selector: 'app-moderation',
  templateUrl: './moderation.page.html',
  styleUrls: ['./moderation.page.scss'],
  standalone: false
})
export class ModerationPage implements OnInit {

  storeReflectionReportData$ = this.store.select(selectModerationPageData);

  page = 1;
  totalPages$ = this.store.select(selectModerationPageData).pipe(
                      map(data => data.totalPages)
                );
  
  pages$ = this.totalPages$.pipe(
      map(total => {
        const current = this.page; // your current page number
    
        const delta = 2;
        const range: (any)[] = [];
    
        const start = Math.max(2, current - delta);
        const end = Math.min(total - 1, current + delta);
    
        range.push(1);
    
        if (start > 2) {
          range.push('...');
        }
    
        for (let i = start; i <= end; i++) {
          range.push(i);
        }
    
        if (end < total - 1) {
          range.push('...');
        }
    
        if (total > 1) {
          range.push(total);
        }
    
        return range;
      })
    );

    page_size = 10;

    queue: ModerationQueue = 'reported';

  constructor(private store: Store) { }

    ngOnInit() {
      this.load();
    }

    nextPage() {
      this.page++;
      this.load();
    }
    
    prevPage() {
      this.page--;
      this.load();
    }
    
    goToPage(page: number) {
      this.page = page;
      this.load();
    }

    changeQueue(value: any) {
      this.queue = value as ModerationQueue;
      this.page = 1;          // always start a new queue on page 1
      this.load();
    }

    private load() {
      this.store.dispatch(loadReports({ queue: this.queue, page: this.page, size: this.page_size }));
    }


}
