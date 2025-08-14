// feedback.js

document.getElementById('feedbackForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    const formMessage = document.getElementById('formMessage');
    
    // Show loading state
    formMessage.textContent = 'Submitting your feedback...';
    formMessage.className = 'form-message';
    formMessage.style.display = 'block';
    
    try {
        const response = await fetch(form.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(Object.fromEntries(formData))
        });
        
        const result = await response.json();
        
        if (result.success) {
            formMessage.textContent = 'Thank you for your feedback!';
            formMessage.className = 'form-message success';
            form.reset();
            
            // Redirect if _next is set
            const nextUrl = form.querySelector('[name="_next"]')?.value;
            if (nextUrl) {
                window.location.href = nextUrl;
            }
        } else {
            throw new Error(result.message || 'Submission failed');
        }
    } catch (error) {
        console.error('Error submitting feedback:', error);
        formMessage.textContent = 'There was an error submitting your feedback. Please try again later.';
        formMessage.className = 'form-message error';
    }
});
