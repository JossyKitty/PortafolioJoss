import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  inject,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface INubeInfo {
  id: string;
  top: number;
  scale: number;
}

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.html',
  imports: [CommonModule],
  styleUrl: './not-found.scss',
})
export class NotFound implements AfterViewInit {
  @ViewChild('boleto') boletoRef: ElementRef<SVGGElement> | undefined;
  router = inject(Router);
  cdr = inject(ChangeDetectorRef);
  nubes: INubeInfo[] = [];

  ngAfterViewInit(): void {
    setInterval(() => {
      if (Math.random() > 0.4) {
        const id = Date.now().toString();
        const newNube: INubeInfo = {
          id: id,
          top: 100 * Math.random(),
          scale: Math.max(0.5, Math.random())
        };
        this.nubes.push(newNube);
        this.cdr.detectChanges();
        setTimeout(() => {
          const index = this.nubes.findIndex((nube) => nube.id === id);
          this.nubes.splice(index, 1);
        }, 20000);
      }
    }, 2000);
  }

  redirect() {
    if (this.boletoRef) {
      this.boletoRef.nativeElement.classList.add('not-found__boleto--anim');
    }
    setTimeout(() => {
      this.router.navigateByUrl('/landing');
    }, 500);
  }
}
