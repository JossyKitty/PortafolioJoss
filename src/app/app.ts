import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header, IHeaderLink, ScrollToTop } from 'josslib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, ScrollToTop],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  pages:IHeaderLink[] = [
    {
      label: "Inicio",
      link: "/landing"
    },
    {
      label: "Acerca de mí",
      link: "/acerca-de-mi"
    },
    {
      label: "Portafolio",
      link: "/portafolio"
    },
    {
      label: "Contacto",
      link: "/contacto"
    }
  ]
}
