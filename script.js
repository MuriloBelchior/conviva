
document.querySelectorAll('.categoria-galeria').forEach(categoria => {

    const carrossel = categoria.querySelector('.carrossel');
    const faixa = categoria.querySelector('.faixa-fotos');
    const anterior = categoria.querySelector('.anterior');
    const proximo = categoria.querySelector('.proximo');

    const fotosOriginais = Array.from(faixa.children);
    const quantidade = fotosOriginais.length;

    let indice = quantidade;
    let arrastando = false;
    let animando = false;
    let inicioX = 0;
    let posicaoInicial = 0;
    let deslocamento = 0;

    // DUPLICA AS FOTOS

    fotosOriginais.forEach(foto => {
        faixa.insertBefore(foto.cloneNode(true), faixa.firstChild);
    });

    fotosOriginais.forEach(foto => {
        faixa.appendChild(foto.cloneNode(true));
    });

    function posicaoFoto(i) {
        return faixa.children[i].offsetLeft - faixa.children[0].offsetLeft;
    }

    function mover(semAnimacao = false) {

        deslocamento = posicaoFoto(indice);

        if (semAnimacao) {
            faixa.style.transition = 'none';
        }

        faixa.style.transform = `translateX(-${deslocamento}px)`;

        if (semAnimacao) {
            faixa.offsetHeight;
            faixa.style.transition = '';
        }
    }

    mover(true);

    // SETAS

    function navegar(direcao) {
        if (arrastando || animando) return;

        indice += direcao;
        animando = true;
        mover();
    }

    proximo.addEventListener('click', () => navegar(1));
    anterior.addEventListener('click', () => navegar(-1));

    // INÍCIO DO ARRASTE

    carrossel.addEventListener('pointerdown', evento => {

        if (evento.target.closest('button')) return;

        arrastando = true;
        inicioX = evento.clientX;
        posicaoInicial = deslocamento;

        faixa.style.transition = 'none';
        carrossel.setPointerCapture(evento.pointerId);

    });

    // MOVIMENTO DO DEDO

    carrossel.addEventListener('pointermove', evento => {

        if (!arrastando) return;

        const movimento = inicioX - evento.clientX;

        deslocamento = posicaoInicial + movimento;

        faixa.style.transform = `translateX(-${deslocamento}px)`;

    });

    // SOLTAR O DEDO

    function soltar() {

        if (!arrastando) return;

        arrastando = false;

        let menorDistancia = Infinity;
        let novoIndice = indice;

        for (let i = 0; i < faixa.children.length; i++) {

            const distancia = Math.abs(posicaoFoto(i) - deslocamento);

            if (distancia < menorDistancia) {
                menorDistancia = distancia;
                novoIndice = i;
            }

        }

        indice = novoIndice;
        animando = true;

        faixa.style.transition = 'transform 0.3s ease';
        mover();

    }

    carrossel.addEventListener('pointerup', soltar);
    carrossel.addEventListener('pointercancel', soltar);

    // INFINITO

    faixa.addEventListener('transitionend', evento => {

        if (evento.propertyName !== 'transform') return;

        if (indice >= quantidade * 2) {
            indice = quantidade;
            mover(true);
        }

        if (indice < quantidade) {
            indice = quantidade * 2 - 1;
            mover(true);
        }

        animando = false;

    });

    // REDIMENSIONAMENTO

    window.addEventListener('resize', () => {
        indice = quantidade;
        animando = false;
        mover(true);
    });

});
