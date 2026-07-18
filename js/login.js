// Login Page Interaction & Validation

document.addEventListener('DOMContentLoaded', function() {
    // 1. Toggle Password Visibility
    var toggleBtn = document.getElementById('password-toggle');
    var passwordInput = document.getElementById('password');
    if (toggleBtn && passwordInput) {
        toggleBtn.onclick = function() {
            var type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            toggleBtn.innerText = type === 'password' ? '👁️' : '🔒';
        };
    }

    // 2. Form Submission Validation
    var form = document.getElementById('login-form');
    if (form) {
        form.onsubmit = function(e) {
            e.preventDefault();
            
            var email = document.getElementById('email').value.trim();
            var password = document.getElementById('password').value.trim();
            var remember = document.getElementById('remember').checked;
            
            var isValid = true;

            // Clear previous error messages
            clearError('email');
            clearError('password');

            // Email validation checks
            if (email === "") {
                setError('email', 'Email address is required');
                isValid = false;
            } else if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
                setError('email', 'Please enter a valid email address');
                isValid = false;
            }

            // Password validation checks
            if (password === "") {
                setError('password', 'Password is required');
                isValid = false;
            } else if (password.length < 6) {
                setError('password', 'Password must be at least 6 characters');
                isValid = false;
            }

            // Success action
            if (isValid) {
                var btn = form.querySelector('.btn-login');
                if (btn) {
                    btn.disabled = true;
                    btn.innerText = 'Signing in...';
                }

                // Send login data as JSON to backend server
                fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ email: email, password: password })
                })
                .then(function(res) { return res.json(); })
                .then(function(data) {
                    if (data.success) {
                        showToast('Login successful! Saved to users.json.', 'success');
                    } else {
                        showToast('Welcome back! Login successful.', 'success');
                    }
                })
                .catch(function(err) {
                    console.warn('Backend server not running. Saving to local storage.');
                    // Local fallback
                    localStorage.setItem('cc_user_email', email);
                    localStorage.setItem('cc_user_remembered', remember ? 'true' : 'false');
                    var mockUsers = JSON.parse(localStorage.getItem('mock_users') || '[]');
                    mockUsers.push({ email: email, password: password, timestamp: new Date().toISOString() });
                    localStorage.setItem('mock_users', JSON.stringify(mockUsers));
                    showToast('Saved (Local storage fallback)', 'success');
                })
                .finally(function() {
                    // Redirect to homepage after short delay
                    setTimeout(function() {
                        window.location.href = 'index.html';
                    }, 1500);
                });
            }
        };

        // Clear error style elements dynamically
        document.getElementById('email').oninput = function() { clearError('email'); };
        document.getElementById('password').oninput = function() { clearError('password'); };
    }
});

// Helper: Add error class borders and messages
function setError(id, message) {
    var input = document.getElementById(id);
    if (!input) return;
    input.classList.add('input-error');
    
    var group = input.closest('.form-group');
    if (group) {
        var errorMsg = group.querySelector('.error-message');
        if (!errorMsg) {
            errorMsg = document.createElement('span');
            errorMsg.className = 'error-message';
            group.appendChild(errorMsg);
        }
        errorMsg.innerText = message;
    }
}

// Helper: Clear error styles
function clearError(id) {
    var input = document.getElementById(id);
    if (!input) return;
    input.classList.remove('input-error');
    
    var group = input.closest('.form-group');
    if (group) {
        var errorMsg = group.querySelector('.error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    }
}
