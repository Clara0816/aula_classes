class Livro {
    titulo;
    paginas;
    autor;
    constructor(_titulo, _paginas, _autor) {
        this.titulo = _titulo;
        this.paginas = _paginas;
        this.autor = _autor;
    }
    ler(titulo) {
        console.log(`A pessoa leu ${titulo}`);
    }
    exibirDetalhes() {
        console.log(`O livro ${this.titulo} é bem detalhado .`);
    }
}
export default Livro;
//# sourceMappingURL=Livros.js.map