
export const getMostReporteds = async() => {
    const table = document.getElementById('stats-body');

    if(!table) return;

    try {
        const response = await fetch('/reports');
        const data = await response.json();

        const stats = data.stats;

        table.innerHTML = '';

        Object.entries(data.stats).forEach(([key, count]) => {
            const [state, city, neighbourhood] = JSON.parse(key);

            const row = `
                <tr>
                    <td>${neighbourhood}, ${city} - ${state}</td>
                    <td><strong>${count}</strong></td>
                </tr>
            `;
            
            table.insertAdjacentHTML('beforeend', row);
        });

    } catch (error) {

        console.log('erro', error.message);
    }
}