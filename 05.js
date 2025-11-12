class funcionario{
    nome = "Pedro";
    salario = 1.500
    nome = "Sandra"
    salario = 1.900
}
class gerente extends funcionario{
constructor(nome,salario,departamento);
 super(nome,salario);
 this.departamento = departamento;
}
exibirDados() {
        console.log(" DADOS DO GERENTE ");
        super.exibirDados(); 
        
        console.log(` Departamento: ${this.departamento}`);
}