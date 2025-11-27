// Data for blockchain addresses
const blockchainAddresses = [
    { type: "Bitcoin (BTC)", value: "bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq" },
    { type: "Ethereum (ETH)", value: "0x742d35Cc6634C0532925a3b844Bc454e4438f44e" },
    { type: "USDT (TRC20)", value: "TNPZ1QYQY5XQJHUZN9S9KZ9K10DCF9KZ9K" },
    { type: "Litecoin (LTC)", value: "LSN5SqpECU1XmZJsnkYQ1w4QYqQ9Y2YQ9Y" },
    { type: "Bitcoin Cash (BCH)", value: "qpm2qsznhks23z7629mms6s4cwef74vcwvy22gdx6a" }
];

// Data for investment packages with minimum amounts
const investmentPackages = [
    {
        name: "Bronze",
        profit: "8.5%",
        range: "$100 - $999",
        minAmount: 100,
        maxAmount: 999,
        daily: "0.023%",
        features: [
            "Basic analytics dashboard",
            "Email support",
            "Weekly market updates",
            "24/7 account access"
        ]
    },
    {
        name: "Silver",
        profit: "10.2%",
        range: "$1,000 - $4,999",
        minAmount: 1000,
        maxAmount: 4999,
        daily: "0.028%",
        features: [
            "Advanced analytics tools",
            "Priority support",
            "Monthly reports",
            "Personal consultant",
            "Risk management"
        ]
    },
    {
        name: "Gold",
        profit: "12.8%",
        range: "$5,000 - $14,999",
        minAmount: 5000,
        maxAmount: 14999,
        daily: "0.035%",
        features: [
            "Premium analytics suite",
            "24/7 dedicated support",
            "Weekly reports",
            "VIP webinars",
            "Account protection"
        ]
    },
    {
        name: "Platinum",
        profit: "15.5%",
        range: "$15,000 - $49,999",
        minAmount: 15000,
        maxAmount: 49999,
        daily: "0.042%",
        features: [
            "Advanced trading tools",
            "Personal account manager",
            "Daily reports",
            "Private sessions",
            "Insurance coverage"
        ]
    },
    {
        name: "Diamond",
        profit: "18.2%",
        range: "$50,000 - $500,000+",
        minAmount: 50000,
        maxAmount: 500000,
        daily: "0.05%",
        features: [
            "All premium features",
            "Dedicated support team",
            "Custom solutions",
            "Personalized strategy",
            "Highest priority execution"
        ]
    }
];

// Valid voucher codes (in real app, these come from database)
const validVouchers = new Set([
    "VOUCHER-2024-ABC123",
    "VOUCHER-2024-DEF456", 
    "VOUCHER-2024-GHI789",
    "VOUCHER-2024-JKL012",
    "VOUCHER-2024-MNO345"
]);

const usedVouchers = new Set();

// User's investment data
let userInvestment = {
    amount: 0,
    package: null,
    transactionId: "",
    status: "pending",
    method: "blockchain", // blockchain or voucher
    voucherVerified: false
};

// Create faster golden stars animation
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 1500;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random size between 1px and 3px
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Random position
        star.style.left = `${Math.random() * 100}vw`;
        star.style.top = `${Math.random() * 100}vh`;
        
        // Faster animation (30s to 80s duration)
        const duration = Math.random() * 50 + 30;
        star.style.animationDuration = `${duration}s`;
        
        // Random delay
        star.style.animationDelay = `${Math.random() * 10}s`;
        
        starsContainer.appendChild(star);
    }
}

// Setup investment method toggle
function setupMethodToggle() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    const methodDescription = document.getElementById('methodDescription');
    const voucherAuth = document.getElementById('voucherAuth');
    const blockchainCard = document.getElementById('blockchainCard');
    const paymentProofCard = document.getElementById('paymentProofCard');

    toggleButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            toggleButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const method = this.getAttribute('data-method');
            userInvestment.method = method;
            
            // Update UI based on method
            if (method === 'blockchain') {
                methodDescription.textContent = 'Invest using cryptocurrency through blockchain network';
                voucherAuth.style.display = 'none';
                blockchainCard.style.display = 'block';
                paymentProofCard.style.display = 'block';
            } else {
                methodDescription.textContent = 'Invest using voucher code - instant deposit';
                voucherAuth.style.display = 'block';
                blockchainCard.style.display = 'none';
                paymentProofCard.style.display = 'none';
                
                // Reset voucher verification
                userInvestment.voucherVerified = false;
                document.getElementById('authStatus').innerHTML = '';
            }
        });
    });
}

