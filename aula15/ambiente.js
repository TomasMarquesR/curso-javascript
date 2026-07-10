let num = [5, 8, 9]

console.log(`O vetor tem ${num.length} posiçoes, os numeros sao: ${num}`)

num[3] = 6

num.push(1)

console.log(num)

num.sort()

console.log(`A nova sequencia de numeros é: ${num}`)

let pos = num.indexOf(0)

if (pos === -1) {
    console.log('O valor não foi encontrado')
} else {
    console.log(`O valor 8 está na posição ${pos}`)
}


