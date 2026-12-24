import '@angular/compiler';
import { describe, it, beforeEach, expect } from 'vitest';
import { EmpruntService } from './emprunt.service';

describe('EmpruntService', () => {
  let service: EmpruntService;

  beforeEach(() => {
    service = new EmpruntService();
  });

  it('demarre avec une liste vide', () => {
    expect(service.demandes().length).toBe(0);
  });

  it('ajoute une demande valide', () => {
    service.ajouterDemande('Chaymae', 'chaymae@example.com', 'Angular Moderne');
    expect(service.demandes().length).toBe(1);
    expect(service.demandes()[0].nom).toBe('Chaymae');
    expect(service.demandes()[0].livre).toBe('Angular Moderne');
  });

  it('ignore une demande avec un champ vide', () => {
    service.ajouterDemande('', 'chaymae@example.com', 'Angular Moderne');
    expect(service.demandes().length).toBe(0);
  });

  it('supprime une demande par id', () => {
    service.ajouterDemande('Chaymae', 'chaymae@example.com', 'Python Avancé');
    const id = service.demandes()[0].id;
    service.supprimerDemande(id);
    expect(service.demandes().length).toBe(0);
  });

  it('vide toutes les demandes', () => {
    service.ajouterDemande('Chaymae', 'chaymae@example.com', 'Python Avancé');
    service.vider();
    expect(service.demandes().length).toBe(0);
  });
});
