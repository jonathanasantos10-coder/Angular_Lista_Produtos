import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lisa-produtos',
  imports: [FormsModule],
  templateUrl: './lisa-produtos.html',
  styleUrl: './lisa-produtos.css',
})
export class LisaProdutos {
  descricao_produto: string = ''
  valor_unitario: number = gi0.0

  addItem(){
    console.log(this.descricao_produto , '<->', this.valor_unitario)
  }
}
