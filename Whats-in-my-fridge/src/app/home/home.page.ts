import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonFooter
} from '@ionic/angular';

import { NavigationComponent } from '../components/navigation/navigation.component';
import { RecipeCardComponent } from '../components/recipe-card/recipe-card.component';
import { Recipe } from '../services/recipe';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonFooter,
    RecipeCardComponent,
    NavigationComponent
  ],
})
export class HomePage {

  ingredient: string = '';

  commonIngredients = [
    { name: 'Chicken', icon: '🐔' },
    { name: 'Beef', icon: '🐮' },
    { name: 'Pork', icon: '🐷' },
    { name: 'Egg', icon: '🥚' },
    { name: 'Tomato', icon: '🍅' },
    { name: 'Onion', icon: '🧅' },
    { name: 'Rice', icon: '🍚' },
    { name: 'Salmon', icon: '🐟' },
    { name: 'Cheese', icon: '🧀' }
  ];

  meals = signal<any[]>([]);
  message = signal<string>('');

  constructor(private recipeService: Recipe) {}

  selectIngredient(name: string): void {

    this.ingredient = name;

    this.searchRecipes();
  }

  resetSearch(): void {

    this.ingredient = '';
    this.meals.set([]);
    this.message.set('');
  }

  searchRecipes(): void {

    this.meals.set([]);
    this.message.set('');

    if (this.ingredient.trim() === '') {
      this.message.set('Please enter an ingredient.');
      return;
    }

    this.message.set('Searching for recipes...');

    this.recipeService.searchByIngredient(this.ingredient.trim())
      .subscribe({
        next: (data) => {

          console.log(data);

          if (data.meals === null) {
            this.message.set('No recipes found.');
          } else {
            this.meals.set(data.meals);
            this.message.set('');
          }

        },
        error: (error) => {
          console.log(error);
          this.message.set('Unable to load recipes.');
        }
      });
  }
}