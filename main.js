document.addEventListener('DOMContentLoaded', () => {
    const consumoAtualEl = document.getElementById('consumo-atual');
    const picoConsumoEl = document.getElementById('pico-consumo');
    const economiaEnergiaEl = document.getElementById('economia-energia');
    const ctx = document.getElementById('consumo-chart').getContext('2d');
    const themeToggle = document.getElementById('theme-toggle');

    let updateCount = 0;

    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Consumo (kWh)',
                data: [],
                borderColor: '#415A77',
                backgroundColor: 'rgba(65, 90, 119, 0.2)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    ticks: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: false, // Permite que a escala se ajuste dinamicamente
                    ticks: {
                        callback: function(value) {
                            return value + ' kWh';
                        }
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });

    function gerarDadosAleatorios() {
        updateCount++;
        let consumo;

        // A cada 5 atualizações (10 segundos), há uma chance de gerar um pico
        if (updateCount % 5 === 0 && Math.random() > 0.5) {
            consumo = (Math.random() * 200 + 400).toFixed(1); // Pico de consumo
        } else {
            consumo = (Math.random() * 150 + 100).toFixed(1); // Consumo normal
        }
        
        const pico = (Math.random() * 150 + 300).toFixed(1);
        const economia = (Math.random() * 15 + 10).toFixed(1);

        consumoAtualEl.textContent = `${consumo} kWh`;
        picoConsumoEl.textContent = `${pico} kWh`;
        economiaEnergiaEl.textContent = `${economia} %`;

        const now = new Date();
        const label = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
        
        chart.data.labels.push(label);
        chart.data.datasets[0].data.push(parseFloat(consumo));

        if (chart.data.labels.length > 15) {
            chart.data.labels.shift();
            chart.data.datasets[0].data.shift();
        }

        chart.update();
    }
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    setInterval(gerarDadosAleatorios, 2000);
    gerarDadosAleatorios();
});
