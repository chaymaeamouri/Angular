import '@angular/compiler';
import { describe, it, beforeEach, expect } from 'vitest';
import { Bibliotheque, Livre } from './bibliotheque';

describe('Bibliotheque', () => {
  let biblio: Bibliotheque;
  const python: Livre = { id: 1, titre: 'Python pro', auteur: 'Dupont', prix: 30, quantite: 1 };
  const angular: Livre = { id: 2, titre: 'Angular avancé', auteur: 'Martin', prix: 45, quantite: 2 };

  beforeEach(() => {
    biblio = new Bibliotheque([python, angular]);
  });

  it('initialise avec les livres fournis', () => {
    expect(biblio.livres.length).toBe(2);
  });

  it('calcule le nombre total de livres', () => {
    expect(biblio.nombreLivres()).toBe(3);
  });

  it('calcule le nombre de titres', () => {
    expect(biblio.nombreTitres()).toBe(2);
  });

  it('calcule le total', () => {
    expect(biblio.total()).toBe(30 * 1 + 45 * 2);
  });

  it('emprunte un nouveau livre', () => {
    const rust: Livre = { id: 3, titre: 'Rust', auteur: 'Doe', prix: 50, quantite: 1 };
    biblio.emprunter(rust);
    expect(biblio.nombreTitres()).toBe(3);
  });

  it('augmente la quantite si le livre existe deja', () => {
    biblio.emprunter({ ...python, quantite: 2 });
    expect(biblio.quantiteDe(python.id)).toBe(3);
  });

  it('reduit la quantite de 1', () => {
    biblio.reduire(angular.id);
    expect(biblio.quantiteDe(angular.id)).toBe(1);
  });

  it('retire le livre quand la quantite tombe a 0', () => {
    biblio.reduire(python.id);
    expect(biblio.quantiteDe(python.id)).toBe(0);
    expect(biblio.nombreTitres()).toBe(1);
  });

  it('retire un livre par id', () => {
    biblio.retirer(python.id);
    expect(biblio.nombreTitres()).toBe(1);
  });

  it('vide la bibliotheque', () => {
    biblio.vider();
    expect(biblio.estVide()).toBe(true);
  });

  it('calcule le prix moyen', () => {
    expect(biblio.prixMoyen()).toBe(Math.round((120 / 3) * 100) / 100);
  });

  it('trouve le livre le plus cher', () => {
    expect(biblio.livreLePlusCher()?.titre).toBe('Angular avancé');
  });

  it('retourne undefined si vide pour livreLePlusCher', () => {
    biblio.vider();
    expect(biblio.livreLePlusCher()).toBeUndefined();
  });

  it('estVide retourne false si non vide', () => {
    expect(biblio.estVide()).toBe(false);
  });
});
