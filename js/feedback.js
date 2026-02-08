// FORM SUBMISSION
const feedbackForm = document.getElementById("feedback-form");
const feedbackMsg = document.getElementById("feedback-msg");

feedbackForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    const feedback = { name, email, message, date: new Date().toLocaleString() };

    // Save to localStorage
    let feedbackList = JSON.parse(localStorage.getItem("feedbacks")) || [];
    feedbackList.push(feedback);
    localStorage.setItem("feedbacks", JSON.stringify(feedbackList));

    feedbackMsg.textContent = "Thank you for your feedback!";
    feedbackForm.reset();
});

// FAQ ACCORDION
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(btn => {
    btn.addEventListener("click", () => {
        const answer = btn.nextElementSibling;
        const isOpen = answer.style.display === "block";

        // Close all answers
        document.querySelectorAll(".faq-answer").forEach(a => a.style.display = "none");

        // Toggle clicked answer
        answer.style.display = isOpen ? "none" : "block";
    });
});
