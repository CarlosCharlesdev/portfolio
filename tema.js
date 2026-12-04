/* Define o tema antes de pintar a página (evita piscar). Arquivo separado para permitir CSP sem 'unsafe-inline'. */
(function () {
    var escolha = 'auto';
    try { escolha = localStorage.getItem('tema') || 'auto'; } catch (e) {}
    var h = new Date().getHours();
    var auto = h >= 5 && h < 12 ? 'manha' : h >= 12 && h < 18 ? 'tarde' : 'noite';
    document.documentElement.setAttribute('data-theme', escolha === 'auto' ? auto : escolha);
})();
