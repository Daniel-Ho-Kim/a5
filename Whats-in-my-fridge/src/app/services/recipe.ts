import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Recipe {

  baseUrl: string = 'https://www.themealdb.com/api/json/v1/1';

  constructor(private http: HttpClient) {}

  searchByIngredient(ingredient: string) {
    return this.http.get<any>(
      this.baseUrl + '/filter.php?i=' + ingredient
    );
  }

  searchByName(name: string) {
    return this.http.get<any>(
      this.baseUrl + '/search.php?s=' + name
    );
  }

  searchByCategory(category: string) {
    return this.http.get<any>(
      this.baseUrl + '/filter.php?c=' + category
    );
  }

  getRecipeDetails(id: string) {
    return this.http.get<any>(
      this.baseUrl + '/lookup.php?i=' + id
    );
  }
}