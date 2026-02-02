let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let chart;

function addTransaction() {
  const desc = document.getElementById("desc").value;
  const amount = +document.getElementById("amount").value;
  const type = document.getElementById("type").value;

  if (!desc || !amount) return alert("Fill all fields");

  const transaction = {
    id: Date.now(),
    desc,
    amount,
    type
  };

  transactions.push(transaction);
  saveAndRender();
}

function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
  calculateTotals();
  drawChart();
}

function renderTransactions() {
  const list = document.getElementById("list");
  const filter = document.getElementById("filter").value;
  list.innerHTML = "";

  transactions
    .filter(t => filter === "all" || t.type === filter)
    .forEach(t => {
      const li = document.createElement("li");
      li.className = t.type;
      li.innerHTML = `
        ${t.desc} ₹${t.amount}
        <button onclick="deleteTransaction(${t.id})">❌</button>
      `;
      list.appendChild(li);
    });
}

function calculateTotals() {
  let income = 0, expense = 0;

  transactions.forEach(t => {
    t.type === "income" ? income += t.amount : expense += t.amount;
  });

  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
  document.getElementById("balance").innerText = income - expense;
}

function drawChart() {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  if (chart) chart.destroy();

  const ctx = document.getElementById("chart");
  chart = new Chart(ctx, {
    type: "pie",
    data: {
      labels: ["Income", "Expense"],
      datasets: [{
        data: [income, expense],
        backgroundColor: ["green", "red"]
      }]
    }
  });
}

saveAndRender();
