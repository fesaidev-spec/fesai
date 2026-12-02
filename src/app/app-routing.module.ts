import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Error404Component } from './components/includes/error404/error404.component';
import { FesaiComponent } from './pages/fesai/fesai.component';
import { ModalSinalComponent } from './components/includes/modal-sinal/modal-sinal.component';
import { HomeComponent } from './pages/home/home.component';
import { Error401Component } from './components/includes/error401/error401.component';

const routes: Routes = [
  { path: 'home', redirectTo: '', pathMatch: 'full' },
  { path: '', component: HomeComponent },
  { path: 'sobre', component: FesaiComponent },
  { path: 'contato', component: FesaiComponent },
  { path: 'modal/:id', component: ModalSinalComponent, pathMatch: 'full' },
  { path: '404', component: Error404Component },
  { path: 'error401', component: Error401Component },
  { path: '**', redirectTo: '/404'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
