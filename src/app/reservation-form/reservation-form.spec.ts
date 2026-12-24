import '@angular/compiler';
import { Injector, runInInjectionContext } from '@angular/core';
import { describe, it, beforeEach, expect } from 'vitest';
import { ReservationForm } from './reservation-form';
import { EmpruntService } from '../services/emprunt.service';

describe('ReservationForm Component', () => {
  let service: EmpruntService;
  let form: ReservationForm;

  beforeEach(() => {
    service = new EmpruntService();
    const injector = Injector.create({ providers: [] });
    form = runInInjectionContext(injector, () => new ReservationForm(service));
  });

  it('est invalide par defaut', () => {
    expect(form.estValide()).toBe(false);
  });

  it('devient valide quand nom, email et livre sont remplis', () => {
    form.nom.set('Chaymae');
    form.email.set('chaymae@example.com');
    form.livreSouhaite.set('TypeScript Pro');
    expect(form.estValide()).toBe(true);
  });

  it('enregistre la demande dans EmpruntService et reinitialise les champs', () => {
    form.nom.set('Chaymae');
    form.email.set('chaymae@example.com');
    form.livreSouhaite.set('TypeScript Pro');

    form.soumettre();

    expect(service.demandes().length).toBe(1);
    expect(form.nom()).toBe('');
    expect(form.email()).toBe('');
    expect(form.livreSouhaite()).toBe('');
    expect(form.confirmation()).toContain('Chaymae');
  });
});
