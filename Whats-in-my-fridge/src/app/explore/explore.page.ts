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
  selector: 'app-explore',
  templateUrl: './explore.page.html',
  styleUrls: ['./explore.page.scss'],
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
export class ExplorePage {

  recipeName: string = '';

  categories = [
    { name: 'Chicken', icon: '🐔' },
    { name: 'Beef', icon: '🐮' },
    { name: 'Seafood', icon: '🦐' },
    { name: 'Pasta', icon: '🍝' },
    { name: 'Dessert', icon: '🍪' },
    { name: 'Vegetarian', icon: '🥗' }
  ];

  meals = signal<any[]>([]);
  message = signal<string>('');
  selectedCategory = signal<string>('');

  constructor(private recipeService: Recipe) {}

  resetSearch(): void {

    this.recipeName = '';
    this.selectedCategory.set('');
    this.meals.set([]);
    this.message.set('');
  }

  searchRecipes(): void {

    this.meals.set([]);
    this.message.set('');
    this.selectedCategory.set('');

    if (this.recipeName.trim() === '') {
      this.message.set('Please enter a recipe name.');
      return;
    }

    this.message.set('Searching for recipes...');

    this.recipeService.searchByName(this.recipeName.trim())
      .subscribe({
        next: (data) => {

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

  searchCategory(category: string): void {

    this.recipeName = '';
    this.selectedCategory.set(category);
    this.meals.set([]);
    this.message.set('Searching for recipes...');

    this.recipeService.searchByCategory(category)
      .subscribe({
        next: (data) => {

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