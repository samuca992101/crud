// src/app/produto.service.ts
import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';

@Injectable({ providedIn: 'root' })
export class ProdutoService {
  constructor(private supabase: SupabaseService) {}

  listar() {
    return this.supabase.getClient().from('produtos').select('*').order('id', { ascending: true });
  }

  criar(produto: any) {
    return this.supabase.getClient().from('produtos').insert([produto]);
  }

  deletar(id: number) {
    return this.supabase.getClient().from('produtos').delete().eq('id', id);
  }
}
