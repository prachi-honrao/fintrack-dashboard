const items = document.querySelectorAll(".menu-item");

const sectionIds = {
    'Dashboard': 'section-dashboard',
    'Transactions': 'section-transactions',
    'Insights': 'section-insights'
};

function switchSection(name) {
    items.forEach(i => i.classList.remove("active"));
    items.forEach(item => {
        if (item.innerText.trim().includes(name)) item.classList.add('active');
    });
    Object.values(sectionIds).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    const target = document.getElementById(sectionIds[name]);
    if (target) target.style.display = 'block';

    if (name === 'Transactions') renderTxnTable();
    if (name === 'Insights') renderInsights();
}

items.forEach(item => {
    item.addEventListener("click", () => {
        const name = Object.keys(sectionIds).find(k => item.innerText.trim().includes(k));
        if (name) switchSection(name);
    });
});



const roleSelect = document.getElementById("role");
const roleIcon = document.querySelector(".role-wrapper i");

function applyRole(val, rerender) {
    if (val === "admin") {
        roleIcon.className = "bi bi-person-fill";
        const btn = document.getElementById('addTxnBtn');
        if (btn) btn.style.display = 'flex';
    } else {
        roleIcon.className = "bi bi-eye";
        const btn = document.getElementById('addTxnBtn');
        if (btn) btn.style.display = 'none';
    }
    localStorage.setItem('fintrack_role', val);

    if (rerender) {
        const txnSection = document.getElementById('section-transactions');
        if (txnSection && txnSection.style.display !== 'none') {
            renderTxnTable();
        }
    }
}

roleSelect.addEventListener("change", () => applyRole(roleSelect.value, true));


const savedRole = localStorage.getItem('fintrack_role');
if (savedRole) roleSelect.value = savedRole;
applyRole(roleSelect.value, false);



const darkBtn = document.getElementById('darkToggle');

function applyDark(on) {
    document.body.classList.toggle('dark-mode', on);
    if (darkBtn) {
        darkBtn.innerHTML = on
            ? '<i class="bi bi-sun-fill"></i>'
            : '<i class="bi bi-moon-fill"></i>';
    }
    localStorage.setItem('fintrack_dark', on ? '1' : '0');
}

if (darkBtn) {
    darkBtn.addEventListener('click', () => {
        applyDark(!document.body.classList.contains('dark-mode'));
    });
}

if (localStorage.getItem('fintrack_dark') === '1') applyDark(true);



const DEFAULT_TRANSACTIONS = [
    { id: 1, name: 'Salary Credit', category: 'Income', type: 'income', amount: 120000, date: '2026-04-01' },
    { id: 2, name: 'Amazon Shopping', category: 'Shopping', type: 'expense', amount: 4500, date: '2026-03-31' },
    { id: 3, name: 'Electricity Bill', category: 'Bills', type: 'expense', amount: 2200, date: '2026-03-30' },
    { id: 4, name: 'Freelance Payment', category: 'Income', type: 'income', amount: 18000, date: '2026-03-29' },
    { id: 5, name: 'Zomato Order', category: 'Food', type: 'expense', amount: 680, date: '2026-03-28' },
    { id: 6, name: 'Metro Card Recharge', category: 'Travel', type: 'expense', amount: 500, date: '2026-03-27' },
    { id: 7, name: 'Netflix', category: 'Entertainment', type: 'expense', amount: 649, date: '2026-03-26' },
    { id: 8, name: 'Medical Checkup', category: 'Health', type: 'expense', amount: 1500, date: '2026-03-25' },
    { id: 9, name: 'Dividend Income', category: 'Income', type: 'income', amount: 3200, date: '2026-03-24' },
    { id: 10, name: 'Grocery Store', category: 'Food', type: 'expense', amount: 1200, date: '2026-03-23' },
    { id: 11, name: 'Swiggy Order', category: 'Food', type: 'expense', amount: 450, date: '2026-03-22' },
    { id: 12, name: 'Bonus Credit', category: 'Income', type: 'income', amount: 25000, date: '2026-03-15' },
    { id: 13, name: 'Flight Ticket', category: 'Travel', type: 'expense', amount: 8200, date: '2026-03-10' },
    { id: 14, name: 'Gym Membership', category: 'Health', type: 'expense', amount: 2500, date: '2026-03-05' },
    { id: 15, name: 'Flipkart Sale', category: 'Shopping', type: 'expense', amount: 3100, date: '2026-02-28' },
    { id: 16, name: 'Salary Credit', category: 'Income', type: 'income', amount: 120000, date: '2026-03-01' },
    { id: 17, name: 'Internet Bill', category: 'Bills', type: 'expense', amount: 999, date: '2026-02-25' },
    { id: 18, name: 'Movie Tickets', category: 'Entertainment', type: 'expense', amount: 1200, date: '2026-02-20' },
    { id: 19, name: 'Salary Credit', category: 'Income', type: 'income', amount: 120000, date: '2026-02-01' },
    { id: 20, name: 'Water Bill', category: 'Bills', type: 'expense', amount: 340, date: '2026-02-10' },
];

