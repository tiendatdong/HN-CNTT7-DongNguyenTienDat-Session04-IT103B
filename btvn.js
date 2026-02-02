
const USERNAME = "admin";
const PASSWORD = "12345";

let attempts = 0;
let loggedIn = false;

while (attempts < 3 && !loggedIn) {
    let inputUser = prompt("Nhập tài khoản:");
    let inputPass = prompt("Nhập mật khẩu:");

    if (inputUser !== USERNAME) {
        alert("Sai Tài khoản");
        attempts++;
    } else if (inputPass !== PASSWORD) {
        alert("Sai Mật khẩu");
        attempts++;
    } else {
        loggedIn = true;
        alert("Đăng nhập thành công!");
    }
}

if (!loggedIn) {
    alert("Tài khoản đã bị khóa");
} else {
    mainMenu();
}

function mainMenu() {
    let choice;
    do {
        choice = prompt(
            "===== MENU HỆ THỐNG THƯ VIỆN =====\n" +
            "1. Phân loại mã số sách\n" +
            "2. Thiết kế sơ đồ kho sách\n" +
            "3. Dự toán phí bảo trì\n" +
            "4. Tìm mã số sách may mắn\n" +
            "5. Thoát\n" +
            "Chọn chức năng (1-5):"
        );

        switch (choice) {
            case "1":
                phanLoaiMaSach();
                break;
            case "2":
                thietKeSoDoKho();
                break;
            case "3":
                duToanPhiBaoTri();
                break;
            case "4":
                timMaSachMayMan();
                break;
            case "5":
                alert("Hệ thống đang đăng xuất...");
                break;
            default:
                alert("Lựa chọn không hợp lệ!");
        }
    } while (choice !== "5");
}

function phanLoaiMaSach() {
    let count = 0;
    let even = 0;
    let odd = 0;

    while (true) {
        let num = parseInt(prompt("Nhập mã số sách (0 để dừng):"));
        if (num === 0) break;

        count++;
        if (num % 2 === 0) even++;
        else odd++;
    }

    alert(
        `Tổng mã sách: ${count}\n` +
        `Sách khoa học (số chẵn): ${even}\n` +
        `Sách nghệ thuật (số lẻ): ${odd}`
    );
}

function thietKeSoDoKho() {
    let rows = parseInt(prompt("Nhập số Hàng:"));
    let cols = parseInt(prompt("Nhập số Cột:"));
    let result = "";

    for (let i = 1; i <= rows; i++) {
        for (let j = 1; j <= cols; j++) {
            if (i === j) {
                result += `[${i}-${j}] (Kệ ưu tiên)\n`;
            } else {
                result += `[${i}-${j}]\n`;
            }
        }
    }

    alert(result);
}

function duToanPhiBaoTri() {
    let soSach = parseInt(prompt("Nhập số lượng sách:"));
    let phi = parseFloat(prompt("Nhập phí bảo trì 1 cuốn (đ):"));
    let nam = parseInt(prompt("Nhập số năm dự toán:"));

    let result = "";
    for (let i = 1; i <= nam; i++) {
        let tongPhi = soSach * phi;
        result += `Năm ${i}: ${tongPhi.toFixed(0)} đ\n`;
        phi *= 1.1; 
    }

    alert(result);
}

function timMaSachMayMan() {
    let N = parseInt(prompt("Nhập N:"));
    let count = 0;
    let result = "";

    for (let i = 1; i <= N; i++) {
        if (i % 3 === 0 && i % 5 !== 0) {
            result += i + " ";
            count++;
        }
    }

    alert(
        `Các mã sách may mắn:\n${result}\n` +
        `Tổng cộng: ${count} mã`
    );
}
