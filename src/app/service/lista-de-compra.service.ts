import { Item } from 'src/app/interfaces/iItem';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ListaDeCompraService {

  private listaDeCompra: Item[];

  constructor() {
  try {
    this.listaDeCompra = JSON.parse(localStorage.getItem('itens') || '[]');
  } catch {
    // Se tiver "undefined" ou algo inválido
    this.listaDeCompra = [];
    localStorage.setItem('itens', '[]');
  }
}

  getListaDeCompra(){
    return this.listaDeCompra;
  }

  CriarItem(nomeDoItem:string){
    const id = this.listaDeCompra.length + 1
    const item: Item = {
      id:id,
      nome: nomeDoItem,
      data: new Date().toLocaleString('pt-BR'),
      comprado: false
    }
    return item
  }

  AdicionarItemNaLista(nomeDoItem:string){
    const item = this.CriarItem(nomeDoItem)
    this.listaDeCompra.push(item);
    //this.atualizarLocalStorage();
  }

  editarItemDaLista(itemAntigo: Item, nomeEditadoDoItem:string){
    const itemEditado: Item = {
      id: itemAntigo.id,
      nome: nomeEditadoDoItem,
      data: itemAntigo.data,
      comprado: itemAntigo.comprado
    }
    const id = itemAntigo.id;
    this.listaDeCompra.splice(Number(id)-1, 1, itemEditado);
    //this.atualizarLocalStorage();
  }

  atualizarLocalStorage(){
    localStorage.setItem('itens',JSON.stringify(this.listaDeCompra))
  }
}
