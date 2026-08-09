function contadorPalavras(string) {
    const palavras = string.split(" ")

    const newPalavras = palavras.filter(palavra => {
        return palavra !== "";
    })

    return newPalavras.length
}

const result = contadorPalavras("")
console.log(result)