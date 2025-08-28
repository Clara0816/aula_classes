class Carro {
    modelo;
    ano;
    cor;
    constructor(_modelo, _ano, _cor) {
        this.modelo = _modelo;
        this.ano = _ano;
        this.cor = _cor;
    }
    ligar() {
        const numeroAleatório = Math.random();
        if (numeroAleatório < 0.5) {
            return true;
        }
        else {
            return false;
        }
        console.log(`O ${this.modelo} ligou`);
    }
    acelerar(velocidade) {
        console.log(`O ${this.modelo} está acelerando a ${velocidade} km/h.`);
    }
}
export default Carro;
//# sourceMappingURL=Carro.js.map