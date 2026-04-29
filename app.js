const formatoCLP = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0
});

let chartInstance = null;

function parsearMonto(texto) {
  const resultado = texto.replace(/\D/g, '');
  return resultado === '' ? NaN : parseInt(resultado, 10);
}

function parsearDecimal(texto) {
  const resultado = texto.replace(',', '.');
  return parseFloat(resultado);
}

function validar() {
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
  let esValido = true;

  const monto = parsearMonto(document.getElementById('monto').value);
  if (isNaN(monto) || monto < 100000 || monto > 500000000) {
    document.getElementById('error-monto').textContent = 'Ingresa un monto entre $100.000 y $500.000.000';
    esValido = false;
  }

  const tasa = parsearDecimal(document.getElementById('tasa').value);
  if (isNaN(tasa) || tasa < 0.1 || tasa > 100) {
    document.getElementById('error-tasa').textContent = 'Ingresa una tasa entre 0,1% y 100%';
    esValido = false;
  }

  const plazo = parseInt(document.getElementById('plazo').value, 10);
  if (isNaN(plazo) || plazo < 1 || plazo > 360) {
    document.getElementById('error-plazo').textContent = 'Ingresa un plazo entre 1 y 360 meses';
    esValido = false;
  }

  return esValido;
}

function calcularAmortizacion(monto, tasaAnual, plazoMeses) {
  const tabla = [];
  
  if (tasaAnual === 0) {
    const cuota = monto / plazoMeses;
    let saldo = monto;
    for (let n = 1; n <= plazoMeses; n++) {
      saldo -= cuota;
      if (saldo < 0) saldo = 0;
      tabla.push({ n, cuota, interes: 0, capital: cuota, saldo });
    }
    return { cuota, totalPagar: monto, totalIntereses: 0, tabla };
  }

  const i = tasaAnual / 12 / 100;
  let cuota = monto * (i * Math.pow(1 + i, plazoMeses)) / (Math.pow(1 + i, plazoMeses) - 1);
  let saldo = monto;

  for (let n = 1; n <= plazoMeses; n++) {
    let interes = saldo * i;
    let capital = cuota - interes;

    if (n === plazoMeses) {
      capital = saldo;
      cuota = capital + interes;
    }

    saldo -= capital;
    if (saldo < 0) saldo = 0;

    tabla.push({ n, cuota, interes, capital, saldo });
  }

  const totalPagar = cuota * plazoMeses;
  const totalIntereses = totalPagar - monto;

  return { cuota, totalPagar, totalIntereses, tabla };
}

function renderizarGrafico(tabla) {
  if (chartInstance !== null) {
    chartInstance.destroy();
  }

  const ctx = document.getElementById('grafico').getContext('2d');
  
  chartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: tabla.map(f => f.n),
      datasets: [
        {
          label: 'Capital',
          data: tabla.map(f => f.capital),
          backgroundColor: '#1F4E79'
        },
        {
          label: 'Interés',
          data: tabla.map(f => f.interes),
          backgroundColor: '#E67E22'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { stacked: true, title: { display: true, text: 'Cuota N°' } },
        y: { stacked: true, ticks: { callback: (v) => formatoCLP.format(v) } }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (ctx) => `${ctx.dataset.label}: ${formatoCLP.format(ctx.raw)}`
          }
        },
        legend: { position: 'top' }
      }
    }
  });
}

function renderizarTabla(tabla) {
  const tbody = document.getElementById('cuerpo-tabla');
  tbody.innerHTML = '';

  tabla.forEach(fila => {
    const tr = document.createElement('tr');

    const tdN = document.createElement('td');
    tdN.textContent = fila.n;

    const tdCuota = document.createElement('td');
    tdCuota.textContent = formatoCLP.format(fila.cuota);

    const tdInteres = document.createElement('td');
    tdInteres.textContent = formatoCLP.format(fila.interes);

    const tdCapital = document.createElement('td');
    tdCapital.textContent = formatoCLP.format(fila.capital);

    const tdSaldo = document.createElement('td');
    tdSaldo.textContent = formatoCLP.format(fila.saldo);

    tr.appendChild(tdN);
    tr.appendChild(tdCuota);
    tr.appendChild(tdInteres);
    tr.appendChild(tdCapital);
    tr.appendChild(tdSaldo);

    tbody.appendChild(tr);
  });
}

function mostrarResultados(cuota, totalPagar, totalIntereses) {
  document.getElementById('resultado-cuota').textContent = formatoCLP.format(cuota);
  document.getElementById('resultado-total').textContent = formatoCLP.format(totalPagar);
  document.getElementById('resultado-intereses').textContent = formatoCLP.format(totalIntereses);
  document.querySelector('.resultados').style.display = 'block';
}

document.getElementById('form-simulador').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validar()) return;
  const monto = parsearMonto(document.getElementById('monto').value);
  const tasa = parsearDecimal(document.getElementById('tasa').value);
  const plazo = parseInt(document.getElementById('plazo').value, 10);
  const { cuota, totalPagar, totalIntereses, tabla } = calcularAmortizacion(monto, tasa, plazo);
  mostrarResultados(cuota, totalPagar, totalIntereses);
  renderizarGrafico(tabla);
  renderizarTabla(tabla);
});

document.getElementById('btn-limpiar').addEventListener('click', () => {
  document.getElementById('form-simulador').reset();
  ['monto','tasa','plazo'].forEach(id => {
    document.getElementById(`error-${id}`).textContent = '';
  });
  document.querySelector('.resultados').style.display = 'none';
  if (chartInstance) { 
    chartInstance.destroy(); 
    chartInstance = null; 
  }
  document.getElementById('cuerpo-tabla').innerHTML = '';
});
