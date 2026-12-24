import { Component, computed, model, signal } from '@angular/core';
import { EmpruntService } from '../services/emprunt.service';

@Component({
  selector: 'app-reservation-form',
  standalone: true,
  imports: [],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm {
  nom = model('');
  email = signal('');
  livreSouhaite = signal('');
  confirmation = signal('');

  estValide = computed(
    () =>
      this.nom().trim().length >= 2 &&
      this.email().includes('@') &&
      this.livreSouhaite().trim() !== '',
  );

  constructor(public empruntService: EmpruntService) {}

  soumettre(): void {
    if (!this.estValide()) {
      return;
    }

    this.empruntService.ajouterDemande(
      this.nom(),
      this.email(),
      this.livreSouhaite(),
    );

    this.confirmation.set(
      `Réservation enregistrée pour ${this.nom().trim()} (${this.livreSouhaite().trim()}).`,
    );

    this.nom.set('');
    this.email.set('');
    this.livreSouhaite.set('');
  }
}
