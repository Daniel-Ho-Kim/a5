import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  homeOutline,
  compassOutline,
  bookmarkOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonIcon
  ],
})
export class NavigationComponent {

  constructor() {

    addIcons({
      homeOutline,
      compassOutline,
      bookmarkOutline
    });
  }
}