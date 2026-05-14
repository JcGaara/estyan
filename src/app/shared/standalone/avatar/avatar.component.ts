import { Component, input, OnInit } from '@angular/core';
import { CommonUtils } from '../../utils/common-utils';
import { IColorAvatar } from '../../models/ui/colors.model';

@Component({
  selector: 'app-avatar',
  imports: [],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
  standalone: true
})
export class AvatarComponent implements OnInit {
  inColor = input("");
  inSize = input(52);
  inAvatar = input.required<string>();
  inTitle = input.required<string>();

  colorsAvatar: IColorAvatar = {} as IColorAvatar;

  ngOnInit(): void {
    this.colorsAvatar = CommonUtils.getColorsAvatar(this.inColor());
  }
}
