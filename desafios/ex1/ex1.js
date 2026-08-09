const produtos = [
    { nome: "Teclado", preco: 150 },
    { nome: "Mouse", preco: 80 },
    { nome: "Monitor", preco: 900 },
    { nome: "Headset", preco: 250 },
    { nome: "Webcam", preco: 300 }
];

let mediaT = 0
let qnt = 0

produtos.forEach(pMedio => {
    const media = pMedio.preco
    mediaT += media
    qnt++
})

mediaTotal = mediaT / qnt
console.log(mediaTotal)

produtos.forEach(valor => {
    if (valor.preco > mediaTotal) {
        console.log(`${valor.nome} custa ${valor.preco} e é maior que a média`)
    }
})