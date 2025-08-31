// Allow only numbers in card, CVV, and Pincode
document.querySelectorAll(".card-box, #pincode, #cvv").forEach(input => {
        input.addEventListener("input", function () {
          this.value = this.value.replace(/\D/g, ""); // remove anything not a digit
        });
      });
      
      // Auto move to next card box when 4 digits are entered
      const cardInputs = document.querySelectorAll(".card-box");
      cardInputs.forEach((box, index) => {
        box.addEventListener("input", () => {
          if (box.value.length === 4 && index < cardInputs.length - 1) {
            cardInputs[index + 1].focus();
          }
        });
      });
      
      // dropdown start
      const dropdown = document.getElementById('cardDropdown');
      const selected = dropdown.querySelector('.dropdown-selected');
      const items = dropdown.querySelectorAll('.dropdown-item');
      
      // Toggle dropdown on click
      selected.addEventListener('click', () => {
        dropdown.classList.toggle('active');
      });
      
      // Update selected item
      items.forEach(item => {
        item.addEventListener('click', () => {
          selected.innerHTML = item.innerHTML; // update selected
          dropdown.classList.remove('active'); // close dropdown
      
          // optional: get selected value
          console.log("Selected card type:", item.dataset.value);
        });
      });
      
      // Close dropdown if clicked outside
      window.addEventListener('click', (e) => {
        if (!dropdown.contains(e.target)) {
          dropdown.classList.remove('active');
        }
      });
      // dropdown end
      
      // Combine card number before form submit
      document.getElementById("paymentForm").addEventListener("submit", function (e) {
        e.preventDefault(); // stop real submission for demo
      
        let cardNumber = "";
        cardInputs.forEach(box => cardNumber += box.value);
        document.getElementById("cardNumber").value = cardNumber;
      
        // Check if card number is 16 digits
        if (cardNumber.length !== 16) {
          alert("Please enter a valid 16-digit card number.");
          return;
        }
      
        // ✅ Your existing popup
        alert("✅ Payment Submitted Successfully!\nCard Number: " + cardNumber);
      
        // 🔹 Reset form after submit
        this.reset();
      
        // 🔹 Clear custom dropdown selected text
        selected.innerHTML = "--Select Card Type--";
      
        // 🔹 Clear card inputs manually
        cardInputs.forEach(box => box.value = "");
      });
      