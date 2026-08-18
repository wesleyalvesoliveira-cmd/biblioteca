// importar apenas as funções que precoisamps utilizar do "fs"
import { existsSync, readFileSync, mkdirSync, writeFileSync } from "fs";

// 1. definição do tipo do dado (model)
type Livro = {
    titulo: string;
    autor: string;
    ano: number;
    lido: boolean;
};

// 2. lista inicial de dados (mock data)
const livros: Livro[] = [
    { titulo: "dom casmurro", autor: "machado de assis", ano: 1899, lido: true},
    { titulo: "a revolução dos bichos", autor: "george", ano: 1945, lido: false}
];

// 3. verificalão e criação do dirtorio "dados"
const pasta = "./dados";
if (!existsSync(pasta)) {
    mkdirSync(pasta);
};

// 4. salvando os dados convertidos na pasta em json
const caminho = `${pasta}/livros.json`;
writeFileSync(caminho, JSON.stringify(livros, null, 2));
console.log("Dados salvos com sucesso! ✅");

// 5. Lendo os dados de volta e convertendo em Objetos
const textoLido = readFileSync(caminho, "utf-8");
const livrosRecuperados: Livro[] = JSON.parse(textoLido);

// 6. Exibição Formatada do Conteúdo Recuperado
console.log("\n ====  📚 LIVROS RECUPERADOS 📚  ====")
livrosRecuperados.forEach((livro, index) => {
    const status = livro.lido ? "✅ Lido" : "❌ Não lido";
    console.log(`${index + 1}. ${livro.titulo} - ${livro.autor} (${livro.ano}) - ${status}`);
});