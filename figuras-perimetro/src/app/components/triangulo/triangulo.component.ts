import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DecimalPipe,NgIf } from '@angular/common';

import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, DecimalPipe, NgIf],
})
export class TrianguloComponent {
  ladoA: number | null = null;
  ladoB: number | null = null;
  ladoC: number | null = null;

  perimetro: number | null = null;

  calcular(): void {
    if (
      this.ladoA === null || this.ladoB === null || this.ladoC === null ||
      this.ladoA <= 0 || this.ladoB <= 0 || this.ladoC <= 0
    ) {
      this.perimetro = null;
      return;
    }

    const t = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC);
    this.perimetro = t.calcularPerimetro();
  }
}

