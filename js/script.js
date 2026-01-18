// Плавная прокрутка к форме записи
function scrollToForm() {
    const formSection = document.getElementById("appointment");
    formSection.scrollIntoView({ behavior: "smooth" });
}

// Обработка формы записи
const form = document.getElementById("appointmentForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    message.textContent = "Заявка успешно отправлена! Мы свяжемся с вами.";
    message.style.color = "green";

    form.reset();
});







