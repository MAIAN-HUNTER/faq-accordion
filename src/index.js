document.addEventListener('DOMContentLoaded', () => {
    const questsContainer = document.querySelector('.quests');

    questsContainer.addEventListener('click', (event) => {
        // Verifica se o clique foi no botão FAQ ou dentro dele (ícones)
        const faqItem = event.target.closest('.faq-item');
        if (!faqItem) return;

        // Seleciona os elementos específicos DESTE faqItem
        const answer = faqItem.querySelector('.answer');
        const iconPlus = faqItem.querySelector('.icon-plus');
        const iconMinus = faqItem.querySelector('.icon-minus');

        // Alterna as classes de visibilidade
        if (answer) answer.classList.toggle('hide');
        if (iconPlus) iconPlus.classList.toggle('hide');
        if (iconMinus) iconMinus.classList.toggle('hide');
        
        // Opcional: Adiciona classe 'open' para estilização CSS extra
        faqItem.classList.toggle('open');
    });
    }); 