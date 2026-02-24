import { Component, OnInit } from '@angular/core';
import { Produto } from '../produto';
import { ProdutoService } from '../produtos';

@Component({
  selector: 'app-lista-produto',
  standalone: false,
  templateUrl: './lista-produto.html',
  styles: ``,
})
export class ListaProduto implements OnInit {

  constructor(private produtoService: ProdutoService) {}

  public produtos: Produto[];

  ngOnInit() {
    this.produtoService.obterProdutos()
      .subscribe(
        produtos => {
          this.produtos = produtos;
          console.log(produtos);
        },
        error => console.log(error)
      );
  }

}