// Setup voucher verification
function setupVoucherVerification() {
    document.getElementById('verifyVoucher').addEventListener('click', function() {
        const voucherCode = document.getElementById('voucherCode').value.trim();
        const authStatus = document.getElementById('authStatus');
        const amountInput = document.getElementById('investmentAmount');
        const enteredAmount = parseInt(amountInput.value);
        
        if (!enteredAmount || enteredAmount < 100) {
            authStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter valid amount (min $100)';
            authStatus.className = 'auth-status error';
            return;
        }
        
        if (!voucherCode) {
            authStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i> Please enter voucher code';
            authStatus.className = 'auth-status error';
            return;
        }
        
        // Check if voucher is valid and not used
        if (validVouchers.has(voucherCode) && !usedVouchers.has(voucherCode)) {
            // Mark voucher as used
            usedVouchers.add(voucherCode);
            userInvestment.voucherVerified = true;
            userInvestment.transactionId = `VOUCHER-${voucherCode}`;
            
            authStatus.innerHTML = '<i class="fas fa-check-circle"></i> Voucher verified successfully! Deposit completed.';
            authStatus.className = 'auth-status success';
            
            // Automatically submit investment for voucher method
            setTimeout(() => {
                submitVoucherInvestment(enteredAmount, voucherCode);
            }, 1500);
            
        } else if (usedVouchers.has(voucherCode)) {
            authStatus.innerHTML = '<i class="fas fa-times-circle"></i> This voucher has already been used';
            authStatus.className = 'auth-status error';
            userInvestment.voucherVerified = false;
        } else {
            authStatus.innerHTML = '<i class="fas fa-times-circle"></i> Invalid voucher code';
            authStatus.className = 'auth-status error';
            userInvestment.voucherVerified = false;
        }
    });
}

// Submit voucher investment
function submitVoucherInvestment(amount, voucherCode) {
    // Determine which package this amount falls into
    let selectedPackage = '';
    if (amount >= 50000) selectedPackage = 'Diamond';
    else if (amount >= 15000) selectedPackage = 'Platinum';
    else if (amount >= 5000) selectedPackage = 'Gold';
    else if (amount >= 1000) selectedPackage = 'Silver';
    else selectedPackage = 'Bronze';
    
    // Update user investment data
    userInvestment = {
        amount: amount,
        package: selectedPackage,
        transactionId: `VOUCHER-${voucherCode}`,
        status: "approved", // Voucher deposits are auto-approved
        method: "voucher",
        voucherVerified: true
    };
    
    // Show success message
    alert(`✅ Voucher deposit successful! $${amount} has been added to your account.`);
    
    // Show pending request with approved status
    showPendingRequest(selectedPackage, amount, `VOUCHER-${voucherCode}`);
    
    // Update activate buttons
    updateActivateButtons();
    
    // Reset form
    document.getElementById('investmentAmount').value = '';
    document.getElementById('voucherCode').value = '';
}

// Populate blockchain addresses
function populateAddresses() {
    const container = document.getElementById('addressesContainer');
    
    blockchainAddresses.forEach(address => {
        const addressItem = document.createElement('div');
        addressItem.className = 'address-item';
        
        addressItem.innerHTML = `
            <div class="address-type">${address.type}</div>
            <div class="address-value">${address.value}</div>
            <button class="copy-address-btn">
                <i class="fas fa-copy"></i> Copy
            </button>
        `;
        
        container.appendChild(addressItem);
        
        // Add click event to the copy button
        const copyBtn = addressItem.querySelector('.copy-address-btn');
        copyBtn.addEventListener('click', () => copyToClipboard(address.value));
    });
}

