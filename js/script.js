document.addEventListener("DOMContentLoaded", () => {

    // 1. Thông báo khi website sẵn sàng
    console.log("Website du lịch đã sẵn sàng");

    // 2. Hiệu ứng click vào từng địa điểm
    const places = document.querySelectorAll(".place-item");

    places.forEach(place => {
        place.addEventListener("click", () => {
            alert("Bạn đang khám phá một địa điểm du lịch thiên nhiên 🌿");
        });
    });

    // 3. Hiệu ứng đổi màu nền theo thời gian
    const backgrounds = [
        "#e6f5e9",
        "#d0f0e0",
        "#c8e6c9",
        "#b2dfdb"
    ];

    let index = 0;
    setInterval(() => {
        document.body.style.background = backgrounds[index];
        index = (index + 1) % backgrounds.length;
    }, 5000);

    // 4. Đếm số lần truy cập website
    let visitCount = localStorage.getItem("visitCount");

    if (!visitCount) {
        visitCount = 1;
    } else {
        visitCount = parseInt(visitCount) + 1;
    }

    localStorage.setItem("visitCount", visitCount);
    console.log("Số lần truy cập:", visitCount);

});