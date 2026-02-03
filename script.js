lucide.createIcons();

// Efeito de revelação ao rolar a página
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Controle do Acordeão de Serviços
function toggleService(element) {
    const isActive = element.classList.contains('active');
    
    // Fecha outros itens para manter o visual limpo
    document.querySelectorAll('.service-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.plus-icon').setAttribute('data-lucide', 'plus');
    });

    if (!isActive) {
        element.classList.add('active');
        element.querySelector('.plus-icon').setAttribute('data-lucide', 'minus');
    }
    
    lucide.createIcons(); // Atualiza os ícones do Lucide
}