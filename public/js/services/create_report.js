import { getMostReporteds } from "./most_reporteds.js";


export const handleCreateReport = async() => {
    const modal = document.getElementById('modal-success');
    const slugInput = document.getElementById('report-slug');
    const closeModalBtn = document.getElementById('close-modal');
    const copyBtn = document.getElementById('copy-btn');


    const submitBtn = document.getElementById('botao-denuncia');

    if(!submitBtn) return;

    submitBtn.addEventListener('click', async(e) => {
        e.preventDefault();

        const inputs = {
            city: document.getElementById('city'),
            street: document.getElementById('loc'),
            uf: document.getElementById('uf'),
            neighbourhood: document.getElementById('neighbourhood'),
            description: document.getElementById('desc')
        };

        const reportData = {
            city: inputs.city.value,
            street: inputs.street.value,
            state: inputs.uf.value,
            neighbourhood: inputs.neighbourhood.value,
            description: inputs.description.value
        }

        if(!reportData.city.trim() || !reportData.street.trim() || !reportData.state.trim() || !reportData.neighbourhood.trim() || !reportData.description.trim()) return;
        console.log(reportData);

        try {
            const response = await fetch('/reports', {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify(reportData)
            });

            if(response.ok) {
                const data = await response.json();
                
                Object.values(inputs).forEach( input => input.value = '');

                const reportUrl = `${window.location.origin}/reports/${data.slug}`

                slugInput.value = reportUrl;
                modal.classList.add('active');

                getMostReporteds();
            }

        } catch (error) {
            console.error("Erro ao enviar:", error);
        }
    });

    closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));

    copyBtn.addEventListener('click', () => {
        slugInput.select();
        navigator.clipboard.writeText(slugInput.value);
        copyBtn.innerText = "Copiado!";
        setTimeout(() => copyBtn.innerText = "Copiar", 2000);
    });
}
