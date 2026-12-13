import { Component, signal, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TarefaService, Tarefa } from '../../services/tarefa';

@Component({
  selector: 'app-tarefas',
  imports: [RouterLink, FormsModule],
  templateUrl: './tarefas.html',
  styleUrl: './tarefas.css',
})
export class Tarefas implements OnInit {
  private tarefaService = inject(TarefaService);

  tarefas = signal<Tarefa[]>([]);
  novaTarefa = signal('');

  ngOnInit() {
    this.listarTarefas();
  }

  listarTarefas() {
    this.tarefaService.listar().subscribe({
      next: (dados) => this.tarefas.set(dados),
      error: (erro) => console.error('Erro ao buscar tarefas:', erro)
    });
  }

  adicionarTarefa() {
    const nome = this.novaTarefa().trim();

    if (!nome) return;

    this.tarefaService.adicionar(nome).subscribe({
      next: () => {
        this.novaTarefa.set('');
        this.listarTarefas();
      },
      error: (erro) => console.error('Erro ao adicionar tarefa:', erro)
    });
  }

  excluirTarefa(id: number) {
    this.tarefaService.excluir(id).subscribe({
      next: () => this.listarTarefas(),
      error: (erro) => console.error('Erro ao excluir tarefa:', erro)
    });
  }
}
