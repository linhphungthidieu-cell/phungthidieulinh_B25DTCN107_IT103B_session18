let products = [];
let currentIndex = -1;

let formElement = document.getElementById("product-form");
let codeField = document.getElementById("product-code");
let nameField = document.getElementById("product-name");
let priceField = document.getElementById("product-price");
let tbodyElement = document.getElementById("product-tbody");

function showTable() {
    tbodyElement.innerHTML = "";

    for (let i = 0; i < products.length; i++) {
        let rowData = `
        <tr>
            <td>${i + 1}</td>
            <td>${products[i].code}</td>
            <td>${products[i].name}</td>
            <td>${products[i].price.toLocaleString()}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${i})">Sửa</button>
                    <button class="btn-delete" onclick="removeProduct(${i})">Xóa</button>
                </div>
            </td>
        </tr>
        `;

        tbodyElement.innerHTML += rowData;
    }
}

function removeProduct(index) {
    products.splice(index, 1);
    showTable();
}

function editProduct(index) {
    let selected = products[index];

    codeField.value = selected.code;
    nameField.value = selected.name;
    priceField.value = selected.price;

    currentIndex = index;
}

formElement.addEventListener("submit", function (e) {
    e.preventDefault();

    let codeValue = codeField.value.trim();
    let nameValue = nameField.value.trim();
    let priceValue = priceField.value.trim();

    if (codeValue === "") {
        alert("Mã sản phẩm không được để trống!");
        return;
    }

    if (nameValue === "") {
        alert("Tên sản phẩm không được để trống!");
        return;
    }

    if (nameValue.length < 3) {
        alert("Tên sản phẩm phải có ít nhất 3 ký tự!");
        return;
    }

    if (priceValue === "") {
        alert("Giá sản phẩm không được để trống!");
        return;
    }

    if (isNaN(priceValue) || Number(priceValue) < 1000) {
        alert("Giá sản phẩm phải là số dương và tối thiểu 1,000 đ!");
        return;
    }

    if (currentIndex === -1) {
        let existed = products.find(function (item) {
            return item.code === codeValue;
        });

        if (existed) {
            alert("Mã sản phẩm đã tồn tại!");
            return;
        }

        products.push({
            code: codeValue,
            name: nameValue,
            price: Number(priceValue)
        });

        alert("Thêm sản phẩm thành công!");
    } else {
        let duplicated = products.find(function (item, i) {
            return item.code === codeValue && i !== currentIndex;
        });

        if (duplicated) {
            alert("Mã sản phẩm đã tồn tại!");
            return;
        }

        products[currentIndex] = {
            code: codeValue,
            name: nameValue,
            price: Number(priceValue)
        };

        currentIndex = -1;

        alert("Cập nhật sản phẩm thành công!");
    }

    formElement.reset();
    showTable();
});