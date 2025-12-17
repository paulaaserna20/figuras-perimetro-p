import { FiguraGeometrica } from './figura-geometrica';

export class TrianguloEscaleno extends FiguraGeometrica {

  lado1: number;
  lado2: number;
  lado3: number;

  constructor(lado1: number, lado2: number, lado3: number) {
    super();
    this.lado1 = lado1;
    this.lado2 = lado2;
    this.lado3 = lado3;
  }

  calcularPerimetro(): number {
    return this.lado1 + this.lado2 + this.lado3;
  }

}
