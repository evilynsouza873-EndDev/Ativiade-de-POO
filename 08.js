class Veiculo{
    marca='Mercedes-Benz';
    ano= 1886;
    
    marca= 'FIAT';
    ano= 1899;
}
class Carro extends Veiculo{
   constructor(marca,ano,modelo){
    super(marca,ano);
    this.modelo = modelo;    
    } 
}