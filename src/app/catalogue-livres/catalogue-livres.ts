import { Component, output, signal } from '@angular/core';
import { Livre } from '../models/bibliotheque';

export interface LivreCatalogue extends Omit<Livre, 'quantite'> {
  emoji: string;
}

@Component({
  selector: 'app-catalogue-livres',
  imports: [],
  templateUrl: './catalogue-livres.html',
  styleUrl: './catalogue-livres.css',
})
export class CatalogueLivres {
  livresDisponibles = signal<LivreCatalogue[]>([
    { id: 1, titre: 'Python Avancé', auteur: 'Alice Bernard', prix: 32, emoji: '🐍' },
    { id: 2, titre: 'Angular Moderne', auteur: 'Bob Leclerc', prix: 48, emoji: '⚡' },
    { id: 3, titre: 'TypeScript Pro', auteur: 'Claire Dupuis', prix: 40, emoji: '🔷' },
    { id: 4, titre: 'Node.js en pratique', auteur: 'David Moreau', prix: 35, emoji: '🟢' },
    { id: 5, titre: 'SQL pour développeurs', auteur: 'Emma Roussel', prix: 28, emoji: '🗄️' },
    { id: 6, titre: 'Docker & DevOps', auteur: 'Fabien Petit', prix: 55, emoji: '🐳' },
  ]);

  ajouterEmprunt = output<Livre>();

  emprunter(livre: LivreCatalogue) {
    this.ajouterEmprunt.emit({
      id: livre.id,
      titre: livre.titre,
      auteur: livre.auteur,
      prix: livre.prix,
      quantite: 1,
    });
  }

  formatPrix(valeur: number): string {
    return valeur.toFixed(2) + ' €';
  }
}
