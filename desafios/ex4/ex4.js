const usuarios = [
    { nome: "João", idade: 17, ativo: true },
    { nome: "Maria", idade: 22, ativo: true },
    { nome: "Pedro", idade: 25, ativo: false },
    { nome: "Ana", idade: 19, ativo: true },
    { nome: "Lucas", idade: 16, ativo: false },
    { nome: "Ana Luisa", idade: 19, ativo: true },
    { nome: "Ana Julia", idade: 17, ativo: true },
    { nome: "Ana Clara", idade: 18, ativo: true },
];

function retornarUsuarios(usuarios) {
    const userIdade = usuarios.filter(usuarios => {
        if (usuarios.idade >= 18 && usuarios.ativo === true) {
            return true
        } else {
            return false
        }
    })

    userIdade.forEach(users => {
        console.log(`${users.nome} é maior de idade e está ativo`)
    })
}

retornarUsuarios(usuarios)