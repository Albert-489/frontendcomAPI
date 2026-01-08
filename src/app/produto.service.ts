import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto } from './models/Produto.model';

@Injectable({
  providedIn: 'root'
})

export class ProdutoService {

  private url = "http://localhost:3000/produtos";
  
  constructor(private _httpClient: HttpClient) { }

  getProduto(id:any): Observable<Produto> {
    const urlAtualizar = `${this.url}?id=${id}`;
    return this._httpClient.get<Produto>(urlAtualizar);
  }

  getProdutos(): Observable<Produto[]> {
    return this._httpClient.get<Produto[]>(this.url);
  }

  cadastrarProduto(produto: Produto): Observable<Produto[]> {
    return this._httpClient.post<Produto[]>(this.url, produto);
  }

  atualizarProduto(id: any, produto: Produto): Observable<Produto[]> {
    const urlAtualizar = `${this.url}/${id}`;
    return this._httpClient.put<Produto[]>(urlAtualizar, produto);
  }
  removerProduto(id: any): Observable<Produto[]> {
    const urlDeletar = `${this.url}/${id}`;
    return this._httpClient.delete<Produto[]>(urlDeletar);
  }

  obterProximoId(): Observable<number> {
    return new Observable(observer => {
      this.getProdutos().subscribe(
        (produtos: Produto[]) => {
          if (produtos && produtos.length > 0) {
            const maxId = Math.max(...produtos.map(p => p.id));
            observer.next(maxId + 1);
          } else {
            observer.next(1);
          }
          observer.complete();
        },
        (err) => observer.error(err)
      );
    });
  }
}