// Populate investment packages with activate buttons
function populatePackages() {
    const container = document.getElementById('packagesGrid');
    
    investmentPackages.forEach(pkg => {
        const packageCard = document.createElement('div');
        packageCard.className = `package-card ${pkg.name.toLowerCase()}`;
        
        // Create features list
        const featuresList = pkg.features.map(feature => `
            <li>
                <i class="fas fa-check"></i>
                ${feature}
            </li>
        `).join('');
        
        packageCard.innerHTML = `
            <div class="corner-bottom"></div>
            <div class="package-header">
                <h3 class="package-name">${pkg.name}</h3>
                <div class="package-profit">${pkg.profit}</div>
            </div>
            <div class="package-body">
                <div class="investment-range">
                    <div class="investment-label">Investment Range</div>
                    <div class="investment-value">${pkg.range}</div>
                </div>
                <div class="profit-ratio">Daily: ${pkg.daily}</div>
                <ul class="package-features">
                    ${featuresList}
                </ul>
                <button class="invest-btn" data-package="${pkg.name}">
                    Invest in ${pkg.name}
                </button>
                <button class="activate-plan-btn" data-package="${pkg.name}" disabled>
                    <i class="fas fa-bolt"></i> Activate Plan
                </button>
            </div>
        `;
        
        container.appendChild(packageCard);
        
        // Add click event to the invest button
        const investBtn = packageCard.querySelector('.invest-btn');
        investBtn.addEventListener('click', () => {
            document.getElementById('investmentAmount').value = pkg.minAmount;
            document.getElementById('investmentAmount').focus();
            document.querySelector('.amount-card').scrollIntoView({ behavior: 'smooth' });
        });

        // Add click event to the activate button
        const activateBtn = packageCard.querySelector('.activate-plan-btn');
        activateBtn.addEventListener('click', () => {
            checkPlanActivation(pkg);
        });
    });
}

// Check if user can activate the plan
function checkPlanActivation(pkg) {
    if (userInvestment.status !== "approved") {
        showBalanceModal("Your investment request is still pending approval.");
        return;
    }

    if (userInvestment.package !== pkg.name) {
        showBalanceModal("This plan does not match your approved investment package.");
        return;
    }

    if (userInvestment.amount >= pkg.minAmount && userInvestment.amount <= pkg.maxAmount) {
        showActivationModal(pkg);
    } else {
        showBalanceModal(`Your investment amount ($${userInvestment.amount}) does not match the ${pkg.name} plan requirements (${pkg.range}).`);
    }
}

// Show activation confirmation modal
function showActivationModal(pkg) {
    const modal = document.getElementById('activationModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');
    
    modalTitle.textContent = `Activate ${pkg.name} Plan`;
    modalMessage.textContent = `Are you sure you want to activate your ${pkg.name} investment plan with $${userInvestment.amount}?`;
    
    modal.style.display = 'block';
    
    // Set up confirmation button
    document.getElementById('confirmActivation').onclick = () => {
        activateUserPlan(pkg);
        modal.style.display = 'none';
    };
    
    // Set up cancel button
    document.getElementById('cancelActivation').onclick = () => {
        modal.style.display = 'none';
    };
}

// Show insufficient balance modal
function showBalanceModal(message) {
    const modal = document.getElementById('balanceModal');
    const balanceMessage = document.getElementById('balanceMessage');
    
    balanceMessage.textContent = message;
    modal.style.display = 'block';
    
    // Set up close button
    document.getElementById('closeBalanceModal').onclick = () => {
        modal.style.display = 'none';
    };
}

// Activate user's plan
function activateUserPlan(pkg) {
    // In a real app, you would send this to the server
    console.log('Plan activated:', {
        package: pkg.name,
        amount: userInvestment.amount,
        transactionId: userInvestment.transactionId,
        method: userInvestment.method
    });
    
    // Show success message
    alert(`🎉 Congratulations! Your ${pkg.name} plan has been successfully activated!`);
    
    // Update UI
    updateActivateButtons();
}

// Update activate buttons based on user investment
function updateActivateButtons() {
    const activateButtons = document.querySelectorAll('.activate-plan-btn');
    
    activateButtons.forEach(btn => {
        const packageName = btn.getAttribute('data-package');
        
        if (userInvestment.status === "approved" && userInvestment.package === packageName) {
            btn.disabled = false;
            btn.innerHTML = `<i class="fas fa-bolt"></i> Activate ${packageName} Plan`;
        } else {
            btn.disabled = true;
        }
    });
}

// Toggle blockchain addresses visibility
function setupAddressToggle() {
    document.getElementById('toggleAddresses').addEventListener('click', function() {
        const container = document.getElementById('addressesContainer');
        const icon = document.getElementById('toggleIcon');
        
        container.classList.toggle('show');
        icon.classList.toggle('fa-chevron-down');
        icon.classList.toggle('fa-chevron-up');
    });
}

