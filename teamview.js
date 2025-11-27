// DOM Elements
const backBtn = document.getElementById('backBtn');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const memberCards = document.querySelectorAll('.member-card');
const starsContainer = document.getElementById('starsContainer');

// Create colorful stars for galaxy background
function createStars() {
    const starColors = ['white', 'blue', 'red', 'yellow'];
    
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random color
        const color = starColors[Math.floor(Math.random() * starColors.length)];
        star.classList.add(color);
        
        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        // Random animation delay
        star.style.animationDelay = Math.random() * 5 + 's';
        
        starsContainer.appendChild(star);
    }
}

// Initialize stars
createStars();

// Back button functionality
backBtn.addEventListener('click', function() {
    // In a real app, this would redirect to the dashboard
    // For demo, we'll just show an alert
    alert('Redirecting to Dashboard...');
    // window.location.href = 'dashboard.html';
});

// Search functionality
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    
    memberCards.forEach(card => {
        const name = card.querySelector('.member-name').textContent.toLowerCase();
        if (name.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});

// Filter functionality
filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        this.classList.add('active');
        
        const filter = this.getAttribute('data-filter');
        
        memberCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else if (filter === 'active') {
                const status = card.querySelector('.member-status').textContent;
                if (status === 'Active') {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            } else if (filter === 'direct') {
                // Show only direct referrals (level 1)
                const level = card.closest('.tree-level').querySelector('.level-label').textContent;
                if (level.includes('Level 1')) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Add connection lines (simplified for demo)
// In a real application, this would be more sophisticated
setTimeout(() => {
    const treeLevels = document.querySelectorAll('.tree-level');
    
    treeLevels.forEach((level, index) => {
        if (index > 0) {
            const members = level.querySelectorAll('.member-card');
            
            members.forEach(member => {
                const connector = document.createElement('div');
                connector.className = 'connector vertical-connector';
                member.appendChild(connector);
            });
        }
    });
}, 100);