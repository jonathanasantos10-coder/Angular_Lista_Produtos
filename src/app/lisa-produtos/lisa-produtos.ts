import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Item } from './item';

@Component({
  selector: 'app-lisa-produtos',
  imports: [FormsModule],
  templateUrl: './lisa-produtos.html',
  styleUrl: './lisa-produtos.css',
})
export class LisaProdutos {
  descricao_produto: string = ''
  valor_unitario: number = 0.0
  listaItens : Item[] = []
  status : boolean = false

  addItem(){
   /* let item = new Item(this.descricao_produto, this.valor_unitario)
  instanciando uma classe com os parametros do contrsuctor */


  // instaciando uma classe sem construtor
  let item = new Item()
  item.idProduto = this.listaItens.length + 1
  item.descricaoProduto = this.descricao_produto
  item.valorUnitario = this.valor_unitario
  item.status_item = this.status 
  this.listaItens.push(item)

   
  // limpando input apos pushar
  this.descricao_produto = ''
  this.valor_unitario = 0
}

limpar(){
  this.listaItens.length = 0
}

Boolean(){
  this.status = true
}
}
