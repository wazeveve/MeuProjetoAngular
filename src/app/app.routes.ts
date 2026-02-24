import { Routes } from "@angular/router";
import { Home } from "./navegacao/home/home";
import { Contato } from "./institucional/contato/contato";
import { Sobre } from "./institucional/sobre/sobre";
import { DataBinding } from "./demos/data-binding/data-binding";
import { ListaProduto } from "./produtos/lista-produto/lista-produto";

export const rootRouterConfig: Routes = [
    { path: '', redirectTo: '/home', pathMatch: 'full'},
    { path: 'home', component: Home},
    { path: 'contato', component: Contato},
    { path: 'sobre', component: Sobre},
    { path: 'feature-data-binding', component: DataBinding},
    { path: 'produtos', component: ListaProduto},
    { path: 'produto-detalhe/:id', component: ListaProduto}
];