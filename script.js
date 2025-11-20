// Tạo hiệu ứng tuyết
function createSnowflake() {
    const snow = document.createElement("div");
    snow.classList.add("snowflake");
    snow.textContent = "❄";
    snow.style.left = Math.random() * window.innerWidth + "px";
    snow.style.animationDuration = 3 + Math.random() * 5 + "s";
    snow.style.opacity = Math.random();
    document.body.appendChild(snow);
    setTimeout(() => snow.remove(), 8000);
}
setInterval(createSnowflake, 200);

// Chuyển trang
const nextBtn = document.getElementById("nextBtn");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const imageRow = document.querySelector(".image-row");

nextBtn.addEventListener("click", () => {
    page1.style.opacity = 0;
    page1.style.pointerEvents = "none";
    page2.style.opacity = 1;
    page2.style.pointerEvents = "auto";
});


// Hàm đổi vị trí đầu tiên ra cuối
function rotateImages() {
    const first = imageRow.firstElementChild;
    imageRow.appendChild(first);
}

// Click chuột hoặc vuốt lên → gọi rotate
imageRow.addEventListener("click", rotateImages);

// Vuốt trên điện thoại
let startY = 0;
imageRow.addEventListener("touchstart", (e) => {
    startY = e.touches[0].clientY;
});
 // chọn hàng ảnh

nextBtn.addEventListener("click", () => {
    // Ẩn trang 1 và ảnh
    page1.style.display = "none";
    imageRow.style.display = "none";

    // Hiện trang 2
    page2.style.display = "flex"; // nếu muốn giữ flex column và căn giữa
});

imageRow.addEventListener("touchend", (e) => {
    let endY = e.changedTouches[0].clientY;
    if (startY - endY > 30) { // vuốt lên >30px
        rotateImages();
    }
});
// script.js


nextBtn.addEventListener('click', () => {
    page1.classList.remove('active');
    page2.classList.add('active');
});
