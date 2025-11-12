class Transforte{
    tipo= 'Mola';
     
}

Mover()
    console.log('O transforte do tipo'  + this.tipo + 'está se movendo de uma forma constante');

    class Carro extends Transporte{
        constructor(){
        super('Terrestre');
        }
    }
    mover()
    console.log("O carro está dirigindo.");

     class Aviao extends Carro{
        constructor(){
        super('Aereo');
        }
    }
    mover()
    console.log("O avião está voando.");
    
const meuTransporte= new Transforte();

const meuCarro= new Carro();

const meuAviao= new Aviao();


console.log('Tipo:' + meuCarro.tipo);

console.log('Tipo:' + meuTransporte.tipo);

console.log('Tipo:' + meuAviao.tipo);
