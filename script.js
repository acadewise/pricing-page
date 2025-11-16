document.addEventListener('DOMContentLoaded', function() {
    
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const amounts = document.querySelectorAll('.amount');
    const currencySelect = document.getElementById('currencySelect');
    
    const rates = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73
    };
    
    const symbols = {
        USD: '$',
        EUR: '€',
        GBP: '£'
    };
    
    let currentPeriod = 'monthly';
    let currentCurrency = 'USD';
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            toggleBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            currentPeriod = this.getAttribute('data-period');
            updatePrices();
        });
    });
    
    currencySelect.addEventListener('change', function() {
        currentCurrency = this.value;
        updatePrices();
    });
    
    function updatePrices() {
        const currencySymbol = symbols[currentCurrency];
        const rate = rates[currentCurrency];
        
        document.querySelectorAll('.currency').forEach(el => {
            el.textContent = currencySymbol;
        });
        
        amounts.forEach(amount => {
            const monthlyPrice = parseFloat(amount.getAttribute('data-monthly'));
            const yearlyPrice = parseFloat(amount.getAttribute('data-yearly'));
            
            const basePrice = currentPeriod === 'monthly' ? monthlyPrice : yearlyPrice / 12;
            const convertedPrice = Math.round(basePrice * rate);
            
            animateValue(amount, parseFloat(amount.textContent), convertedPrice, 500);
        });
    }
    
    function animateValue(element, start, end, duration) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = Math.round(end);
                clearInterval(timer);
            } else {
                element.textContent = Math.round(current);
            }
        }, 16);
    }
    
    const btns = document.querySelectorAll('.btn');
    btns.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = 'Processing...';
            this.style.opacity = '0.7';
            
            setTimeout(() => {
                this.textContent = '✓ Success!';
                this.classList.add('success');
                this.style.opacity = '1';
                
                setTimeout(() => {
                    this.textContent = originalText;
                    this.classList.remove('success');
                }, 2000);
            }, 1000);
        });
    });
    
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        testimonials.forEach(t => t.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        
        testimonials[index].classList.add('active');
        dots[index].classList.add('active');
    }
    
    dots.forEach(dot => {
        dot.addEventListener('click', function() {
            currentTestimonial = parseInt(this.getAttribute('data-index'));
            showTestimonial(currentTestimonial);
        });
    });
    
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);
    
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const wasActive = item.classList.contains('active');
            
            faqItems.forEach(i => i.classList.remove('active'));
            
            if (!wasActive) {
                item.classList.add('active');
            }
        });
    });
});
