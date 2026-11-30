import { Component, ElementRef, OnInit, Renderer2, ViewChild } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { SearchBarComponent } from '../core/components/search-bar/search-bar.component';
import { AuthModalComponent } from '../core/components/auth-modal/auth-modal.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../services/shared.service';
import { Store } from '@ngrx/store';
import { selectCurrentUser, selectIsLoggedIn } from '../core/store/user/user.selector';
import { logoutUser } from '../core/store/user/user.actions';
import { Router } from '@angular/router';
import { DataSharingService } from '../services/data-sharing.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  imports:[
    IonicModule,
    CommonModule,
    FormsModule,
    SearchBarComponent,
  ]
})
export class HeaderComponent  implements OnInit {

  @ViewChild('searchBar', { read: ElementRef }) searchBar!: ElementRef;

  searchBarExtended = false;

  currentUser$ = this.store.select(selectCurrentUser);

  isLoggedIn$ = this.store.select(selectIsLoggedIn);

  constructor(
    private renderer: Renderer2,
    private sharedService: SharedService,
    private dataSharingService: DataSharingService,
    private store: Store,
    private router: Router
  ) { 
    this.renderer.listen('window', 'click',(e:Event)=>{
      if (e.target instanceof HTMLElement) {
        if(e.target.offsetParent !== this.searchBar.nativeElement){
          this.searchBarExtended = false;
        } else {this.searchBarExtended = true}
      }
    });
  }

  ngOnInit() {
    this.sharedService.closeSearchBar$.subscribe(() => {
      this.searchBarExtended = false;
    });
  }

  openLoginModal() {
    this.dataSharingService.openAuthModal();
  }

  logout(){
    this.store.dispatch(logoutUser());
  }

  goToUserProfile(){
    this.router.navigate(['/user-profile']);
  }
}
