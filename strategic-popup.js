(function () {
    var triggerSelector = ".strategic-consulting-trigger";
    if (!document.querySelector(triggerSelector)) {
        return;
    }

    var popup = document.createElement("div");
    popup.className = "strategic-popup-overlay";
    popup.setAttribute("aria-hidden", "true");
    popup.innerHTML = [
        '<div class="strategic-popup-card" role="dialog" aria-modal="true" aria-labelledby="strategicPopupTitle">',
        '    <button type="button" class="strategic-popup-close" aria-label="Close popup">&times;</button>',
        '    <h2 id="strategicPopupTitle" class="strategic-popup-title">Strategic Consulting</h2>',
        '    <p class="strategic-popup-subtitle">Share your details and our team will contact with you.</p>',
        '    <form class="strategic-popup-form">',
        '        <label>Name<input type="text" name="name" placeholder="Enter your name" required></label>',
        '        <label>Email<input type="email" name="Email" placeholder="Enter your Email" required></label>',
        '        <label>Phone Number<input type="tel" name="phone" placeholder="Enter your phone number" required></label>',
        '        <label>Company Name<input type="text" name="company" placeholder="Enter company name" required></label>',
        '        <label>Requirement<textarea name="requirement" rows="4" placeholder="Tell us your requirement" required></textarea></label>',
        '        <button type="submit" class="strategic-popup-submit">Submit</button>',
        '    </form>',
        '</div>'
    ].join("");

    document.body.appendChild(popup);

    var closeButton = popup.querySelector(".strategic-popup-close");
    var form = popup.querySelector(".strategic-popup-form");
    var firstField = popup.querySelector("input[name='name']");
    var lastFocused = null;

    function openPopup(event) {
        if (event) {
            event.preventDefault();
        }
        lastFocused = document.activeElement;
        popup.classList.add("is-open");
        popup.setAttribute("aria-hidden", "false");
        document.body.classList.add("strategic-popup-open");
        if (firstField) {
            firstField.focus();
        }
    }

    function closePopup() {
        popup.classList.remove("is-open");
        popup.setAttribute("aria-hidden", "true");
        document.body.classList.remove("strategic-popup-open");
        if (lastFocused && typeof lastFocused.focus === "function") {
            lastFocused.focus();
        }
    }

    document.querySelectorAll(triggerSelector).forEach(function (trigger) {
        trigger.addEventListener("click", openPopup);
    });

    closeButton.addEventListener("click", closePopup);

    popup.addEventListener("click", function (event) {
        if (event.target === popup) {
            closePopup();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && popup.classList.contains("is-open")) {
            closePopup();
        }
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        alert("Thanks. Our team will contact you soon.");
        form.reset();
        closePopup();
    });
})();