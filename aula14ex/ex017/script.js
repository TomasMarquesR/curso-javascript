function gerarTabuada() {
    let numero = document.getElementById('numero').value;
    const tabuadaSelect = document.getElementById('tabuada');
    const numeroReal = Number(numero);

    tabuadaSelect.innerHTML = '';

    if (numero === '') {
        alert('Por favor, digite um número válido.');
        return;
    }

    for (let i = 1; i <= 10; i++) {
        const option = document.createElement('option');
        option.text = `${numero} x ${i} = ${numeroReal * i}`;
        option.value = i;
        tabuadaSelect.add(option);
    }
}