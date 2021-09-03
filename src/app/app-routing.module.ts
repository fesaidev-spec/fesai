import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Error404Component } from './components/includes/error404/error404.component';
import { FesaiComponent } from './pages/fesai/fesai.component';
import { ModalSinalComponent } from './components/includes/modal-sinal/modal-sinal.component';
import { HomeComponent } from './pages/home/home.component';
import { ManutencaoComponent } from './components/includes/manutencao/manutencao.component';

const routes: Routes = [
  { path: '', redirectTo: 'manutencao', pathMatch: 'full' },
  { path: 'manutencao', component: ManutencaoComponent},
  { path: 'home', component: HomeComponent },
  { path: 'sobre', component: FesaiComponent },
  { path: 'contato', component: FesaiComponent },
  { path: 'modal/:id', component: ModalSinalComponent, pathMatch: 'full' },
  { path: '**', component: Error404Component }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
