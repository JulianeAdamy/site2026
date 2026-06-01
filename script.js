document.addEventListener('DOMContentLoaded', () => {
    
    // Funcionalidade: Marcar Artigo como Lido
    const btnMarcarLeitura = document.getElementById('btn-marcar-leitura');
    const leituraStatus = document.getElementById('leitura-status');

    if (btnMarcarLeitura && leituraStatus) {
        btnMarcarLeitura.addEventListener('click', () => {
            leituraStatus.classList.toggle('hidden');
            
            if (!leituraStatus.classList.contains('hidden')) {
                btnMarcarLeitura.textContent = 'Desmarcar leitura';
                btnMarcarLeitura.style.opacity = '0.7';
            } else {
                btnMarcarLeitura.textContent = 'Marcar como lido';
                btnMarcarLeitura.style.opacity = '1';
            }
        });
    }

    // Funcionalidade: Envio Simulado do Formulário de Contato
    const contactForm = document.getElementById('contact-form');
    const formResponse = document.getElementById('form-response');

    if (contactForm && formResponse) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;

            formResponse.textContent = `Obrigado pelo contato, ${name}! Nossos especialistas enviarão uma proposta técnica para o email ${email} em breve.`;
            formResponse.classList.remove('hidden');
            formResponse.classList.add('success');

            contactForm.reset();

            setTimeout(() => {
                formResponse.classList.add('hidden');
                formResponse.classList.remove('success');
            }, 7000);
        });
    }
});