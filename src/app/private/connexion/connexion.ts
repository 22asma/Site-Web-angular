import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-connexion',
  standalone: false,
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  @Input() isOpen: boolean = false;
  @Output() close = new EventEmitter<void>();

  isLoginMode = true;

  switchMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  closeModal() {
    this.close.emit();
  }

  onSubmit() {
    if (this.isLoginMode) {
      // Logique de connexion
      console.log('Tentative de connexion');
      // Après connexion réussie :
      // this.closeModal();
    } else {
      // Logique d'inscription
      console.log('Tentative d\'inscription');
      // Après inscription réussie :
      // this.closeModal();
    }
  }

  // Empêcher la propagation du clic dans le modal
  onModalClick(event: Event) {
    event.stopPropagation();
  }
}