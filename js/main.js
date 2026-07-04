
// --- BÀI 1: Tính Tiền Lương ---
/**
 * IPO
Input: lấy dữ liệu đầu vào
1 lương 1 ngày 
2 số ngày làm

Process:(Các bước chương trình)
B1 Lấy dữ liệu từ người dùng
- Tạo biến lưu các giá trị người dùng nhập
- Lưu giá trị nhập từ form 
B2 Lâp công thức tính toán
- Tính tổng lương = lương 1 ngày * số ngày làm
B3 Thông báo cho người dùng thấy kết quả
output: Hiển thị kết quả
 */
// BƯỚC 1: Lấy thẻ form 
const formBai1 = document.getElementById('formBai1');
if (formBai1) {
    formBai1.addEventListener('submit', function(e) {
        e.preventDefault(); // Chặn reload trang
        // BƯỚC 2: Lấy giá trị từ các input
        const luongMotNgay = Number(document.getElementById('luongMotNgay').value);
        const soNgayLam = Number(document.getElementById('soNgayLam').value);
        // BƯỚC 3: Tính toán
        const tongLuong = luongMotNgay * soNgayLam;
        // BƯỚC 4: Hiển thị kết quả ra  
        
        document.getElementById('txtKetQua1').innerText = "Tổng lương là: " + tongLuong.toLocaleString('vi-VN') + " VNĐ";
    });
}

// --- BÀI 2: Tính Giá Trị Trung Bình ---
/**
 * IPO
Input: lấy dữ liệu đầu vào
 5 số thực
Process:(Các bước chương trình)
B1 Lấy dữ liệu từ người dùng
- Tạo biến lưu các giá trị người dùng nhập
- Lưu giá trị nhập từ form
B2 Lâp công thức tính toán
- Tính giá trị trung bình = (số 1 + số 2 + số 3 + số 4 + số 5) / 5
B3 Thông báo cho người dùng thấy kết quả
output: Hiển thị kết quả
 */
// BƯỚC 1: Lấy thẻ form
const formBai2 = document.getElementById('formBai2');
if (formBai2) {
    formBai2.addEventListener('submit', function(e) {
        e.preventDefault();
        // BƯỚC 2: Lấy giá trị từ các input
        const n1 = Number(document.getElementById('soThu1').value);
        const n2 = Number(document.getElementById('soThu2').value);
        const n3 = Number(document.getElementById('soThu3').value);
        const n4 = Number(document.getElementById('soThu4').value);
        const n5 = Number(document.getElementById('soThu5').value);
        // BƯỚC 3: Tính toán
        const trungBinh = (n1 + n2 + n3 + n4 + n5) / 5;
        // BƯỚC 4: Hiển thị kết quả
        document.getElementById('txtKetQua2').innerText = "Giá trị trung bình của 5 số là: " + trungBinh;
    });
}

// --- BÀI 3: Quy Đổi Tiền ---
/**
 * IPO
Input: lấy dữ liệu đầu vào
    1 số tiền USD
Process:(Các bước chương trình)
B1 Lấy dữ liệu từ người dùng
- Tạo biến lưu các giá trị người dùng nhập
- Lưu giá trị nhập từ form
B2 Lâp công thức tính toán
- Tính số tiền VND = số tiền USD * tỷ giá
B3 Thông báo cho người dùng thấy kết quả
output: Hiển thị kết quả
 */
// BƯỚC 1: Lấy thẻ form
const formBai3 = document.getElementById('formBai3');
if (formBai3) {
    formBai3.addEventListener('submit', function(e) {
        e.preventDefault();
        // BƯỚC 2: Lấy giá trị từ các input
        const tyGia = 23500;
        const soTienUSD = Number(document.getElementById('soTienUSD').value);
        // BƯỚC 3: Tính toán
        const soTienVND = soTienUSD * tyGia;
        
        // Định dạng tiền tệ theo chuẩn VND bằng Intl.NumberFormat
        const dinhDangVND = new Intl.NumberFormat('vn-VN').format(soTienVND);
        // BƯỚC 4: Hiển thị kết quả
        document.getElementById('txtKetQua3').innerText = "Số tiền sau quy đổi: " + dinhDangVND + " VND";
    });
}

// --- BÀI 4: Diện Tích & Chu Vi Hình Chữ Nhật ---
/**
 * IPO
Input: lấy dữ liệu đầu vào
    chiều dài
    chiều rộng
Process:(Các bước chương trình)
B1 Lấy dữ liệu từ người dùng
- Tạo biến lưu các giá trị người dùng nhập
- Lưu giá trị nhập từ form
B2 Lâp công thức tính toán
- Tính diện tích = chiều dài * chiều rộng
- Tính chu vi = (chiều dài + chiều rộng) * 2
B3 Thông báo cho người dùng thấy kết quả
output: Hiển thị kết quả
 */
// BƯỚC 1: Lấy thẻ form
const formBai4 = document.getElementById('formBai4');
if (formBai4) {
    formBai4.addEventListener('submit', function(e) {
        e.preventDefault();
        // BƯỚC 2: Lấy giá trị từ các input
        const dai = Number(document.getElementById('chieuDai').value);
        const rong = Number(document.getElementById('chieuRong').value);
        // BƯỚC 3: Tính toán
        const dienTich = dai * rong;
        const chuVi = (dai + rong) * 2;
        // BƯỚC 4: Hiển thị kết quả
        
        document.getElementById('txtKetQua4').innerText = "Diện tích: " + dienTich + " - Chu vi: " + chuVi;
    });
}

// --- BÀI 5: Tính Tổng 2 Ký Số ---
/**
 * IPO
Input: lấy dữ liệu đầu vào
    
Process:(Các bước chương trình)
B1 Lấy dữ liệu từ người dùng
- Tạo biến lưu các giá trị người dùng nhập
- Lưu giá trị nhập từ form
B2 Lâp công thức tính toán
- Tách chữ số hàng chục và hàng đơn vị 
- cộng hàng chục với hàng đơn 
B3 Thông báo cho người dùng thấy kết quả

output: Hiển thị kết quả
 */
// BƯỚC 1: Lấy thẻ form
const formBai5 = document.getElementById('formBai5');
if (formBai5) {
    formBai5.addEventListener('submit', function(e) {
        e.preventDefault();
        // BƯỚC 2: Lấy giá trị từ các input
        const soNhap = Number(document.getElementById('so2ChuSo').value);
        // BƯỚC 3: Tính toán
        // Trích xuất toán học: lấy chữ số hàng chục và hàng đơn vị
        const hangChuc = Math.floor(soNhap / 10);
        const hangDonVi = soNhap % 10;
        // BƯỚC 4: Hiển thị kết quả
        const tongKySo = hangChuc + hangDonVi;
        document.getElementById('txtKetQua5').innerText = "Tổng 2 ký số là: " + tongKySo;
    });
}