
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProdutoService } from '../produto.service';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './produtos.html',
  styleUrls: ['./produtos.scss']
})
export class ProdutosComponent {
  produtos: any[] = [];
  novo = { nome: '', preco: 0 };

  constructor(private produtoService: ProdutoService) {
    this.carregar();
  }

  async carregar() {
    const { data, error } = await this.produtoService.listar();
    if (error) {
      console.error('Erro ao carregar produtos:', error);
    } else {
      this.produtos = (data || []).map(p => ({
        id: p.id,
        nome: p.Nome,
        preco: p.Preco
      }));
    }
  }

  async adicionar() {
    if (this.novo.nome.trim() === '') return;

    const produto = {
      Nome: this.novo.nome,
      Preco: Number(this.novo.preco) || 0
    };

    const { data, error } = await this.produtoService.criar(produto);

    if (error) {
      console.error('Erro ao criar produto:', error);
    } else {
      console.log('Produto criado:', data);
      this.novo = { nome: '', preco: 0 };
      this.carregar();
    }
  }

  async remover(id: number) {
    const { error } = await this.produtoService.deletar(id);
    if (error) console.error('Erro ao deletar produto:', error);
    else this.carregar();
  }
}
