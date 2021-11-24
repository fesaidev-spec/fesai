import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Error404Component } from './components/includes/error404/error404.component';
import { FesaiComponent } from './pages/fesai/fesai.component';
import { ModalSinalComponent } from './components/includes/modal-sinal/modal-sinal.component';
import { HomeComponent } from './pages/home/home.component';
import { ShareComponent } from './components/includes/share/share.component';
import { ErrorGeralComponent } from './components/includes/error-geral/error-geral.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'sobre', component: FesaiComponent },
  { path: 'contato', component: FesaiComponent },
  { path: 'share', component: ShareComponent },
  { path: 'modal/:id', component: ModalSinalComponent, pathMatch: 'full' },
  { path: '**', component: Error404Component },
  { path: 'erro-geral', component: ErrorGeralComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
