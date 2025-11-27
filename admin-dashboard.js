// JavaScript Code
document.addEventListener('DOMContentLoaded', function() {
    // Welcome Popup
    const welcomePopup = document.getElementById('welcomePopup');
    const closePopup = document.getElementById('closePopup');
    const continueBtn = document.getElementById('continueBtn');
    
    // Show welcome popup immediately
    setTimeout(() => {
        welcomePopup.classList.add('active');
    }, 100);
    
    // Close popup functionality
    if(closePopup) {
        closePopup.addEventListener('click', () => {
            welcomePopup.classList.remove('active');
        });
    }
    
    // Continue button functionality
    if(continueBtn) {
        continueBtn.addEventListener('click', () => {
            welcomePopup.classList.remove('active');
        });
    }

    // Notification system
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    const clearNotificationsBtn = document.getElementById('clearNotifications');
    const viewNotificationsBtn = document.getElementById('viewNotificationsBtn');
    const notificationBadge = document.querySelector('.notification-badge');
    
    // Toggle notification dropdown
    if(notificationBtn) {
        notificationBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            notificationDropdown.classList.toggle('active');
        });
    }
    
    // Close notification dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if(!notificationBtn.contains(e.target) && !notificationDropdown.contains(e.target)) {
            notificationDropdown.classList.remove('active');
        }
    });
    
    // Clear all notifications
    if(clearNotificationsBtn) {
        clearNotificationsBtn.addEventListener('click', function() {
            document.querySelectorAll('.notification-item.unread').forEach(item => {
                item.classList.remove('unread');
            });
            notificationBadge.textContent = '0';
            document.querySelector('.announcement p:nth-child(2)').innerHTML = 
                'All notifications have been marked as read.';
        });
    }
    
    // View notifications button in popup
    if(viewNotificationsBtn) {
        viewNotificationsBtn.addEventListener('click', function() {
            welcomePopup.classList.remove('active');
            notificationDropdown.classList.add('active');
        });
    }

    // Fixed Navigation with Loading Animation
    document.querySelectorAll('.quick-actions-grid a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('href');
            
            // Show loading animation
            document.body.innerHTML = `
                <div class="loading-screen">
                    <div class="spinner"></div>
                    <p class="loading-text">Loading...</p>
                </div>
            `;
            
            // Navigate after 2 seconds
            setTimeout(() => {
                window.location.href = targetPage;
            }, 2000);
        });
    });

    // Fixed Logout Functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Show loading animation
            document.body.innerHTML = `
                <div class="loading-screen">
                    <div class="spinner"></div>
                    <p class="loading-text">Logging out...</p>
                </div>
            `;
            
            // Simulate server logout process
            setTimeout(() => {
                // Clear authentication data
                localStorage.removeItem('adminToken');
                sessionStorage.removeItem('adminSession');
                
                // Redirect to login page and prevent back navigation
                window.location.replace('login.html');
                history.pushState(null, null, 'login.html');
                window.addEventListener('popstate', function() {
                    history.pushState(null, null, 'login.html');
                });
            }, 2000);
        });
    }

    // Admin control buttons
    document.querySelectorAll('.btn-approve').forEach(btn => {
        btn.addEventListener('click', function() {
            const requestItem = this.closest('.request-item');
            alert('Request approved successfully');
            requestItem.style.opacity = '0.5';
            requestItem.style.pointerEvents = 'none';
            setTimeout(() => {
                requestItem.remove();
            }, 1000);
        });
    });

    document.querySelectorAll('.btn-reject').forEach(btn => {
        btn.addEventListener('click', function() {
            const requestItem = this.closest('.request-item');
            alert('Request rejected');
            requestItem.style.opacity = '0.5';
            requestItem.style.pointerEvents = 'none';
            setTimeout(() => {
                requestItem.remove();
            }, 1000);
        });
    });

    // Chat System Functionality
    const chatModal = document.getElementById('chatModal');
    const closeChat = document.getElementById('closeChat');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessage');
    const chatUserName = document.getElementById('chatUserName');
    
    // Sample chat data for demonstration
    const chatData = {
        'user_8921': [
            { sender: 'user', message: 'Hello, I have a question about my withdrawal request.', time: '2 min ago' },
            { sender: 'admin', message: 'Sure, what would you like to know?', time: '1 min ago' }
        ],
        'user_6543': [
            { sender: 'user', message: 'When will my deposit be processed? It\'s been over 24 hours.', time: '15 min ago' }
        ],
        'user_3210': [
            { sender: 'user', message: 'I need help with upgrading my account package to Platinum.', time: '1 hour ago' }
        ],
        'user_5678': [
            { sender: 'user', message: 'The system is not accepting my verification documents.', time: '2 hours ago' }
        ],
        'user_1234': [
            { sender: 'user', message: 'Can you explain the rewards program in more detail?', time: '3 hours ago' },
            { sender: 'admin', message: 'Our rewards program has three tiers based on your activity level.', time: '2 hours ago' },
            { sender: 'user', message: 'How do I qualify for the highest tier?', time: '1 hour ago' }
        ]
    };
    
    // Open chat when clicking on a user
    document.querySelectorAll('.chat-request').forEach(chat => {
        chat.addEventListener('click', function() {
            const user = this.getAttribute('data-user');
            openChat(user);
        });
    });
    
    // Function to open chat with a specific user
    function openChat(user) {
        chatUserName.textContent = user;
        chatMessages.innerHTML = '';
        
        // Load chat history for this user
        if (chatData[user]) {
            chatData[user].forEach(msg => {
                addMessageToChat(msg.sender, msg.message, msg.time);
            });
        }
        
        chatModal.classList.add('active');
    }
    
    // Close chat modal
    closeChat.addEventListener('click', function() {
        chatModal.classList.remove('active');
    });
    
    // Send message functionality
    sendMessageBtn.addEventListener('click', function() {
        const message = chatInput.value.trim();
        if (message) {
            const user = chatUserName.textContent;
            const time = 'Just now';
            
            // Add message to chat
            addMessageToChat('admin', message, time);
            
            // Simulate user response after a delay
            setTimeout(() => {
                const responses = [
                    'Thank you for your help!',
                    'I understand now, thanks.',
                    'When can I expect this to be resolved?',
                    'Could you provide more details?',
                    'That makes sense, thank you.'
                ];
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                addMessageToChat('user', randomResponse, 'Just now');
            }, 2000);
            
            // Clear input
            chatInput.value = '';
        }
    });
    
    // Allow sending message with Enter key
    chatInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessageBtn.click();
        }
    });
    
    // Function to add a message to the chat
    function addMessageToChat(sender, message, time) {
        const messageEl = document.createElement('div');
        messageEl.classList.add('message', sender);
        messageEl.innerHTML = `
            <div>${message}</div>
            <span class="message-time">${time}</span>
        `;
        chatMessages.appendChild(messageEl);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        
        // Add to chat data for persistence
        const user = chatUserName.textContent;
        if (!chatData[user]) {
            chatData[user] = [];
        }
        chatData[user].push({ sender, message, time });
    }
});