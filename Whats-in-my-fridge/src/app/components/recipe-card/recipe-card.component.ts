import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonCard,
  IonCardHeader,
  IonCardTitle
} from '@ionic/angular';

@Component({
  selector: 'app-recipe-card',
  templateUrl: './recipe-card.component.html',
  styleUrls: ['./recipe-card.component.scss'],
  imports: [
    RouterLink,
    IonCard,
    IonCardHeader,
    IonCardTitle
  ],
})
export class RecipeCardComponent {

  @Input() name: string = '';
  @Input() image: string = '';
  @Input() id: string = '';

  constructor() {}
}