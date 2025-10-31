document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. HTML கூறுகளைப் பெறுதல் ---
    const form = document.getElementById('register-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorBox = document.getElementById('error-message-box');

    // --- 2. ஃபார்ம் Submit-ஐக் கவனித்தல் ---
    form.addEventListener('submit', async (event) => {
        // ஃபார்ம் தானாக reload ஆவதைத் தடுத்தல்
        event.preventDefault(); 
        
        // பழைய பிழைகளை நீக்குதல்
        clearErrors();

        // --- 3. Client-Side Validation ---
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        
        let clientErrors = [];

        // Email Regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            clientErrors.push("Please enter a valid email format.");
            emailInput.classList.add('invalid');
        }

        // Password Regex (Backend-ல் உள்ள அதே விதிகள்)
        if (password.length < 8) {
            clientErrors.push("Password must be at least 8 characters long.");
        }
        if (!/(?=.*[A-Z])/.test(password)) {
            clientErrors.push("Password must contain at least one uppercase letter.");
        }
        if (!/(?=.*\d)/.test(password)) {
            clientErrors.push("Password must contain at least one number.");
        }
        
        if (password.length > 0 && clientErrors.length > 0 && !passwordInput.classList.contains('invalid')) {
            // பாஸ்வேர்டு டைப் செய்தும், பிழை இருந்தால் மட்டும் invalid ஆக்கு
             if (!emailInput.classList.contains('invalid') || clientErrors.length > 1) {
                 passwordInput.classList.add('invalid');
             }
        }

        // Client-side-ல் பிழைகள் இருந்தால், API-க்கு அனுப்ப வேண்டாம்
        if (clientErrors.length > 0) {
            showErrors(clientErrors);
            return; 
        }

        // --- 4. API-க்கு Request அனுப்புதல் (Fetch) ---
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            // Backend-ல் இருந்து பிழை வந்தால்...
            if (!response.ok) {
                // Backend validation பிழைகளைக் காட்டு
                showErrors(data.errors || ['An unknown error occurred.']);
                if (data.errors.some(e => e.includes('email'))) emailInput.classList.add('invalid');
                if (data.errors.some(e => e.includes('Password'))) passwordInput.classList.add('invalid');
                return;
            }
            
            // வெற்றி! (Success)
            form.innerHTML = `<h2>Success!</h2><p>${data.message}</p><p>You can now log in.</p>`;
            form.style.textAlign = 'center';

        } catch (err) {
            showErrors(['Could not connect to the server. Please try again.']);
        }
    });

    // --- Helper Functions ---

    function showErrors(errorMessages) {
        errorBox.style.display = 'block';
        // பிழைகளை <li> ஆக மாற்றுதல்
        const errorList = '<ul>' + errorMessages.map(msg => `<li>${msg}</li>`).join('') + '</ul>';
        errorBox.innerHTML = errorList;
    }

    function clearErrors() {
        errorBox.style.display = 'none';
        errorBox.innerHTML = '';
        emailInput.classList.remove('invalid');
        passwordInput.classList.remove('invalid');
    }
});