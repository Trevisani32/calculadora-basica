const display = document.querySelector('#display');

const botoes = document.querySelectorAll('.botao');

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const valor = botao.value;

        if (valor === 'c') {
            display.value = '';
            return;
        }

        if (valor === '=') {
            display.value = eval(display.value);
            return;
        }

        display.value += valor;
    });
});
