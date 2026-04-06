document.addEventListener('DOMContentLoaded', () => {
    const consumoAtualEl = document.getElementById('consumo-atual');
    const picoConsumoEl = document.getElementById('pico-consumo');
    const economiaEnergiaEl = document.getElementById('economia-energia');
    const custoEstimadoEl = document.getElementById('custo-estimado');
    const kwhPriceInput = document.getElementById('kwh-price');
    const updatePriceBtn = document.getElementById('update-price');
    const ctx = document.getElementById('consumo-chart').getContext('2d');
    const themeToggle = document.getElementById('theme-toggle');

    let kwhPrice = parseFloat(kwhPriceInput.value);
    let lastConsumo = 0;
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
                    beginAtZero: false,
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

    function updatePrice() {
        const newPrice = parseFloat(kwhPriceInput.value);
        if (!isNaN(newPrice) && newPrice > 0) {
            kwhPrice = newPrice;
            updateCost(lastConsumo);
        } else {
            kwhPriceInput.value = kwhPrice.toFixed(2);
        }
    }

    function updateCost(consumo) {
        lastConsumo = consumo;
        const custo = (consumo * kwhPrice).toFixed(2);
        custoEstimadoEl.textContent = `R$ ${custo}`;
    }

    function gerarDadosAleatorios() {
        updateCount++;
        let consumo;

        if (updateCount % 5 === 0 && Math.random() > 0.5) {
            consumo = (Math.random() * 200 + 400).toFixed(1);
        } else {
            consumo = (Math.random() * 150 + 100).toFixed(1);
        }
        
        const pico = (Math.random() * 150 + 300).toFixed(1);
        const economia = (Math.random() * 15 + 10).toFixed(1);

        consumoAtualEl.textContent = `${consumo} kWh`;
        picoConsumoEl.textContent = `${pico} kWh`;
        economiaEnergiaEl.textContent = `${economia} %`;
        updateCost(parseFloat(consumo));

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

    updatePriceBtn.addEventListener('click', updatePrice);

    setInterval(gerarDadosAleatorios, 2000);
    gerarDadosAleatorios();
});
