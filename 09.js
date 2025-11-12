class Forma{
    area(){
        console.log("O método 'area()' deve ser implementado pela subclasse.");
}
}
class Quadrado extends Forma{
    constructor(lado){
        super();
        this.lado;
    }
}
area()
return this.lado * this.lado;

class Triangulo extends Forma{
    constructor(base,altura){
        super();
        this.base = base;
        this.altura = altura;
    }
}
const Quadrado1= new Quadrado(8);
const Triangulo1 = new Triangulo(12,5);

console.log('Área do Quadrado' + (lado =(quadrado1.lado) + (quadrado1.area())));
console.log('Área do Triângulo' + (base = (triangulo1.base), + altura= (Triangulo1.altura)) + (triangulo1.area()));

