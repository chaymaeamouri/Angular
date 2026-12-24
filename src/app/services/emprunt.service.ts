import { Injectable, signal } from '@angular/core';

export interface DemandeReservation {
  id: number;
  nom: string;
  email: string;
  livre: string;
  date: string;
}

@Injectable({
  providedIn: 'root',
})
export class EmpruntService {
  private _demandes = signal<DemandeReservation[]>([]);
  readonly demandes = this._demandes.asReadonly();

  ajouterDemande(nom: string, email: string, livre: string): void {
    const nomNettoye = nom.trim();
    const emailNettoye = email.trim();
    const livreNettoye = livre.trim();

    if (!nomNettoye || !emailNettoye || !livreNettoye) {
      return;
    }

    const nouvelle: DemandeReservation = {
      id: Date.now(),
      nom: nomNettoye,
      email: emailNettoye,
      livre: livreNettoye,
      date: new Date().toLocaleDateString('fr-FR'),
    };

    this._demandes.update((liste) => [nouvelle, ...liste]);
  }

  supprimerDemande(id: number): void {
    this._demandes.update((liste) => liste.filter((d) => d.id !== id));
  }

  vider(): void {
    this._demandes.set([]);
  }
}
