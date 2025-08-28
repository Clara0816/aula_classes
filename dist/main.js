import Carro from "./Carro.js";
let carro1 = new Carro("Ford Mustang", 1975, "Preto");
let ligado = carro1.ligar();
if (ligado) {
    carro1.acelerar(200);
}
else {
    console.log("O carro não está ligado.");
}
//import Aluno from "./Aluno.js";
//let aluno1: Aluno = new Aluno("Felisberto Felis", 20251234, "Economia");
//let aluno2: Aluno = new Aluno("Roberta Campos", 20257845, "Educação Física");
//aluno1.estudar("Juros Compostos");
//aluno2.estudar("Anatomia");
//aluno1.entregarAtividade();
//aluno2.entregarAtividade();
//# sourceMappingURL=main.js.map