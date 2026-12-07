// Login Form Validation
const loginForm = document.getElementById('loginForm');

if(loginForm) {
    loginForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const staffID = document.getElementById('staffID').value.trim();
        const password = document.getElementById('password').value.trim();
        const errorAlert = document.getElementById('errorAlert');
        
        if (staffID === 'PHARM01' && password === '123456') {
            sessionStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'dashboard.html';
        } else {
          errorAlert.classList.remove('hidden');
        }
    });
}

//Logout Function
function logoutUser() {
    sessionStorage.removeItem('isLoggedIn');
    window.location.href = 'index.html';
}

//Dashboard bar chart
const barCanvas = document.getElementById('weeklyBarChart');

if(barCanvas) {
    new Chart(barCanvas, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Own-Brand Sales (RM)',
                data: [2850, 3220, 2990, 3150, 3929, 5902, 5224],
                backgroundColor: '#8F63F6',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#DBCDAB' } }
            },
             scales: {
                x: { ticks: { color: '#DBCBAB' }, grid: { display: false} },
                y: { ticks: { color: '#DBCBAB'}, grid: { color: 'rgba(219, 203, 171, 0.1)'}}
            }
         }
    });
}

// Dashboard dougnut chart
const doughnutCanvas = document.getElementById('categoryDoughnutChart');

if (doughnutCanvas) {
  new Chart(doughnutCanvas, {
    type: 'doughnut',
    data: {
      labels: ['Health Supplements', 'Derma Skincare', 'Personal Care', 'Medical Devices'],
      datasets: [{
        data: [12850, 7640, 2990, 1200],
        backgroundColor: ['#8f63f6', '#dbcbab', '#4ADE80', '#38BDF8'],
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      cutout: '68%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#dbcbab' }
        }
      }
    }
  });
}

// Daily sale data
const dailySalesData = {
  '23/10/2026': {
    total: 'RM 3,420',
    units: '94 Units',
    receipts: '142 Receipts',
    topItem: 'BioC 1000mg Effervescent (34 units)',
    items: [
      { sku: '1003288', name: 'BioC 1000mg Effervescent (30s)', qty: 34, amount: 'RM 1,356.60' },
      { sku: '1004478', name: 'DermaCalm Ceramide Lotion 100ml', qty: 19, amount: 'RM 912.00' },
      { sku: '1002322', name: 'Gentle pH 5.5 Body Wash 500ml', qty: 24, amount: 'RM 588.00' }
    ]
  },
  '2026-12-02': {
    total: 'RM 4,185',
    units: '118 Units',
    receipts: '72 Receipts',
    topItem: 'DermaCalm Ceramide Lotion (41 units)',
    items: [
      { sku: '1004478', name: 'DermaCalm Ceramide Lotion 100ml', qty: 41, amount: 'RM 1,968.00' },
      { sku: '1003288', name: 'BioC 1000mg Effervescent (30s)', qty: 31, amount: 'RM 1,236.90' },
      { sku: '1009982', name: 'ProBio Gut Balance Sachets (15s)', qty: 12, amount: 'RM 660.00' }
    ]
  },
  '2026-12-03': {
    total: 'RM 2,960',
    units: '81 Units',
    receipts: '52',
    topItem: 'ProBio Gut Balance Sachets (26 units)',
    items: [
      { sku: '1009982', name: 'ProBio Gut Balance Sachets (15s)', qty: 26, amount: 'RM 1,430.00' },
      { sku: '1005422', name: 'Omega-3 Fish Oil 1200mg (60s)', qty: 14, amount: 'RM 868.00' },
      { sku: '1002322', name: 'Gentle pH 5.5 Body Wash 500ml', qty: 15, amount: 'RM 367.50' }
    ]
  }
};

//  Daily sale update by date 
const dateInput = document.getElementById('salesDateInput');

function updateDailySaleView(selectedDate) {
  const record = dailySalesData[selectedDate] || dailySalesData['2026-12-02'];

  document.getElementById('dailyTotal').textContent = record.total;
  document.getElementById('dailyUnits').textContent = record.units;
  document.getElementById('dailyReceipts').textContent = record.receipts;
  document.getElementById('dailyTopItem').textContent = record.topItem;

  const tableBody = document.getElementById('dailyItemsBody');
  tableBody.innerHTML = '';

  record.items.forEach(function (item) {
    const row = `<tr class="border-b border-[#dbcbab]/10 hover:bg-white/5 transition">
      <td class="py-3.5 px-4 font-semibold">${item.sku}</td>
      <td class="py-3.5 px-4">${item.name}</td>
      <td class="py-3.5 px-4">${item.qty} pcs</td>
      <td class="py-3.5 px-4 font-bold text-emerald-400">${item.amount}</td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

if (dateInput) {
  updateDailySaleView(dateInput.value);
  dateInput.addEventListener('change', function () {
    updateDailySaleView(this.value);
  });
}
