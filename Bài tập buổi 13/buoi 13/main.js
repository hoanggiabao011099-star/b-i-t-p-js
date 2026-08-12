// Chuyển tab
document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
    document.querySelectorAll(".panel").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

function numberValue(id) {
  return Number(document.getElementById(id).value);
}

function formatVND(value) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND"
  }).format(value);
}

function formatUSD(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

// ======================
// BÀI 1: QUẢN LÝ TUYỂN SINH
// ======================
function areaPriority(area) {
  if (area === "A") return 2;
  if (area === "B") return 1;
  if (area === "C") return 0.5;
  return 0;
}

function objectPriority(object) {
  if (object === "1") return 2.5;
  if (object === "2") return 1.5;
  if (object === "3") return 1;
  return 0;
}

function calcAdmission() {
  const benchmark = numberValue("benchmark");
  const s1 = numberValue("subject1");
  const s2 = numberValue("subject2");
  const s3 = numberValue("subject3");
  const area = document.getElementById("area").value;
  const object = document.getElementById("object").value;
  const result = document.getElementById("admissionResult");

  if ([benchmark, s1, s2, s3].some(v => Number.isNaN(v) || v < 0)) {
    result.className = "result fail";
    result.innerHTML = "Vui lòng nhập dữ liệu hợp lệ.";
    return;
  }

  const total = s1 + s2 + s3 + areaPriority(area) + objectPriority(object);
  const hasZero = s1 === 0 || s2 === 0 || s3 === 0;
  const passed = !hasZero && total >= benchmark;

  result.className = "result " + (passed ? "success" : "fail");
  result.innerHTML =
    `<strong>${passed ? "ĐẬU" : "RỚT"}</strong><br>` +
    `Tổng điểm: <strong>${total}</strong><br>` +
    (hasZero ? "Lý do: Có ít nhất một môn bị điểm 0." :
      `Điểm chuẩn: ${benchmark}`);
}

// ======================
// BÀI 2: TÍNH TIỀN ĐIỆN
// ======================
function electricBill(kw) {
  if (kw <= 50) {
    return kw * 500;
  } else if (kw <= 100) {
    return 50 * 500 + (kw - 50) * 650;
  } else if (kw <= 200) {
    return 50 * 500 + 50 * 650 + (kw - 100) * 850;
  } else if (kw <= 350) {
    return 50 * 500 + 50 * 650 + 100 * 850 + (kw - 200) * 1100;
  }
  return 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (kw - 350) * 1300;
}

function calcElectric() {
  const name = document.getElementById("electricName").value.trim();
  const kw = numberValue("kw");
  const result = document.getElementById("electricResult");

  if (!name || Number.isNaN(kw) || kw < 0) {
    result.className = "result fail";
    result.innerHTML = "Vui lòng nhập họ tên và số kW hợp lệ.";
    return;
  }

  const bill = electricBill(kw);
  result.className = "result success";
  result.innerHTML =
    `Khách hàng: <strong>${name}</strong><br>` +
    `Điện tiêu thụ: <strong>${kw} kW</strong><br>` +
    `Tiền điện: <strong>${formatVND(bill)}</strong>`;
}

// ======================
// BÀI 3: THUẾ THU NHẬP CÁ NHÂN
// Đơn vị đầu vào/đầu ra: triệu đồng
// Tính theo từng bậc thuế trong bảng đề bài.
// ======================
function progressiveTax(taxable) {
  if (taxable <= 0) return 0;

  const brackets = [
    { limit: 60, rate: 0.05 },
    { limit: 120, rate: 0.10 },
    { limit: 210, rate: 0.15 },
    { limit: 384, rate: 0.20 },
    { limit: 624, rate: 0.25 },
    { limit: 960, rate: 0.30 },
    { limit: Infinity, rate: 0.35 }
  ];

  let tax = 0;
  let lower = 0;

  for (const bracket of brackets) {
    if (taxable <= lower) break;
    const amount = Math.min(taxable, bracket.limit) - lower;
    tax += amount * bracket.rate;
    lower = bracket.limit;
  }
  return tax;
}

function calcTax() {
  const name = document.getElementById("taxName").value.trim();
  const annualIncome = numberValue("annualIncome");
  const dependents = numberValue("dependents");
  const result = document.getElementById("taxResult");

  if (!name || Number.isNaN(annualIncome) || annualIncome < 0 ||
      !Number.isInteger(dependents) || dependents < 0) {
    result.className = "result fail";
    result.innerHTML = "Vui lòng nhập dữ liệu hợp lệ.";
    return;
  }

  const taxable = Math.max(0, annualIncome - 4 - dependents * 1.6);
  const tax = progressiveTax(taxable);

  result.className = "result success";
  result.innerHTML =
    `Họ tên: <strong>${name}</strong><br>` +
    `Thu nhập chịu thuế: <strong>${taxable.toLocaleString("vi-VN")} triệu đồng</strong><br>` +
    `Thuế phải trả: <strong>${tax.toLocaleString("vi-VN", {maximumFractionDigits: 3})} triệu đồng</strong>`;
}

// ======================
// BÀI 4: TÍNH TIỀN CÁP
// ======================
function toggleConnections() {
  const type = document.getElementById("customerType").value;
  const group = document.getElementById("connectionGroup");
  group.classList.toggle("hidden", type !== "business");
}

function calcCable() {
  const code = document.getElementById("customerCode").value.trim();
  const type = document.getElementById("customerType").value;
  const channels = numberValue("premiumChannels");
  const connections = numberValue("connections");
  const result = document.getElementById("cableResult");

  if (!code || !Number.isInteger(channels) || channels < 0) {
    result.className = "result fail";
    result.innerHTML = "Vui lòng nhập mã khách hàng và số kênh hợp lệ.";
    return;
  }

  let bill = 0;

  if (type === "residential") {
    bill = 4.5 + 20.5 + channels * 7.5;
  } else {
    if (!Number.isInteger(connections) || connections < 0) {
      result.className = "result fail";
      result.innerHTML = "Vui lòng nhập số kết nối hợp lệ cho doanh nghiệp.";
      return;
    }

    const basicService = connections <= 10
      ? 75
      : 75 + (connections - 10) * 5;

    bill = 15 + basicService + channels * 50;
  }

  result.className = "result success";
  result.innerHTML =
    `Mã khách hàng: <strong>${code}</strong><br>` +
    `Loại: <strong>${type === "residential" ? "Nhà dân" : "Doanh nghiệp"}</strong><br>` +
    `Tiền cáp: <strong>${formatUSD(bill)}</strong>`;
}

toggleConnections();
