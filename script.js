const botaoMobile = document.getElementById('botaoMobile');
const listaLinks = document.getElementById('listaLinks');
const linksDoMenu = document.querySelectorAll('.listaLinks a');

function fecharMenu() {
    botaoMobile.classList.remove('ativo');
    listaLinks.classList.remove('ativo');
    botaoMobile.setAttribute('aria-expanded', false);
    document.body.style.overflow = ''; 
}

botaoMobile.addEventListener('click', (event) => {
    event.stopPropagation();
    
    botaoMobile.classList.toggle('ativo');
    listaLinks.classList.toggle('ativo');
    
    const estaExpandido = botaoMobile.classList.contains('ativo');
    botaoMobile.setAttribute('aria-expanded', estaExpandido);
 
    document.body.style.overflow = estaExpandido ? 'hidden' : '';
});

linksDoMenu.forEach(link => {
    link.addEventListener('click', fecharMenu);
});

document.addEventListener('click', (event) => {
    const menuAberto = listaLinks.classList.contains('ativo');
    const clicouDentroDoMenu = listaLinks.contains(event.target);
    const clicouNoBotao = botaoMobile.contains(event.target);

    if (menuAberto && !clicouDentroDoMenu && !clicouNoBotao) {
        fecharMenu();
    }
});

const observadorDeIntersecao = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
        }
    });
}, {
    threshold: 0.1
});

const elementosParaAnimar = document.querySelectorAll('.animarScroll');

elementosParaAnimar.forEach(elemento => {
    observadorDeIntersecao.observe(elemento);
});


