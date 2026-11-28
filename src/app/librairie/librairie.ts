import { Component, signal } from '@angular/core';
import { CatalogueLivres } from '../catalogue-livres/catalogue-livres';
import { PanierLivres } from '../panier-livres/panier-livres';
import { Bibliotheque, Livre } from '../models/bibliotheque';

@Component({
  selector: 'app-librairie',
  standalone: true,
  imports: [CatalogueLivres, PanierLivres],
  templateUrl: './librairie.html',
  styleUrl: './librairie.css',
})
export class Librairie {
  bibliotheque = signal(
    new Bibliotheque([
      { id: 1, titre: 'Python Avancé', auteur: 'Alice Bernard', prix: 32, quantite: 1 },
      { id: 2, titre: 'Angular Moderne', auteur: 'Bob Leclerc', prix: 48, quantite: 2 },
    ]),
  );

  emprunterLivre(livre: Livre) {
    const copie = new Bibliotheque(this.bibliotheque().livres);
    copie.emprunter({ ...livre, quantite: 1 });
    this.bibliotheque.set(copie);
  }
}
