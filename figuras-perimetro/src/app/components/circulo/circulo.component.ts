import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DecimalPipe, NgIf } from '@angular/common';

import { Circulo } from '../../models/circulo';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, DecimalPipe, NgIf],
})
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;
  calculado = false;

  onRadioChange(value: string | null | undefined) {
    this.radio = value && value.trim() !== '' ? Number(value) : null;
    this.calculado = false;
  }

  calcular(): void {
    this.calculado = true;

    if (this.radio === null || isNaN(this.radio) || this.radio <= 0) {
      this.perimetro = null;
      return;
    }

    const c = new Circulo(this.radio);
    this.perimetro = c.calcularPerimetro();
  }
}


