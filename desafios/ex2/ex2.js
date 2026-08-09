const usuarios = [
    { id: 101, nome: "Carlos", idade: 22 },
    { id: 102, nome: "Ana", idade: 17 },
    { id: 103, nome: "Lucas", idade: 25 },
    { id: 104, nome: "Marina", idade: 19 }
];

function encontrarId(ident) {
    const encontraId = usuarios.find(user => {
        /*if (user.id === ident) {
            return true
        } else {
            return false
        } */

        return user.id === ident
    })

    return encontraId

}
const result = encontrarId(103)
console.log(result)