// Handle file upload display
function setupFileUpload() {
    document.getElementById('paymentProof').addEventListener('change', function() {
        const fileName = this.files[0] ? this.files[0].name : 'No file selected';
        document.getElementById('fileName').textContent = fileName;
    });
}

// Generate random transaction ID
function generateTxId() {
    const chars = '0123456789ABCDEF';
    let result = 'TX-';
    for (let i = 0; i < 10; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

// Show pending request
function showPendingRequest(packageName, amount, transactionId) {
    const pendingCard = document.getElementById('pendingRequestCard');
    const today = new Date().toISOString().split('T')[0];
    const txId = transactionId || generateTxId();
    
    document.getElementById('requestPackage').textContent = packageName;
    document.getElementById('requestAmount').textContent = '$' + amount;
    document.getElementById('requestDate').textContent = today;
    document.getElementById('requestTxId').textContent = txId;
    document.getElementById('requestMethod').textContent = userInvestment.method === 'voucher' ? 'Voucher' : 'Blockchain';
    
    // Update status based on method
    const statusElement = document.querySelector('.request-status');
    if (userInvestment.method === 'voucher') {
        statusElement.innerHTML = '<i class="fas fa-check-circle"></i> Deposit Successful - Ready to Activate';
        statusElement.style.color = 'var(--green)';
    } else {
        statusElement.innerHTML = '<i class="fas fa-sync-alt"></i> Waiting for CEO approval';
        statusElement.style.color = 'var(--light-gold)';
    }
    
    pendingCard.style.display = 'block';
    pendingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Handle investment submission (for blockchain method)
function handleInvestmentSubmit() {
    const amountInput = document.getElementById('investmentAmount');
    const fileInput = document.getElementById('paymentProof');
    const transactionIdInput = document.getElementById('transactionId');
    const minAmount = parseInt(document.getElementById('minInvestment').textContent.replace('$', ''));
    const enteredAmount = parseInt(amountInput.value);
    const transactionId = transactionIdInput.value.trim();
    
    if (!enteredAmount || enteredAmount < minAmount) {
        alert(`Please enter an amount of at least ${document.getElementById('minInvestment').textContent}`);
        return;
    }
    
    if (!transactionId) {
        alert('Please enter your transaction ID');
        return;
    }
    
    if (!fileInput.files || fileInput.files.length === 0) {
        alert('Please upload a payment screenshot');
        return;
    }
    
    // Determine which package this amount falls into
    let selectedPackage = '';
    if (enteredAmount >= 50000) selectedPackage = 'Diamond';
    else if (enteredAmount >= 15000) selectedPackage = 'Platinum';
    else if (enteredAmount >= 5000) selectedPackage = 'Gold';
    else if (enteredAmount >= 1000) selectedPackage = 'Silver';
    else selectedPackage = 'Bronze';
    
    // Update user investment data
    userInvestment = {
        amount: enteredAmount,
        package: selectedPackage,
        transactionId: transactionId,
        status: "pending",
        method: "blockchain",
        voucherVerified: false
    };
    
    // Show pending request
    showPendingRequest(selectedPackage, enteredAmount, transactionId);
    
    // In a real app, you would send this data to the server
    console.log('Investment submitted:', userInvestment);
    
    // Reset form
    amountInput.value = '';
    transactionIdInput.value = '';
    fileInput.value = '';
    document.getElementById('fileName').textContent = 'No file selected';
    
    // Simulate approval after 3 seconds (for demo)
    setTimeout(() => {
        userInvestment.status = "approved";
        updateActivateButtons();
        alert('✅ Your investment has been approved! You can now activate your plan.');
    }, 3000);
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => {
            alert('Address copied to clipboard!');
        })
        .catch(err => {
            console.error('Failed to copy: ', err);
        });
}

// Initialize the application
function init() {
    createStars();
    populateAddresses();
    populatePackages();
    setupMethodToggle();
    setupVoucherVerification();
    setupAddressToggle();
    setupFileUpload();
    
    // Add event listeners
    document.getElementById('submitInvestment').addEventListener('click', handleInvestmentSubmit);
    
    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        const activationModal = document.getElementById('activationModal');
        const balanceModal = document.getElementById('balanceModal');
        
        if (e.target === activationModal) {
            activationModal.style.display = 'none';
        }
        if (e.target === balanceModal) {
            balanceModal.style.display = 'none';
        }
    });
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init);