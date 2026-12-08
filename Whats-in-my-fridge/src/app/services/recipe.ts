import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import type { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Recipe {

  baseUrl: string = 'https://www.themealdb.com/api/json/v1/1';

  constructor(private http: HttpClient) {}

  searchByIngredient(ingredient: string): Observable<any> {
    return this.http.get<any>(
      this.baseUrl + '/filter.php?i=' + ingredient
    );
  }

  searchByName(name: string): Observable<any> {
    return this.http.get<any>(
      this.baseUrl + '/search.php?s=' + name
    );
  }

  searchByCategory(category: string): Observable<any> {
    return this.http.get<any>(
      this.baseUrl + '/filter.php?c=' + category
    );
  }

  getRecipeDetails(id: string): Observable<any> {
    return this.http.get<any>(
      this.baseUrl + '/lookup.php?i=' + id
    );
  }
}