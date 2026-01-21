let pname = document.querySelector(".addproduct input[type='text']");
let price = document.querySelector(".addproduct input[type='number']");
let qty = document.querySelectorAll(".addproduct input[type='number']")[1];
let addBtn = document.querySelector(".addproduct button");
let search = document.querySelector(".searchproduct input");
let ptable = document.querySelector(".searchproduct table");
let btable = document.querySelector(".bill table");
let subtotalTxt = document.querySelectorAll(".bill h4")[0];
let gstTxt = document.querySelectorAll(".bill h4")[1];
let totalTxt = document.querySelectorAll(".bill h4")[2];
let products = JSON.parse(localStorage.getItem("products")) || [];
let bill = [];
addBtn.onclick = function () {
    if (pname.value === "" || price.value === "" || qty.value === "") {
        alert("Please enter all details");
        return;
    }
    products.push({
        name: pname.value,
        price: Number(price.value),
        qty: Number(qty.value)
    });
    localStorage.setItem("products", JSON.stringify(products));
    pname.value = "";
    price.value = "";
    qty.value = "";
    if (search.value !== "") {
        showSearchResults();
    }
};
function clearProductTable() {
    ptable.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Add</th>
            <th>Del</th>
        </tr>
    `;
}
search.onkeyup = function () {
    showSearchResults();
};
function showSearchResults() {
    let text = search.value.toLowerCase();
    if (text === "") {
        clearProductTable();
        return;
    }
    clearProductTable();
    for (let i = 0; i < products.length; i++) {
        if (
            products[i].name.toLowerCase().startsWith(text) &&
            products[i].qty > 0
        ) {
            ptable.innerHTML += `
                <tr>
                    <td>${products[i].name}</td>
                    <td>${products[i].price}</td>
                    <td>${products[i].qty}</td>
                    <td><button onclick="addBill(${i})">+</button></td>
                    <td><button onclick="deleteProduct(${i})">x</button></td>
                </tr>
            `;
        }
    }
}
function deleteProduct(i) {
    products.splice(i, 1);
    localStorage.setItem("products", JSON.stringify(products));
    showSearchResults();
}
function addBill(i) {
    if (products[i].qty <= 0) {
        alert("Out of stock");
        return;
    }
    products[i].qty--;
    let found = false;
    for (let j = 0; j < bill.length; j++) {
        if (bill[j].name === products[i].name) {
            bill[j].qty++;
            bill[j].amount += products[i].price;
            found = true;
            break;
        }
    }  
    if (!found) {
        bill.push({
            name: products[i].name,
            qty: 1,
            amount: products[i].price
        });
    }
    localStorage.setItem("products", JSON.stringify(products));
    showBill();
    showSearchResults();
}
function showBill() {
    btable.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Qty</th>
            <th>Amount</th>
        </tr>
    `;
    let subtotal = 0;
    for (let i = 0; i < bill.length; i++) {
        subtotal += bill[i].amount;
        btable.innerHTML += `
            <tr>
                <td>${bill[i].name}</td>
                <td>${bill[i].qty}</td>
                <td>${bill[i].amount}</td>
            </tr>
        `;
    }
    let gst = subtotal * 0.18;
    let total = subtotal + gst;
    subtotalTxt.innerText = "Subtotal:$" + subtotal;
    gstTxt.innerText = "GST(18%):$" + gst.toFixed(2);
    totalTxt.innerText = "Total:$" + total.toFixed(2);
}
clearProductTable();
showBill();