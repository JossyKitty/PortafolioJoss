import { Component, OnInit } from '@angular/core';
import { ISectionHeader, SectionScroller } from 'josslib';

@Component({
  selector: 'app-acerca-de',
  imports: [SectionScroller],
  templateUrl: './acerca-de.html',
  styleUrl: './acerca-de.scss',
})
export class AcercaDe implements OnInit {
  ngOnInit(): void {
    this.getAge();
  }

  bitrhday: Date = new Date(2000, 6, 28);
  today: Date = new Date(Date.now());
  age: number = 26;
  isBirthday: boolean = false;

  getAge() {
    //Comparar años
    this.age = this.today.getFullYear() - this.bitrhday.getFullYear() - 1;
    //Revisar mes para ver si ya cumplí :3
    if (this.today.getMonth() === this.bitrhday.getMonth()) {
      //Revisar día
      if (this.today.getDate() >= this.bitrhday.getDate()) {
        this.age++;
        if (this.today.getDate() === this.bitrhday.getDate()) {
          this.isBirthday = true;
          this.celebrate();
        }
      }
    }
    if (this.today.getMonth() > this.bitrhday.getMonth()) {
      this.age++;
    }
  }

  celebrate() {
    const cantidad:number = Math.max(Math.ceil(Math.random() * 30),10);
    for (let confettiIndex = 0; confettiIndex < cantidad; confettiIndex++) {
      this.generateConfetti();
    }
  }

  generateConfetti() {
    const confetti: HTMLDivElement = document.createElement('div');
    const red: number = Math.floor(Math.random() * 255);
    const green: number = Math.floor(Math.random() * 255);
    const blue: number = Math.floor(Math.random() * 255);
    confetti.style.backgroundColor = 'rgb(' + red + ',' + green + ',' + blue + ')';
    confetti.style.width = Math.max((Number(Math.random().toFixed(2)) * 3),1) + 'em';
    const finalBottom: string = '-' + (Math.floor(Math.random() * 30) +20 )+ 'vh';
    let finalHorizontal: string = (Math.floor(Math.random() * 30) + 10) + 'vw';
    if (Math.random() > 0.5) {
      confetti.className = 'confetti confetti--left';
    } else {
      confetti.className = 'confetti confetti--right';
      finalHorizontal = '-' + finalHorizontal;
    }
    confetti.style.transform = 'translate(' + finalHorizontal + ',' + finalBottom + ')';
    document.body.appendChild(confetti);
  }

  tabs: ISectionHeader[] = [
    {
      label: 'Estudios',
      itemID: 'estudios',
      imgSrc: ['ico_estudios.webp'],
    },
    {
      label: 'Trabajo',
      itemID: 'trabajo',
      imgSrc: ['ico_trabajo.webp'],
    },
    {
      label: 'Habilidades',
      itemID: 'habilidades',
      imgSrc: ['ico_habilidades.webp'],
    },
    {
      label: 'CV',
      itemID: 'cv',
      imgSrc: ['ico_cv.webp'],
    },
  ];
}
