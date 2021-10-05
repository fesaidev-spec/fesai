import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// Amplify UI
import { AmplifyUIAngularModule } from '@aws-amplify/ui-angular';
// Pages
import { HomeComponent } from './pages/home/home.component';
import { FesaiComponent } from './pages/fesai/fesai.component';
// Laytous
import { HeaderComponent } from './components/layouts/header/header.component';
import { FooterComponent } from './components/layouts/footer/footer.component';
// Components
import { AboutComponent } from './components/includes/about/about.component';
import { CardSinaisComponent } from './components/includes/card-sinais/card-sinais.component';
import { ModalSinalComponent } from './components/includes/modal-sinal/modal-sinal.component';
import { ContactComponent } from './components/includes/contact/contact.component';
import { SearchComponent } from './components/includes/search/search.component';
import { AlertComponent } from './components/includes/alert/alert.component';
import { SpinnerComponent } from './components/includes/spinner/spinner.component';
import { Error404Component } from './components/includes/error404/error404.component';
import { TypewriterComponent } from './components/includes/typewriter/typewriter.component';
import { JumbotronComponent } from './components/includes/jumbotron/jumbotron.component';
import { ErrorGeralComponent } from './components/includes/error-geral/error-geral.component';
import { ShareComponent } from './components/includes/share/share.component';
import { ClipboardModule } from 'ngx-clipboard';

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent,
    HomeComponent,
    CardSinaisComponent,
    ModalSinalComponent,
    AboutComponent,
    ContactComponent,
    AlertComponent,
    SearchComponent,
    Error404Component,
    SpinnerComponent,
    FesaiComponent,
    HeaderComponent,
    TypewriterComponent,
    JumbotronComponent,
    ErrorGeralComponent,
    ShareComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AmplifyUIAngularModule,
    HttpClientModule,
    FormsModule,
    ClipboardModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
