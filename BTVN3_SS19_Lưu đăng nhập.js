       const VALID_USER = { email: "test@example.com", password: "password123" };

    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const rememberMeInput = document.getElementById('rememberMe');

       togglePassword.addEventListener('click', () => {
        const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
        passwordInput.setAttribute('type', type);
        togglePassword.textContent = type === 'password' ? '👁️' : '🔒';
    });

        loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
           document.querySelectorAll('.error').forEach(el => el.style.display = 'none');

        const email = emailInput.value.trim();
        const password = passwordInput.value;
               if (!email) {
            document.getElementById('emailError').style.display = 'block';
            return;
        }

              if (!password) {
            document.getElementById('passwordError').style.display = 'block';
            return;
        }

             if (email === VALID_USER.email && password === VALID_USER.password) {
            
                       if (rememberMeInput.checked) {
                const expiryTime = new Date().getTime() + (24 * 60 * 60 * 1000); 
                localStorage.setItem('userSession', JSON.stringify({ email: email, expiry: expiryTime }));
            }

            alert('Đăng nhập thành công!');
            window.location.href = 'home.html'; 
        } else {
            document.getElementById('loginError').style.display = 'block';
        }
    });

      window.onload = () => {
        const session = localStorage.getItem('userSession');
        if (session) {
            const sessionData = JSON.parse(session);
            const now = new Date().getTime();
            
                    if (now < sessionData.expiry) {
                window.location.href = 'home.html'; 
            } else {
                localStorage.removeItem('userSession'); 
            }
        }
    };