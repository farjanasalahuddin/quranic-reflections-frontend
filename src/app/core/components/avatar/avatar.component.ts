import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.scss'],
})
export class AvatarComponent  implements OnInit {

  @Input() name = '';
  @Input() src?: string | null;
  @Input() size = 36;

  imgFailed = false;

  constructor() { }

  ngOnInit() {}

  get initials(): string {
      const parts = this.name.trim().split(/[\s._-]+/).filter(Boolean);
      if (!parts.length) return '?';
      if (parts.length === 1) return parts[0][0].toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

}
