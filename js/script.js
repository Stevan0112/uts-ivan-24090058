// Login
const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === '' || password === '') {
        alert('Pastikan semua kolom sudah terisi!');
    } else {
        alert('Login berhasil!');
        window.location.href = 'dashboard.html';
    }
});

// Products(Not Used(Backup Code))
const products = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
];

const productList = document.getElementById('productList');

products.forEach(objek => {
    const row = document.createElement('tr');

    // Buat sel untuk setiap properti
    const selNomor = document.createElement('td');
    selNomor.textContent = objek.id;
    row.appendChild(selNomor);

    const selNama = document.createElement('td');
    selNama.textContent = objek.name;
    row.appendChild(selNama);

    const selPrice = document.createElement('td');
    selPrice.textContent = objek.price;
    row.appendChild(selPrice);

    const selStock = document.createElement('td');
    selStock.textContent = objek.stock;
    row.appendChild(selStock);

    // Tambahkan baris(row) ke body tabel
    productList.appendChild(row);
});