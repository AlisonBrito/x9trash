
export const getAllReports = async(page = 1) => {
    const table = document.getElementById('full-ranking-body');
    const paginationContainer = document.getElementById('pagination-controls');
    
    if(!table) return;

    try {
        const response = await fetch(`/reports?page=${page}`);
        const data = await response.json();


        table.innerHTML = '';

        data.reports.forEach((report, index) => {
            const row = `
                <tr>

                    <td>
                        <strong>${report.street}</strong>
                    </td>

                    <td>
                        <strong>${report.neighbourhood}</strong>
                    </td>

                    <td>
                        <strong>${report.city}</strong>
                    </td>
                    <td>
                        <strong>${report.state}</strong>
                    </td>
                    <td>
                        ${new Date(report.created_at).toLocaleDateString('pt-BR')}
                    </td>
                
                </tr>
            `;

            table.insertAdjacentHTML('beforeend', row);
        })


        console.log('denuncias: ', data.reports);

        renderPagination(data.pagination, paginationContainer);
    } catch (error) {
        console.log('erro', error.message);
    }
}

const renderPagination = (metadata, container) => {
    if (!container) return;

    container.innerHTML = `
        <button ${!metadata.prev ? 'disabled' : ''} id="prev-page" class="btn-secondary">Anterior</button>
        <span>Página ${metadata.current} de ${metadata.pages}</span>
        <button ${!metadata.next ? 'disabled' : ''} id="next-page" class="btn-secondary">Próxima</button>
    `;

    if (metadata.prev) {
        document.getElementById('prev-page').onclick = () => getAllReports(metadata.prev);
    }

    if (metadata.next) {
        document.getElementById('next-page').onclick = () => getAllReports(metadata.next);
    }
};