import { Component, signal } from '@angular/core';
import type { OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonBackButton,
  IonButton,
  IonCheckbox
} from '@ionic/angular';

import { Recipe } from '../services/recipe';
import { Storage } from '../services/storage';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.page.html',
  styleUrls: ['./recipe-detail.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonCheckbox
  ],
})
export class RecipeDetailPage implements OnInit {

  meal = signal<any>(null);
  ingredients = signal<string[]>([]);
  checkedIngredients = signal<boolean[]>([]);

  message = signal<string>('');
  saveMessage = signal<string>('');

  constructor(
    private route: ActivatedRoute,
    private recipeService: Recipe,
    private storageService: Storage
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    if (id !== null) {
      this.loadRecipe(id);
    } else {
      this.message.set('Recipe not found.');
    }
  }

  loadRecipe(id: string): void {

    this.message.set('Loading recipe...');

    this.recipeService.getRecipeDetails(id)
      .subscribe({
        next: (data) => {

          if (data.meals === null || data.meals.length === 0) {
            this.message.set('Recipe not found.');
          } else {
            this.meal.set(data.meals[0]);
            this.loadIngredients();
            this.message.set('');
          }

        },
        error: (error) => {
          console.log(error);
          this.message.set('Unable to load recipe.');
        }
      });
  }

  loadIngredients(): void {

    const ingredientList: string[] = [];
    const checkedList: boolean[] = [];

    for (let i = 1; i <= 20; i++) {

      const ingredient = this.meal()['strIngredient' + i];
      const measure = this.meal()['strMeasure' + i];

      if (ingredient && ingredient.trim() !== '') {

        if (measure && measure.trim() !== '') {
          ingredientList.push(measure + ' ' + ingredient);
        } else {
          ingredientList.push(ingredient);
        }

        checkedList.push(false);
      }
    }

    this.ingredients.set(ingredientList);
    this.checkedIngredients.set(checkedList);
  }

  toggleIngredient(index: number): void {

    const checkedList: boolean[] = [];

    for (let i = 0; i < this.checkedIngredients().length; i++) {

      if (i === index) {
        checkedList.push(!this.checkedIngredients()[i]);
      } else {
        checkedList.push(this.checkedIngredients()[i]);
      }

    }

    this.checkedIngredients.set(checkedList);
  }

  getCheckedCount(): number {

    let count = 0;

    for (const checked of this.checkedIngredients()) {

      if (checked === true) {
        count++;
      }

    }

    return count;
  }

  async saveRecipe(): Promise<void> {

    if (this.meal() !== null) {

      const saved = await this.storageService.saveRecipe(this.meal());

      if (saved === true) {
        this.saveMessage.set('Recipe saved successfully!');
      } else {
        this.saveMessage.set('This recipe is already saved.');
      }

    }
  }
}