import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export class NotFound {
  @ViewChild("boleto") boletoRef: ElementRef<SVGGElement>|undefined;
  router = inject(Router);

  redirect() {
    if (this.boletoRef) {
      this.boletoRef.nativeElement.classList.add("not-found__boleto--anim")
    }
    setTimeout(() => {
      this.router.navigateByUrl("/landing")
    },500)
  }
}
