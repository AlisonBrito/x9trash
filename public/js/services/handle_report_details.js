
export const handleLoadReportDetails = async() => {
    const slug = window.location.pathname.split('/').pop();

    if(!slug) return;

    try {
        const response = await fetch(`http://localhost:3000/reports/${slug}`);
        const data = await response.json();

        const date = new Date(data.created_at).toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        document.getElementById('view-city').textContent = `${data.city.toUpperCase()} / ${data.state}`;
        document.getElementById('view-neighbourhood').textContent = data.neighbourhood; 
        document.getElementById('view-street').textContent = data.street;
        document.getElementById('view-desc').textContent = data.description || "Sem descrição adicional.";
        document.getElementById('view-date').textContent = date;
        
        const statusEl = document.getElementById('view-status');
        statusEl.textContent = data.status || "Recebido";
        
        if (data.status === 'Resolvido') statusEl.style.color = '#00ff88';
        if (data.status === 'Em Investigação') statusEl.style.color = '#ffee00';

    } catch (error) {
        console.error("Erro ao carregar detalhes:", error);
    }
}

if (window.location.pathname.includes('/reports/')) {
    handleLoadReportDetails();
}