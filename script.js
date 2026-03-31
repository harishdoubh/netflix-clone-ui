document.addEventListener("DOMContentLoaded", () => {

    // 1️⃣ FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isOpen = answer.classList.contains('open');

            // Close other answers automatically
            document.querySelectorAll('.faq-answer').forEach(ans => {
                ans.classList.remove('open');
                ans.style.maxHeight = null;
            });

            // Reset all icons to "+"
            document.querySelectorAll('.faq-question span').forEach(span => {
                span.style.transform = 'rotate(0deg)';
                span.textContent = '+';
            });

            // Open the clicked one if it wasn't already open
            if (!isOpen) {
                answer.classList.add('open');
                // Calculate scroll height for dynamic expand
                answer.style.maxHeight = answer.scrollHeight + 48 + "px";

                // Rotate the plus into an X
                const span = question.querySelector('span');
                span.style.transform = 'rotate(45deg)';
                setTimeout(() => { span.textContent = '+'; }, 100);
            }
        });
    });

    // 2️⃣ Email Button Function
    const validateButtons = document.querySelectorAll('.validate-email-btn');

    validateButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const inputField = btn.previousElementSibling;
            const emailValue = inputField.value.trim();

            if (!emailValue) {
                // If empty -> alert
                alert("Enter email");
            } else {
                // Else -> alert "Welcome to Netflix"
                alert("Welcome to Netflix");
            }
        });
    });

});
