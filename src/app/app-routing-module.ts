import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './layouts/home/home';
import { Homme } from './layouts/homme/homme';
import { EauDeToilette } from './layouts/homme/subcategories/eau-de-toilette/eau-de-toilette';
import { ExtraitParfum } from './layouts/homme/subcategories/extrait-parfum/extrait-parfum';
import { Deodorant } from './layouts/homme/subcategories/deodorant/deodorant';
import { Panier } from './private/panier/panier';
import { Connexion } from './private/connexion/connexion';

const routes: Routes = [
  { path: '', component: Home }, // Route par défaut pour l'accueil
  { path: 'accueil', component: Home },
  {
    path: 'homme',
    component: Homme,
    children: [
      { path: 'eau-de-toilette', component: EauDeToilette },
      { path: 'extrait-parfum', component: ExtraitParfum },
      { path: 'deodorant', component: Deodorant },
    ],
  },
  { path: 'panier', component: Panier },
  { path: 'connexion', component: Connexion },
  { path: '**', redirectTo: '' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
