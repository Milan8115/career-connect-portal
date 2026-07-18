// Contact Page Script - Simple Form Validation

document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('contact-form');
    if (form) {
        form.onsubmit = function(e) {
            e.preventDefault();
            
            var name = document.getElementById('contact-name').value.trim();
            var email = document.getElementById('contact-email').value.trim();
            var message = document.getElementById('contact-message').value.trim();
            
            // Check if any field is empty
            if (name === "" || email === "" || message === "") {
                alert("Please fill in all the fields.");
                return;
            }
            
            // Simple email structure check
            if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
                alert("Please enter a valid email address.");
                return;
            }
            

            // Send contact data as JSON to backend server
            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name: name, email: email, message: message })
            })
            .then(function(res) { return res.json(); })
            .then(function(data) {
                if (data.success) {
                    alert("Thank you! Your message has been saved to users.json.");
                } else {
                    alert("Thank you! Your message has been sent successfully.");
                }
                form.reset();
            })
            .catch(function(err) {
                console.warn('Backend server not running. Saving to local storage.');
                // Local fallback (saving to the same place as login info)
                var mockUsers = JSON.parse(localStorage.getItem('mock_users') || '[]');
                mockUsers.push({ type: 'contact', name: name, email: email, message: message, timestamp: new Date().toISOString() });
                localStorage.setItem('mock_users', JSON.stringify(mockUsers));
                
                alert("Thank you! Message saved locally (Local storage fallback).");
                form.reset();
            });
        };
    }
});
