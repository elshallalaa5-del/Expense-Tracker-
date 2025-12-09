let list = document.getElementById("list");
let total = document.getElementById("total");
let addBtn = document.getElementById("add");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

// عرض البيانات عند بداية التشغيل
renderExpenses();

addBtn.onclick = function () {
  let desc = document.getElementById("desc").value;
  let amount = Number(document.getElementById("amount").value);

  if (!desc || !amount) {
    alert("من فضلك اكتب الوصف والمبلغ");
    return;
  }

  let expense = {
    id: Date.now(),
    desc,
    amount
  };

  expenses.push(expense);
  saveData();
  renderExpenses();

  document.getElementById("desc").value = "";
  document.getElementById("amount").value = "";
};

function renderExpenses() {
  list.innerHTML = "";
  let sum = 0;

  expenses.forEach(exp => {
    sum += exp.amount;

    let li = document.createElement("li");
    li.innerHTML = `
      ${exp.desc} - ${exp.amount} $
      <span class="delete" onclick="deleteExpense(${exp.id})">حذف</span>
    `;

    list.appendChild(li);
  });

  total.textContent = sum;
}

function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  saveData();
  renderExpenses();
}

function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

