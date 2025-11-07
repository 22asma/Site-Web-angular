import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Header } from './shared/components/header/header';
import { Navbar } from './shared/components/navbar/navbar';
import { Footer } from './shared/components/footer/footer';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Home } from './layouts/home/home';
import { Homme } from './layouts/homme/homme';
import { EauDeToilette } from './layouts/homme/subcategories/eau-de-toilette/eau-de-toilette';
import { ExtraitParfum } from './layouts/homme/subcategories/extrait-parfum/extrait-parfum';
import { Deodorant } from './layouts/homme/subcategories/deodorant/deodorant';
import { ProductsPageComponent } from './shared/components/products-page-component/products-page-component';
import { Panier } from './private/panier/panier';
import { Connexion } from './private/connexion/connexion';

@NgModule({
  declarations: [
    App,
    Header,
    Navbar,
    Footer,
    Home,
    Homme,
    EauDeToilette,
    ExtraitParfum,
    Deodorant,
    ProductsPageComponent,
    Panier,
    Connexion
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
