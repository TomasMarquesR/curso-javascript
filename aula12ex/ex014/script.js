function carregar() {
    const msg = window.document.getElementById('msg')
    const imagem = window.document.getElementById('imagem')

    const data = new Date()
    const hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora >= 0 && hora < 12) {
        imagem.src = 'imagens/pexels-thanhds-33154242.jpg'
        document.body.style.background = '#e2cd9f'
    } else if (hora >= 12 && hora <= 18) {
        imagem.src = 'imagens/pexels-rinoadamo-34657594.jpg'
        document.body.style.background = '#b9846f'
    } else {
        imagem.src = 'imagens/pexels-mitrofan-pictures-9580899.jpg'
        document.body.style.background = '#515154'
    }
}
