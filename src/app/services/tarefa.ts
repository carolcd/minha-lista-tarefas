import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SUPABASE_URL, SUPABASE_KEY } from '../supabase.config';

export interface Tarefa {
  id: number;
  nome: string;
  created_at?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private http = inject(HttpClient);

  private url = `${SUPABASE_URL}/rest/v1/tarefas`;

  private headers = new HttpHeaders({
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json'
  });

  listar() {
    return this.http.get<Tarefa[]>(
      `${this.url}?select=*&order=id.desc`,
      { headers: this.headers }
    );
  }

  adicionar(nome: string) {
    return this.http.post<Tarefa[]>(
      this.url,
      { nome },
      {
        headers: this.headers.set('Prefer', 'return=representation')
      }
    );
  }

  excluir(id: number) {
    return this.http.delete(
      `${this.url}?id=eq.${id}`,
      { headers: this.headers }
    );
  }
}
