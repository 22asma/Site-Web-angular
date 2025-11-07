import { Component, OnInit } from '@angular/core';

interface ProduitPanier {
  id: number;
  nom: string;
  marque: string;
  prix: number;
  quantite: number;
  image: string;
  taille: string;
}

@Component({
  selector: 'app-panier',
  standalone: false,
  templateUrl: './panier.html',
  styleUrl: './panier.css'
})
export class Panier implements OnInit {
  produits: ProduitPanier[] = [];
  codePromo: string = '';
  reduction: number = 0;
  fraisLivraison: number = 5.99;
  livraisonGratuite: boolean = false;

  ngOnInit() {
    // Charger les produits du panier depuis le localStorage ou un service
    this.chargerPanier();
  }

  chargerPanier() {
    // Exemple de produits (à remplacer par vos données réelles)
    this.produits = [
      {
        id: 1,
        nom: 'Sauvage',
        marque: 'Dior',
        prix: 89.99,
        quantite: 1,
        image: 'assets/images/black-opium.jpg',
        taille: '100ml'
      },
      {
        id: 2,
        nom: 'La Vie Est Belle',
        marque: 'Lancôme',
        prix: 94.50,
        quantite: 2,
        image: 'assets/images/goodgirl.jpg',
        taille: '75ml'
      }
    ];
  }

  get sousTotal(): number {
    return this.produits.reduce((total, produit) => 
      total + (produit.prix * produit.quantite), 0
    );
  }

  get montantReduction(): number {
    return this.sousTotal * (this.reduction / 100);
  }

  get totalFinal(): number {
    const frais = this.livraisonGratuite || this.sousTotal >= 100 ? 0 : this.fraisLivraison;
    return this.sousTotal - this.montantReduction + frais;
  }

  augmenterQuantite(produit: ProduitPanier) {
    produit.quantite++;
    this.sauvegarderPanier();
  }

  diminuerQuantite(produit: ProduitPanier) {
    if (produit.quantite > 1) {
      produit.quantite--;
      this.sauvegarderPanier();
    }
  }

  supprimerProduit(id: number) {
    this.produits = this.produits.filter(p => p.id !== id);
    this.sauvegarderPanier();
  }

  appliquerCodePromo() {
    // Logique de validation du code promo
    const codesValides: { [key: string]: number } = {
      'BIENVENUE10': 10,
      'PARFUM20': 20,
      'VIP15': 15
    };

    if (codesValides[this.codePromo.toUpperCase()]) {
      this.reduction = codesValides[this.codePromo.toUpperCase()];
      alert(`Code promo appliqué ! ${this.reduction}% de réduction`);
    } else if (this.codePromo) {
      alert('Code promo invalide');
      this.reduction = 0;
    }
  }

  viderPanier() {
    if (confirm('Êtes-vous sûr de vouloir vider le panier ?')) {
      this.produits = [];
      this.reduction = 0;
      this.codePromo = '';
      this.sauvegarderPanier();
    }
  }

  validerCommande() {
    if (this.produits.length === 0) {
      alert('Votre panier est vide');
      return;
    }
    // Redirection vers la page de paiement
    console.log('Redirection vers le paiement...');
  }

  continuerAchats() {
    // Navigation vers la boutique
    console.log('Retour à la boutique...');
  }

  private sauvegarderPanier() {
    // Sauvegarder dans localStorage ou appeler un service
    localStorage.setItem('panier', JSON.stringify(this.produits));
  }
}