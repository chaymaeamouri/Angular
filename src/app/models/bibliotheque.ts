export interface Livre {
  id: number;
  titre: string;
  auteur: string;
  prix: number;
  quantite: number;
}

export class Bibliotheque {
  private _livres: Livre[] = [];

  constructor(livres: readonly Livre[] = []) {
    this._livres = livres.map((l) => ({ ...l }));
  }

  get livres(): readonly Livre[] {
    return this._livres;
  }

  emprunter(livre: Livre): void {
    const existant = this._livres.find((l) => l.id === livre.id);
    if (existant) {
      existant.quantite += livre.quantite;
    } else {
      this._livres.push({ ...livre });
    }
  }

  reduire(id: number): void {
    const livre = this._livres.find((l) => l.id === id);
    if (!livre) return;
    livre.quantite -= 1;
    if (livre.quantite <= 0) this.retirer(id);
  }

  retirer(id: number): void {
    this._livres = this._livres.filter((l) => l.id !== id);
  }

  vider(): void {
    this._livres = [];
  }

  total(): number {
    const somme = this._livres.reduce((acc, l) => acc + l.prix * l.quantite, 0);
    return Math.round(somme * 100) / 100;
  }

  nombreLivres(): number {
    return this._livres.reduce((acc, l) => acc + l.quantite, 0);
  }

  nombreTitres(): number {
    return this._livres.length;
  }

  quantiteDe(id: number): number {
    return this._livres.find((l) => l.id === id)?.quantite ?? 0;
  }

  prixMoyen(): number {
    const n = this.nombreLivres();
    return n === 0 ? 0 : Math.round((this.total() / n) * 100) / 100;
  }

  livreLePlusCher(): Livre | undefined {
    return this._livres.reduce<Livre | undefined>(
      (max, l) => (!max || l.prix > max.prix ? l : max),
      undefined,
    );
  }

  estVide(): boolean {
    return this._livres.length === 0;
  }
}
