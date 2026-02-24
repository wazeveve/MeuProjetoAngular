import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
registerLocaleData(localePt);


import { App } from './app';
import { Menu } from './navegacao/menu/menu';
import { Home } from './navegacao/home/home';
import { Footer } from './navegacao/footer/footer';
import { Sobre } from './institucional/sobre/sobre';
import { Contato } from './institucional/contato/contato';
import { rootRouterConfig } from './app.routes';
import { DataBinding } from './demos/data-binding/data-binding';
import { ProdutoService } from './produtos/produtos';
import { ListaProduto } from './produtos/lista-produto/lista-produto';

@NgModule({
  declarations: [
    App,
    Menu,
    Home,
    Footer,
    Sobre,
    Contato,
    DataBinding,
    ListaProduto
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    [RouterModule.forRoot(rootRouterConfig)]
  ],
  providers: [
    ProdutoService,
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
