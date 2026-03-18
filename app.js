const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const btnLogin = document.getElementById('btnLogin');
  const btnRegister = document.getElementById('btnRegister');
  const loading = document.getElementById('loadingText');
  const registerLoading = document.getElementById('registerLoading');

  document.getElementById('goToRegister').addEventListener('click', (e) => {
    e.preventDefault();
    loginForm.classList.remove('login-active');
    loginForm.classList.add('register-active');
    registerForm.classList.add('register-active');
  });

  document.getElementById('goToLogin').addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.remove('register-active');
    loginForm.classList.remove('register-active');
    loginForm.classList.add('login-active');
  });

  document.getElementById('goToLoginTop').addEventListener('click', (e) => {
    e.preventDefault();
    registerForm.classList.remove('register-active');
    loginForm.classList.remove('register-active');
    loginForm.classList.add('login-active');
  });

  btnLogin.addEventListener('click', () => {
    loading.classList.add('show');
    
    setTimeout(() => {
      loading.classList.remove('show');
      alert("welcome back man");
    }, 1800);
  });

  registerForm.addEventListener('submit', function(e){
    e.preventDefault(); // stop form submit
    let isValid = true;
    
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = document.getElementById("age").value;
    const terms = document.getElementById("terms").checked;
    
    // clear errors
    document.getElementById("usernameError").innerText="";
    document.getElementById("emailError").innerText="";
    document.getElementById("passwordError").innerText="";
    document.getElementById("confirmPasswordError").innerText="";
    document.getElementById("ageError").innerText="";
    document.getElementById("termsError").innerText="";
    document.getElementById("successMsg").innerText="";
    
    // Username validation (min 3 chars)
    if(username.length < 3){
      document.getElementById("usernameError").innerText="Username must be at least 3 characters";
      isValid=false;
    }
    
    // Email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(!email.match(emailPattern)){
      document.getElementById("emailError").innerText="Invalid email format";
      isValid=false;
    }
    
    // Password validation
    const passwordPattern = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[\W]).{8,}$/;
    if(!password.match(passwordPattern)){
      document.getElementById("passwordError").innerText="Password must be 8+ chars, include uppercase, number, symbol";
      isValid=false;
    }
    
    // Confirm password
    if(password !== confirmPassword){
      document.getElementById("confirmPasswordError").innerText="Passwords do not match";
      isValid=false;
    }
    
    // Age validation (>=13)
    if(age < 13){
      document.getElementById("ageError").innerText="You must be at least 13 years old";
      isValid=false;
    }
    
    // Terms checkbox
    if(!terms){
      document.getElementById("termsError").innerText="You must accept the terms";
      isValid=false;
    }
    
    // Success
    if(isValid){
      registerLoading.classList.add('show');
      setTimeout(() => {
        registerLoading.classList.remove('show');
        document.getElementById("successMsg").innerText="Registration successful!";
        registerForm.reset();
      }, 1800);
    }
  });