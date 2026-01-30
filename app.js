
const botoes = document.querySelectorAll('.botao');
const listaCarrinho = document.querySelector('#lista-carrinho');
const totalSpan = document.querySelector('#total');
const btnFinalizar = document.querySelector('#finalizar');



let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}


function renderizarCarrinho() {
    listaCarrinho.innerHTML = '';
    let total = 0;

    carrinho.forEach((produto, index) => {
        const li = document.createElement('li');

        // Calcula subtotal
        const subtotal = produto.preco * produto.quantidade;

        // Texto do produto
        const texto = document.createElement('span');
        texto.innerText = `${produto.nome} | qtd: ${produto.quantidade} | R$ ${subtotal.toFixed(2)}`;

        const btnMais = document.createElement('button');
        btnMais.innerText = '+';
        btnMais.addEventListener('click', () => {
            produto.quantidade++;
            salvarCarrinho();
            renderizarCarrinho();
        });

       
        const btnMenos = document.createElement('button');
        btnMenos.innerText = '-';
        btnMenos.addEventListener('click', () => {
            produto.quantidade--;

            // Se quantidade chegar a 0, remove o produto
            if (produto.quantidade === 0) {
                carrinho.splice(index, 1);
            }

            salvarCarrinho();
            renderizarCarrinho();
        });

        // Monta o item do carrinho
        li.appendChild(texto);
        li.appendChild(btnMais);
        li.appendChild(btnMenos);

        listaCarrinho.appendChild(li);

        total += subtotal;
    });

    totalSpan.innerText = total.toFixed(2);
}


botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const produtoHTML = botao.parentElement;
        const nome = produtoHTML.querySelector('h2').innerText;
        const precoTexto = produtoHTML.querySelector('p:last-of-type').innerText;

        const preco = Number(
            precoTexto.replace('Preço: R$', '').replace(',', '.')
        );

        const produtoExistente = carrinho.find(item => item.nome === nome);

        if (produtoExistente) {
            produtoExistente.quantidade++;
        } else {
            carrinho.push({
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }

        salvarCarrinho();
        renderizarCarrinho();
    });
});


btnFinalizar.addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }

    alert('Compra finalizada!');

    carrinho = [];
    localStorage.removeItem('carrinho');
    renderizarCarrinho();
});


renderizarCarrinho();