import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class Storage {

  constructor() {}

  async getSavedRecipes(): Promise<any[]> {

    const result = await Preferences.get({
      key: 'savedRecipes'
    });

    if (result.value === null) {
      return [];
    }

    return JSON.parse(result.value);
  }

  async saveRecipe(meal: any): Promise<boolean> {

    const savedRecipes = await this.getSavedRecipes();

    for (const savedRecipe of savedRecipes) {

      if (savedRecipe.idMeal === meal.idMeal) {
        return false;
      }
    }

    const recipe = {
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb
    };

    savedRecipes.push(recipe);

    await Preferences.set({
      key: 'savedRecipes',
      value: JSON.stringify(savedRecipes)
    });

    return true;
  }

  async removeRecipe(id: string): Promise<void> {

    const savedRecipes = await this.getSavedRecipes();

    for (let i = 0; i < savedRecipes.length; i++) {

      if (savedRecipes[i].idMeal === id) {
        savedRecipes.splice(i, 1);
        break;
      }
    }

    await Preferences.set({
      key: 'savedRecipes',
      value: JSON.stringify(savedRecipes)
    });
  }
}