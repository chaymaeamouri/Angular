import '@angular/compiler';
import { describe, it, beforeEach, expect } from 'vitest';
import { Librairie } from './librairie';

describe('Librairie Component', () => {
  let librairie: Librairie;

  beforeEach(() => {
    librairie = new Librairie();
  });

  it('initialise la bibliotheque avec 2 titres', () => {
    expect(librairie.bibliotheque().nombreTitres()).toBe(2);
  });

  it('ajoute un livre via emprunterLivre()', () => {
    librairie.emprunterLivre({
      id: 3,
      titre: 'TypeScript Pro',
      auteur: 'Claire Dupuis',
      prix: 40,
      quantite: 1,
    });
    expect(librairie.bibliotheque().nombreTitres()).toBe(3);
  });

  it('incremente la quantite si le livre est deja present', () => {
    librairie.emprunterLivre({
      id: 1,
      titre: 'Python Avancé',
      auteur: 'Alice Bernard',
      prix: 32,
      quantite: 1,
    });
    expect(librairie.bibliotheque().quantiteDe(1)).toBe(2);
  });
});
