import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonFooter,
  IonIcon
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline, bookmarkOutline } from 'ionicons/icons';

import { NavigationComponent } from '../components/navigation/navigation.component';
import { RecipeCardComponent } from '../components/recipe-card/recipe-card.component';
import { Storage } from '../services/storage';

@Component({
  selector: 'app-saved',
  templateUrl: './saved.page.html',
  styleUrls: ['./saved.page.scss'],
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonFooter,
    IonIcon,
    RecipeCardComponent,
    NavigationComponent
  ],
})
export class SavedPage {

  meals = signal<any[]>([]);

  constructor(private storageService: Storage) {

    addIcons({
      trashOutline,
      bookmarkOutline
    });
  }

  async ionViewWillEnter(): Promise<void> {

    await this.loadSavedRecipes();
  }

  async loadSavedRecipes(): Promise<void> {

    const savedRecipes = await this.storageService.getSavedRecipes();

    this.meals.set(savedRecipes);
  }

  async removeRecipe(id: string): Promise<void> {

    await this.storageService.removeRecipe(id);

    await this.loadSavedRecipes();
  }
}