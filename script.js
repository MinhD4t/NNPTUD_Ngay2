// Câu 1: Constructor function
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// Câu 2: Khởi tạo mảng
const products = [
    new Product(1, "iPhone 15", 25000000, 10, "Electronics", true),
    new Product(2, "MacBook Pro", 45000000, 5, "Electronics", true),
    new Product(3, "Chuột Gaming", 1200000, 20, "Accessories", true),
    new Product(4, "Bàn phím cơ", 2000000, 0, "Accessories", false),
    new Product(5, "Tai nghe", 3500000, 15, "Accessories", true),
    new Product(6, "Sạc dự phòng", 800000, 50, "Accessories", true)
];

// Các câu còn lại (3-10) thực hiện bằng các hàm mảng
console.log("Câu 3 - Tên & Giá:", products.map(p => ({ name: p.name, price: p.price })));
console.log("Câu 4 - Còn hàng:", products.filter(p => p.quantity > 0));
console.log("Câu 5 - Có SP > 30tr:", products.some(p => p.price > 30000000));
console.log("Câu 6 - Phụ kiện đang bán:", products.filter(p => p.category === "Accessories").every(p => p.isAvailable));
console.log("Câu 7 - Tổng kho:", products.reduce((total, p) => total + (p.price * p.quantity), 0));

console.log("Câu 8 - Duyệt for...of:");
for (let p of products) {
    console.log(`${p.name} - ${p.category} - ${p.isAvailable ? "Bán" : "Ngừng"}`);
}

console.log("Câu 9 - Duyệt for...in (SP 1):");
for (let key in products[0]) {
    console.log(`${key}: ${products[0][key]}`);
}

const res10 = products.filter(p => p.isAvailable && p.quantity > 0).map(p => p.name);
console.log("Câu 10 - SP đang bán & còn hàng:", res10);