document.addEventListener("DOMContentLoaded", () => {
  const data = [
    { mes: "Enero", ventas: 12000 },
    { mes: "Febrero", ventas: 14500 },
    { mes: "Marzo", ventas: 11000 },
    { mes: "Abril", ventas: 16000 },
    { mes: "Mayo", ventas: 19000 },
    { mes: "Junio", ventas: 13500 },
    { mes: "Julio", ventas: 17800 },
    { mes: "Agosto", ventas: 15200 },
    { mes: "Septiembre", ventas: 18600 },
    { mes: "Octubre", ventas: 20300 },
    { mes: "Noviembre", ventas: 22700 },
    { mes: "Diciembre", ventas: 24100 }
  ];

  const sum = data.reduce((acc, row) => acc + row.ventas, 0);
  const avg = sum / data.length;
  const top = data.reduce((a, b) => (a.ventas > b.ventas ? a : b));

  document.getElementById("total-sales").textContent = sum.toLocaleString("es-ES") + " €";
  document.getElementById("total-orders").textContent = data.length * 350;
  document.getElementById("top-product").textContent = "Mouse Gaming";

  new Chart(document.getElementById("monthly-chart"), {
    type: "line",
    data: {
      labels: data.map((row) => row.mes),
      datasets: [
        {
          label: "Ventas",
          data: data.map((row) => row.ventas),
          backgroundColor: "rgba(255, 99, 132, 0.5)",
          borderColor: "rgba(255, 99, 132, 1)",
          borderWidth: 1
        }
      ]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
});