function loadTransactions() {
    try {
        const saved = localStorage.getItem('fintrack_transactions');
        return saved ? JSON.parse(saved) : DEFAULT_TRANSACTIONS;
    } catch (e) {
        return DEFAULT_TRANSACTIONS;
    }
}

function saveTransactions() {
    localStorage.setItem('fintrack_transactions', JSON.stringify(allTransactions));
}

let allTransactions = loadTransactions();



const categoryMeta = {
    'Income': { icon: 'bi bi-briefcase-fill', bg: '#dcfce7', color: '#22C55E' },
    'Shopping': { icon: 'bi bi-bag-fill', bg: '#fef9c3', color: '#F59E0B' },
    'Bills': { icon: 'bi bi-lightning-fill', bg: '#fee2e2', color: '#EF4444' },
    'Food': { icon: 'bi bi-cup-hot-fill', bg: '#fce7f3', color: '#EC4899' },
    'Travel': { icon: 'bi bi-train-front-fill', bg: '#e0f2fe', color: '#0284C7' },
    'Entertainment': { icon: 'bi bi-play-circle-fill', bg: '#ede9fe', color: '#8B5CF6' },
    'Health': { icon: 'bi bi-heart-pulse-fill', bg: '#dcfce7', color: '#16a34a' },
};


