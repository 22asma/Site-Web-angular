import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: false,
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
   newsletterEmail: string = '';
  isSubscribed: boolean = false;
  currentYear: number = new Date().getFullYear();

  constructor() { }

  onNewsletterSubmit(): void {
    if (this.isValidEmail(this.newsletterEmail)) {
      console.log('Inscription newsletter:', this.newsletterEmail);
      // Implémentez votre logique d'inscription newsletter ici
      this.isSubscribed = true;
      
      // Réinitialiser après 3 secondes pour la démo
      setTimeout(() => {
        this.isSubscribed = false;
        this.newsletterEmail = '';
      }, 3000);
    } else {
      alert('Veuillez entrer une adresse email valide');
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  navigateToQuickLink(link: string): void {
    console.log('Navigation vers:', link);
    // Implémentez votre logique de navigation ici
    switch(link) {
      case 'catalogue':
        // Naviguer vers le catalogue
        break;
      case 'offres':
        // Naviguer vers les offres
        break;
      case 'contact':
        // Naviguer vers la page contact
        break;
      case 'faq':
        // Naviguer vers la FAQ
        break;
    }
  }

  openSocialMedia(platform: string): void {
    console.log('Ouverture réseau social:', platform);
    // Implémentez l'ouverture des réseaux sociaux
    const urls: { [key: string]: string } = {
      facebook: 'https://facebook.com/votre-page',
      instagram: 'https://instagram.com/votre-compte',
      tiktok: 'https://tiktok.com/@votre-compte'
    };
    
    if (urls[platform]) {
      window.open(urls[platform], '_blank');
    }
  }

  navigateToLegal(page: string): void {
    console.log('Navigation vers page légale:', page);
    // Implémentez votre logique de navigation vers les pages légales
    switch(page) {
      case 'mentions':
        // Naviguer vers mentions légales
        break;
      case 'cgv':
        // Naviguer vers CGV
        break;
      case 'confidentialite':
        // Naviguer vers politique de confidentialité
        break;
      case 'cookies':
        // Naviguer vers politique cookies
        break;
    }
  }

}
