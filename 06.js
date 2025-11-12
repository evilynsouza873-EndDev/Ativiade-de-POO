class Funcionario{
    constructor(nome,salario){
        this.nome = nome;
        this.salario = salario;
    }
}
mostrarDados()
const salario = this.salario;
return ` Nome: ${this.nome}, Salario: ${salario}`;

class Gerente extends Funcionario{
    constructor(nome,salario,departamento){
    super(nome,salario);
    this.departamento = departamento;    
    }
}
MostrarDados()
const dadosFuncionario = super.mostrarDados();
return dadosFuncionario + ',Departamento:' + this.departamento;