import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Sinal } from '../models/sinal';

@Injectable({ providedIn: 'root' })
export class APIService {
  private cache?: Promise<Sinal[]>;
  constructor(private http: HttpClient) {}

  private carregar(): Promise<Sinal[]> {
    if (!this.cache) {
      this.cache = this.http.get<Sinal[]>('assets/sinais.json').toPromise()
        .catch(error => { this.cache = undefined; throw error; });
    }
    return this.cache;
  }

  async ListSinals(): Promise<{ items: Sinal[] }> {
    return { items: [...await this.carregar()] };
  }

  async GetSinal(id: string): Promise<Sinal | undefined> {
    return (await this.carregar()).find(sinal => sinal.id === id);
  }
}