const balanceCtx = document.getElementById('balanceChart');
if (balanceCtx) {
    new Chart(balanceCtx.getContext('2d'), {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Balance',
                data: [600, 900, 1200, 1100, 1300, 1250, 1400],
                borderColor: '#1E3A8A',
                backgroundColor: 'rgba(30, 58, 138, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#1E3A8A'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

const spendingCtx = document.getElementById('spendingChart');
if (spendingCtx) {
    new Chart(spendingCtx, {
        type: 'doughnut',
        data: {
            labels: ['Food', 'Shopping', 'Bills', 'Travel', 'Entertainment', 'Health'],
            datasets: [{
                data: [500, 800, 300, 400, 250, 200],
                backgroundColor: ['#1E3A8A', '#22C55E', '#EF4444', '#F59E0B', '#8B5CF6', '#06B6D4'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: { legend: { position: 'bottom' } }
        }
    });
}

const monthlyCtx = document.getElementById('monthlyChart');
if (monthlyCtx) {
    new Chart(monthlyCtx, {
        type: 'bar',
        data: {
            labels: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
            datasets: [
                {
                    label: 'Income',
                    data: [85000, 90000, 120000, 75000, 95000, 110000],
                    backgroundColor: 'rgba(30, 58, 138, 0.85)',
                    borderRadius: 6,
                    barPercentage: 0.5
                },
                {
                    label: 'Expenses',
                    data: [30000, 42000, 55000, 28000, 38000, 50000],
                    backgroundColor: 'rgba(239, 68, 68, 0.75)',
                    borderRadius: 6,
                    barPercentage: 0.5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'top' } },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { callback: val => '₹' + (val / 1000) + 'k' }
                }
            }
        }
    });
}



function renderRecentTxns() {
    const list = document.getElementById('recentTxnList');
    if (!list) return;
    const recent = [...allTransactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    if (!recent.length) {
        list.innerHTML = '<div class="no-data-msg"><i class="bi bi-inbox"></i><p>No transactions yet</p></div>';
        return;
    }

    list.innerHTML = recent.map(t => {
        const meta = categoryMeta[t.category] || { icon: 'bi bi-circle', bg: '#f0f4f9', color: '#6B7280' };
        const d = new Date(t.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        const amt = (t.type === 'income' ? '+' : '-') + '₹' + t.amount.toLocaleString('en-IN');
        return `
        <div class="txn-item">
            <div class="txn-left">
                <div class="txn-icon" style="background:${meta.bg}; color:${meta.color}">
                    <i class="${meta.icon}"></i>
                </div>
                <div>
                    <div class="txn-name">${t.name}</div>
                    <div class="txn-date">${t.category} · ${d}</div>
                </div>
            </div>
            <span class="txn-amount ${t.type === 'income' ? 'income' : 'expense'}">${amt}</span>
        </div>`;
    }).join('');
}

renderRecentTxns();


function updateSummaryCards() {
    const totalIncome = allTransactions
        .filter(t => t.type === 'income')
        .reduce((s, t) => s + t.amount, 0);
    const totalExpense = allTransactions
        .filter(t => t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0);
    const totalBalance = totalIncome - totalExpense;

    const fmt = (n) => '₹' + n.toLocaleString('en-IN');

   
    const incomeEl = document.querySelector('.card-subtitle.income');
    const expenseEl = document.querySelector('.card-subtitle.expense');
    const balanceEl = document.querySelector('.card-subtitle.balance');
    if (incomeEl) incomeEl.textContent = fmt(totalIncome);
    if (expenseEl) expenseEl.textContent = fmt(totalExpense);
    if (balanceEl) balanceEl.textContent = fmt(totalBalance);

    
    const allExpenses = allTransactions.filter(t => t.type === 'expense');
    const allIncomes = allTransactions.filter(t => t.type === 'income');

    const highestIncome = allIncomes.length ? Math.max(...allIncomes.map(t => t.amount)) : 0;
    const highestExpense = allExpenses.length ? Math.max(...allExpenses.map(t => t.amount)) : 0;

   
    const catTotals = {};
    allExpenses.forEach(t => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
    const topCat = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];

   
    const now = new Date();
    const thisMonthTotal = allTransactions
        .filter(t => {
            const d = new Date(t.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        })
        .reduce((s, t) => s + (t.type === 'income' ? t.amount : -t.amount), 0);

    const statValues = document.querySelectorAll('.stat-value');
   
    if (statValues[0]) statValues[0].textContent = fmt(highestIncome);
    if (statValues[1]) statValues[1].textContent = fmt(highestExpense);
    if (statValues[2]) statValues[2].textContent = topCat ? topCat[0] : '—';
    if (statValues[3]) statValues[3].textContent = fmt(Math.abs(thisMonthTotal));
}

updateSummaryCards();

const viewAllLink = document.querySelector('.view-all-link');
if (viewAllLink) {
    viewAllLink.addEventListener('click', () => switchSection('Transactions'));
}



function getVal(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
}

function getFiltered() {
    const search = getVal('searchInput').toLowerCase();
    const type = getVal('filterType') || 'all';
    const category = getVal('filterCategory') || 'all';
    const sort = getVal('sortBy') || 'date-desc';

    let filtered = allTransactions.filter(t => {
        const matchSearch = t.name.toLowerCase().includes(search) || t.category.toLowerCase().includes(search);
        const matchType = type === 'all' || t.type === type;
        const matchCategory = category === 'all' || t.category === category;
        return matchSearch && matchType && matchCategory;
    });

    filtered.sort((a, b) => {
        if (sort === 'date-desc') return new Date(b.date) - new Date(a.date);
        if (sort === 'date-asc') return new Date(a.date) - new Date(b.date);
        if (sort === 'amount-desc') return b.amount - a.amount;
        if (sort === 'amount-asc') return a.amount - b.amount;
        return 0;
    });

    return filtered;
}

function renderTxnTable() {
    const tbody = document.getElementById('txnTableBody');
    const noMsg = document.getElementById('noTxnMsg');
    if (!tbody || !noMsg) return;  

    const isAdmin = roleSelect.value === 'admin';
    const data = getFiltered();

    if (data.length === 0) {
        tbody.innerHTML = '';
        noMsg.style.display = 'block';
        return;
    }
    noMsg.style.display = 'none';

    tbody.innerHTML = data.map(t => {
        const meta = categoryMeta[t.category] || { icon: 'bi bi-circle', bg: '#f0f4f9', color: '#6B7280' };
        const formatted = new Date(t.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        const amtStr = (t.type === 'income' ? '+' : '-') + '₹' + t.amount.toLocaleString('en-IN');
        return `
        <tr>
            <td>
                <div class="txn-cell-left">
                    <div class="txn-table-icon" style="background:${meta.bg}; color:${meta.color}">
                        <i class="${meta.icon}"></i>
                    </div>
                    <span class="txn-table-name">${t.name}</span>
                </div>
            </td>
            <td><span class="badge-category">${t.category}</span></td>
            <td>${formatted}</td>
            <td><span class="badge-${t.type}">${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</span></td>
            <td class="${t.type === 'income' ? 'income' : 'expense'}" style="font-weight:600">${amtStr}</td>
            <td class="admin-only">
                ${isAdmin ? `
                    <button class="btn-edit"   onclick="openEdit(${t.id})"><i class="bi bi-pencil-fill"></i></button>
                    <button class="btn-delete" onclick="deleteTransaction(${t.id})"><i class="bi bi-trash-fill"></i></button>
                ` : '—'}
            </td>
        </tr>`;
    }).join('');
}

['searchInput', 'filterType', 'filterCategory', 'sortBy'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
        el.addEventListener('input', renderTxnTable);
        el.addEventListener('change', renderTxnTable);
    }
});

const resetBtn = document.getElementById('resetFilters');
if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        const s = document.getElementById('searchInput');
        const ft = document.getElementById('filterType');
        const fc = document.getElementById('filterCategory');
        const so = document.getElementById('sortBy');
        if (s) s.value = '';
        if (ft) ft.value = 'all';
        if (fc) fc.value = 'all';
        if (so) so.value = 'date-desc';
        renderTxnTable();
    });
}



let editingId = null;

function openModal(title) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('txnModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('txnModal').style.display = 'none';
    editingId = null;
    document.getElementById('txnName').value = '';
    document.getElementById('txnAmount').value = '';
    document.getElementById('txnType').value = 'income';
    document.getElementById('txnCategory').value = 'Food';
    document.getElementById('txnDate').value = '';
}

const addTxnBtn = document.getElementById('addTxnBtn');
if (addTxnBtn) addTxnBtn.addEventListener('click', () => { editingId = null; openModal('Add Transaction'); });

const closeModalEl = document.getElementById('closeModal');
if (closeModalEl) closeModalEl.addEventListener('click', closeModal);

const cancelModalEl = document.getElementById('cancelModal');
if (cancelModalEl) cancelModalEl.addEventListener('click', closeModal);

const saveModalEl = document.getElementById('saveModal');
if (saveModalEl) {
    saveModalEl.addEventListener('click', () => {
        const name = document.getElementById('txnName').value.trim();
        const amount = parseFloat(document.getElementById('txnAmount').value);
        const type = document.getElementById('txnType').value;
        const category = document.getElementById('txnCategory').value;
        const date = document.getElementById('txnDate').value;

        if (!name || !amount || !date) { alert('Please fill all fields.'); return; }

        if (editingId) {
            const idx = allTransactions.findIndex(t => t.id === editingId);
            if (idx !== -1) allTransactions[idx] = { id: editingId, name, amount, type, category, date };
        } else {
            const newId = allTransactions.length ? Math.max(...allTransactions.map(t => t.id)) + 1 : 1;
            allTransactions.unshift({ id: newId, name, amount, type, category, date });
        }

        saveTransactions();
        closeModal();
        renderTxnTable();
        renderRecentTxns();
        updateSummaryCards();
    });
}

function openEdit(id) {
    const t = allTransactions.find(t => t.id === id);
    if (!t) return;
    editingId = id;
    document.getElementById('txnName').value = t.name;
    document.getElementById('txnAmount').value = t.amount;
    document.getElementById('txnType').value = t.type;
    document.getElementById('txnCategory').value = t.category;
    document.getElementById('txnDate').value = t.date;
    openModal('Edit Transaction');
}

function deleteTransaction(id) {
    if (!confirm('Delete this transaction?')) return;
    allTransactions = allTransactions.filter(t => t.id !== id);
    saveTransactions();
    renderTxnTable();
    renderRecentTxns();
    updateSummaryCards();
}



let insightCatChart = null;
let insightMonthChart = null;

function renderInsights() {
    const expenses = allTransactions.filter(t => t.type === 'expense');
    const incomes = allTransactions.filter(t => t.type === 'income');

  
    const catTotals = {};
    expenses.forEach(t => { catTotals[t.category] = (catTotals[t.category] || 0) + t.amount; });
    const topCatEntry = Object.entries(catTotals).sort((a, b) => b[1] - a[1])[0];

    const el = (id) => document.getElementById(id);
    if (topCatEntry) {
        if (el('topCategoryVal')) el('topCategoryVal').textContent = topCatEntry[0];
        if (el('topCategorySub')) el('topCategorySub').textContent = '₹' + topCatEntry[1].toLocaleString('en-IN') + ' spent';
    }

    
    const largest = [...expenses].sort((a, b) => b.amount - a.amount)[0];
    if (largest) {
        if (el('largestExpenseVal')) el('largestExpenseVal').textContent = '₹' + largest.amount.toLocaleString('en-IN');
        if (el('largestExpenseSub')) el('largestExpenseSub').textContent = largest.name;
    }

    const totalInc = incomes.reduce((s, t) => s + t.amount, 0);
    const totalExp = expenses.reduce((s, t) => s + t.amount, 0);
    const rate = totalInc > 0 ? (((totalInc - totalExp) / totalInc) * 100).toFixed(1) : 0;
    if (el('savingsRateVal')) el('savingsRateVal').textContent = rate + '%';
    if (el('savingsRateSub')) el('savingsRateSub').textContent = parseFloat(rate) >= 20 ? '🎉 Great savings habit!' : 'Try to save more';

   
    const monthCounts = {};
    allTransactions.forEach(t => {
        const m = t.date.slice(0, 7);
        monthCounts[m] = (monthCounts[m] || 0) + 1;
    });
    const topMonthEntry = Object.entries(monthCounts).sort((a, b) => b[1] - a[1])[0];
    if (topMonthEntry) {
        const [y, m] = topMonthEntry[0].split('-');
        if (el('activeMonthVal')) el('activeMonthVal').textContent = new Date(y, m - 1).toLocaleString('en-IN', { month: 'long', year: 'numeric' });
        if (el('activeMonthSub')) el('activeMonthSub').textContent = topMonthEntry[1] + ' transactions';
    }

  
    const catLabels = Object.keys(catTotals);
    const catData = Object.values(catTotals);
    const catColors = ['#1E3A8A', '#22C55E', '#EF4444', '#F59E0B', '#8B5CF6', '#06B6D4', '#EC4899'];

    if (insightCatChart) { insightCatChart.destroy(); insightCatChart = null; }
    const c1 = el('insightCategoryChart');
    if (c1) {
        insightCatChart = new Chart(c1, {
            type: 'bar',
            data: {
                labels: catLabels,
                datasets: [{
                    label: 'Amount (₹)',
                    data: catData,
                    backgroundColor: catColors.slice(0, catLabels.length),
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 1000) + 'k' } } }
            }
        });
    }

    
    const monthlyMap = {};
    allTransactions.forEach(t => {
        const m = t.date.slice(0, 7);
        if (!monthlyMap[m]) monthlyMap[m] = { income: 0, expense: 0 };
        monthlyMap[m][t.type] += t.amount;
    });
    const sortedMonths = Object.keys(monthlyMap).sort();
    const mLabels = sortedMonths.map(m => {
        const [y, mo] = m.split('-');
        return new Date(y, mo - 1).toLocaleString('en-IN', { month: 'short', year: '2-digit' });
    });

    if (insightMonthChart) { insightMonthChart.destroy(); insightMonthChart = null; }
    const c2 = el('insightMonthlyChart');
    if (c2) {
        insightMonthChart = new Chart(c2, {
            type: 'line',
            data: {
                labels: mLabels,
                datasets: [
                    {
                        label: 'Income',
                        data: sortedMonths.map(m => monthlyMap[m].income),
                        borderColor: '#1E3A8A',
                        backgroundColor: 'rgba(30,58,138,0.08)',
                        fill: true, tension: 0.4,
                        pointBackgroundColor: '#1E3A8A'
                    },
                    {
                        label: 'Expenses',
                        data: sortedMonths.map(m => monthlyMap[m].expense),
                        borderColor: '#EF4444',
                        backgroundColor: 'rgba(239,68,68,0.08)',
                        fill: true, tension: 0.4,
                        pointBackgroundColor: '#EF4444'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true, ticks: { callback: v => '₹' + (v / 1000) + 'k' } } }
            }
        });
    }

    const obs = [];
    if (topCatEntry) {
        obs.push({
            icon: 'bi bi-tag-fill', bg: '#fef9c3', color: '#F59E0B',
            text: `Your highest spending category is <strong>${topCatEntry[0]}</strong> at ₹${topCatEntry[1].toLocaleString('en-IN')}. Consider reviewing your ${topCatEntry[0].toLowerCase()} budget.`
        });
    }

    const netBalance = totalInc - totalExp;
    obs.push({
        icon: netBalance >= 0 ? 'bi bi-check-circle-fill' : 'bi bi-exclamation-circle-fill',
        bg: netBalance >= 0 ? '#dcfce7' : '#fee2e2',
        color: netBalance >= 0 ? '#16a34a' : '#dc2626',
        text: netBalance >= 0
            ? `You have a <strong>positive net balance</strong> of ₹${netBalance.toLocaleString('en-IN')}. Keep it up!`
            : `Your expenses exceed income by ₹${Math.abs(netBalance).toLocaleString('en-IN')}. <strong>Review your spending</strong>.`
    });

    if (parseFloat(rate) >= 30) {
        obs.push({
            icon: 'bi bi-piggy-bank-fill', bg: '#dbeafe', color: '#1E3A8A',
            text: `Excellent! Your savings rate is <strong>${rate}%</strong> — well above the recommended 20%.`
        });
    } else if (parseFloat(rate) < 10 && totalInc > 0) {
        obs.push({
            icon: 'bi bi-exclamation-triangle-fill', bg: '#fef9c3', color: '#F59E0B',
            text: `Your savings rate is only <strong>${rate}%</strong>. Aim for at least 20% to build financial security.`
        });
    }

    if (sortedMonths.length >= 2) {
        const last = sortedMonths[sortedMonths.length - 1];
        const prev = sortedMonths[sortedMonths.length - 2];
        const diff = monthlyMap[last].expense - monthlyMap[prev].expense;
        const prevExp = monthlyMap[prev].expense;
        const pct = prevExp > 0 ? ((Math.abs(diff) / prevExp) * 100).toFixed(1) : 0;
        const [ly, lm] = last.split('-');
        const lastLabel = new Date(ly, lm - 1).toLocaleString('en-IN', { month: 'long' });
        if (diff > 0) {
            obs.push({
                icon: 'bi bi-graph-up-arrow', bg: '#fee2e2', color: '#dc2626',
                text: `Expenses in <strong>${lastLabel}</strong> increased by ${pct}% compared to the previous month.`
            });
        } else if (diff < 0) {
            obs.push({
                icon: 'bi bi-graph-down-arrow', bg: '#dcfce7', color: '#16a34a',
                text: `Great job! Expenses in <strong>${lastLabel}</strong> dropped by ${pct}% compared to the previous month.`
            });
        }
    }

    const obsList = el('observationsList');
    if (obsList) {
        obsList.innerHTML = obs.length === 0
            ? '<div class="no-data-msg"><i class="bi bi-inbox"></i><p>Add transactions to see insights</p></div>'
            : obs.map(o => `
                <div class="observation-item">
                    <div class="obs-icon" style="background:${o.bg}; color:${o.color}"><i class="${o.icon}"></i></div>
                    <div class="observation-text">${o.text}</div>
                </div>`).join('');
    }
}

const hamburger = document.getElementById('hamburger');
const itemsMenu = document.querySelector('.items');

const backdrop = document.createElement('div');
backdrop.className = 'menu-backdrop';
document.body.appendChild(backdrop);

function toggleMenu(forceOpen) {
    const isOpen = typeof forceOpen === 'boolean'
        ? forceOpen
        : !itemsMenu.classList.contains('open');
    itemsMenu.classList.toggle('open', isOpen);
    backdrop.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
}

if (hamburger) {
    hamburger.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleMenu(true);
    });
}

backdrop.addEventListener('click', () => toggleMenu(false));


document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth <= 480) toggleMenu(false);
    });
});