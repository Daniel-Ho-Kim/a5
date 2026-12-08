import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class Storage {

  constructor() {}

  async getSavedRecipes() {

    var result = await Preferences.get({
      key: 'savedRecipes'
    });

    if (result.value === null) {
      return [];
    }

    return JSON.parse(result.value);
  }

  async saveRecipe(meal: any) {

    var savedRecipes = await this.getSavedRecipes();

    for (var i = 0; i < savedRecipes.length; i++) {

      if (savedRecipes[i].idMeal === meal.idMeal) {
        return false;
      }
    }

    var recipe = {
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

  async removeRecipe(id: string) {

    var savedRecipes = await this.getSavedRecipes();

    for (var i = 0; i < savedRecipes.length; i++) {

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