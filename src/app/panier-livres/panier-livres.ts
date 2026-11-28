import { Component, computed, model, signal } from '@angular/core';
import { Bibliotheque, Livre } from '../models/bibliotheque';

@Component({
  selector: 'app-panier-livres',
  standalone: true,
  imports: [],
  templateUrl: './panier-livres.html',
  styleUrl: './panier-livres.css',
})
export class PanierLivres {
  bibliotheque = model.required<Bibliotheque>();

  nouveauTitre = signal('');
  nouvelAuteur = signal('');
  nouveauPrix = signal('');
  nouvelleQuantite = signal('1');

  peutAjouter = computed(
    () =>
      this.nouveauTitre().trim() !== '' &&
      this.nouvelAuteur().trim() !== '' &&
      Number(this.nouveauPrix()) > 0,
  );

  ajouter() {
    if (!this.peutAjouter()) {
      return;
    }

    const livre: Livre = {
      id: this.prochainId(),
      titre: this.nouveauTitre().trim(),
      auteur: this.nouvelAuteur().trim(),
      prix: Number(this.nouveauPrix()),
      quantite: Math.max(1, Math.floor(Number(this.nouvelleQuantite()) || 1)),
    };

    this.modifier((biblio) => biblio.emprunter(livre));

    this.nouveauTitre.set('');
    this.nouvelAuteur.set('');
    this.nouveauPrix.set('');
    this.nouvelleQuantite.set('1');
  }

  augmenter(id: number) {
    this.modifier((biblio) => {
      const livre = biblio.livres.find((l) => l.id === id);
      if (livre) {
        biblio.emprunter({ ...livre, quantite: 1 });
      }
    });
  }

  diminuer(id: number) {
    this.modifier((biblio) => biblio.reduire(id));
  }

  retirer(id: number) {
    this.modifier((biblio) => biblio.retirer(id));
  }

  vider() {
    this.modifier((biblio) => biblio.vider());
  }

  formatPrix(valeur: number): string {
    return valeur.toFixed(2) + ' €';
  }

  private prochainId(): number {
    return Math.max(0, ...this.bibliotheque().livres.map((l) => l.id)) + 1;
  }

  private modifier(action: (biblio: Bibliotheque) => void) {
    const copie = new Bibliotheque(this.bibliotheque().livres);
    action(copie);
    this.bibliotheque.set(copie);
  }
}
