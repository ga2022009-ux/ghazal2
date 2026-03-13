// رسالة ترحيب عند تحميل الصفحة
alert("مرحبا بكم في موقع لوفينج هومز");

// تغيير لون الخلفية عند الضغط على الزر
function changeColor() {
    document.body.style.background = "#e0f0f0";
}

// إظهار رسالة عند الضغط على أي خدمة
document.addEventListener('click', function(e) {
    if (e.target.tagName === 'LI') {
        alert("خدمة رائعة! ❤️");
    }
});

// رسالة ترحيب صغيرة
console.log("موقع الكلاب اللطيف 🐕");