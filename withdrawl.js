// Create falling stars with 20x faster animation
document.addEventListener('DOMContentLoaded', function() {
    const starsContainer = document.getElementById('stars');
    const starCount = 1500;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Random size between 1 and 3 pixels
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        
        // Random position
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Random animation duration between 2.5s and 7.5s (20x faster than original)
        const duration = (Math.random() * 5 + 2.5); // Original was 50-150s
        star.style.animationDuration = `${duration}s`;
        
        // Random delay
        star.style.animationDelay = `${Math.random() * 5}s`; // Reduced delay range
        
        starsContainer.appendChild(star);
    }
    
    // Minimum withdrawal amount (editable from admin panel)
    const MIN_WITHDRAWAL = 100; // USDT
    
    // Sample blockchain networks (only USDT networks)
    const blockchainNetworks = [
        { id: 'bep20', name: 'BEP20 (USDT)' },
        { id: 'trc20', name: 'TRC20 (USDT)' },
        { id: 'erc20', name: 'ERC20 (USDT)' }
    ];
    
    // Set minimum withdrawal amount (kept in one line)
    document.getElementById('minAmount').textContent = `${MIN_WITHDRAWAL} USDT`;
    
    // Voucher System Variables
    let activeVouchers = [];
    
    // Populate blockchain options
    const blockchainOptions = document.getElementById('blockchainOptions');
    blockchainNetworks.forEach(network => {
        const option = document.createElement('div');
        option.classList.add('blockchain-option');
        option.textContent = network.name;
        option.dataset.id = network.id;
        blockchainOptions.appendChild(option);
    });
    
    // Withdrawal Method Selection
    let selectedMethod = 'blockchain';
    const methodOptions = document.querySelectorAll('.method-option');
    
    methodOptions.forEach(option => {
        option.addEventListener('click', () => {
            methodOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            selectedMethod = option.dataset.method;
            
            if (selectedMethod === 'blockchain') {
                document.getElementById('blockchainSection').style.display = 'block';
                document.getElementById('voucherSection').style.display = 'none';
            } else {
                document.getElementById('blockchainSection').style.display = 'none';
                document.getElementById('voucherSection').style.display = 'block';
                updateVoucherDisplay();
            }
            
            checkFormCompletion();
        });
    });
    
    // Set default method
    methodOptions[0].classList.add('selected');
    
    // Generate High Security Voucher Code
    function generateVoucherCode() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = 'VCH-';
        for (let i = 0; i < 12; i++) {
            if (i > 0 && i % 4 === 0) code += '-';
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }
    
    // Update Voucher Display
    function updateVoucherDisplay() {
        const amount = parseFloat(document.getElementById('amount').value) || 0;
        document.getElementById('voucherAmountDisplay').textContent = amount.toFixed(2) + ' USDT';
        
        if (amount >= MIN_WITHDRAWAL) {
            document.getElementById('voucherStatus').textContent = 'Ready to Generate';
            document.getElementById('voucherStatus').style.color = 'var(--success-green)';
        } else {
            document.getElementById('voucherStatus').textContent = 'Minimum $100 Required';
            document.getElementById('voucherStatus').style.color = 'var(--danger-red)';
        }
    }
    
    // Generate voucher button
    document.getElementById('generateTokenBtn').addEventListener('click', function() {
        const amount = parseFloat(document.getElementById('amount').value) || 0;
        
        if (amount < MIN_WITHDRAWAL) {
            alert(`Minimum voucher amount is ${MIN_WITHDRAWAL} USDT`);
            return;
        }
        
        const voucherCode = generateVoucherCode();
        const expiryTime = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours from now
        
        document.getElementById('generatedToken').textContent = voucherCode;
        document.getElementById('voucherStatus').textContent = 'Active - Ready to Use';
        document.getElementById('voucherStatus').style.color = 'var(--success-green)';
        
        // Add to active vouchers
        activeVouchers.push({
            code: voucherCode,
            amount: amount,
            expiry: expiryTime,
            status: 'active'
        });
        
        updateActiveVouchers();
        checkFormCompletion();
    });
    
    // Copy voucher code
    document.getElementById('copyTokenBtn').addEventListener('click', function() {
        const tokenText = document.getElementById('generatedToken').textContent;
        if (tokenText !== 'Not Generated') {
            navigator.clipboard.writeText(tokenText).then(() => {
                const originalText = this.textContent;
                this.textContent = '✅ Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            });
        }
    });
    
    // Update active vouchers display
    function updateActiveVouchers() {
        const container = document.getElementById('activeVouchers');
        container.innerHTML = '';
        
        activeVouchers.forEach(voucher => {
            const voucherCard = document.createElement('div');
            voucherCard.classList.add('voucher-card');
            
            const isExpired = new Date() > voucher.expiry;
            const status = isExpired ? 'expired' : voucher.status;
            
            voucherCard.innerHTML = `
                <div class="voucher-header">
                    <div class="voucher-amount">${voucher.amount} USDT</div>
                    <div class="voucher-code">${voucher.code}</div>
                </div>
                <div style="display: flex; justify-content: space-between; align-items: center;">
                    <div class="token-info">
                        ⏰ Expires: ${voucher.expiry.toLocaleString()}
                    </div>
                    <div class="voucher-status status-${status}">${status}</div>
                </div>
            `;
            
            container.appendChild(voucherCard);
        });
        
        if (activeVouchers.length === 0) {
            container.innerHTML = '<div class="token-info" style="text-align: center; padding: 2rem;">🎫 No active vouchers generated yet</div>';
        }
    }
    
    // Simulate withdrawable amount (in real app, this would come from backend)
    function updateWithdrawableAmount() {
        const userBalance = 2500; // This would come from backend
        const amount = parseFloat(document.getElementById('amount').value) || 0;
        const withdrawableAmount = Math.min(amount, userBalance);
        document.getElementById('withdrawableAmount').textContent = `${withdrawableAmount.toFixed(2)} USDT`;
        
        if (selectedMethod === 'voucher') {
            updateVoucherDisplay();
        }
    }
    
    // Toggle blockchain options
    const blockchainToggle = document.getElementById('blockchainToggle');
    const selectedBlockchain = document.getElementById('selectedBlockchain');
    
    blockchainToggle.addEventListener('click', () => {
        blockchainOptions.classList.toggle('show');
    });
    
    // Select blockchain option
    document.querySelectorAll('.blockchain-option').forEach(option => {
        option.addEventListener('click', () => {
            selectedBlockchain.textContent = option.textContent;
            blockchainOptions.classList.remove('show');
            document.getElementById('walletAddressGroup').style.display = 'block';
            checkFormCompletion();
        });
    });
    
    // Close blockchain options when clicking outside
    document.addEventListener('click', (e) => {
        if (!blockchainToggle.contains(e.target) && !blockchainOptions.contains(e.target)) {
            blockchainOptions.classList.remove('show');
        }
    });
    
    // Check if form is complete to enable submit button
    function checkFormCompletion() {
        const amount = parseFloat(document.getElementById('amount').value) || 0;
        const blockchainSelected = selectedBlockchain.textContent !== 'Select a blockchain';
        const walletAddress = document.getElementById('walletAddress').value;
        const voucherGenerated = document.getElementById('generatedToken').textContent !== 'Not Generated';
        
        // Validate minimum amount
        const isValidAmount = amount >= MIN_WITHDRAWAL;
        
        let isFormComplete = false;
        
        if (selectedMethod === 'blockchain') {
            isFormComplete = isValidAmount && blockchainSelected && walletAddress;
        } else {
            isFormComplete = isValidAmount && voucherGenerated;
        }
        
        document.getElementById('submitBtn').disabled = !isFormComplete;
        updateWithdrawableAmount();
    }
    
    document.getElementById('amount').addEventListener('input', checkFormCompletion);
    document.getElementById('walletAddress').addEventListener('input', checkFormCompletion);
    
    // Form submission
    document.getElementById('submitBtn').addEventListener('click', () => {
        const withdrawalForm = document.getElementById('withdrawalForm');
        const processing = document.getElementById('processing');
        
        withdrawalForm.style.display = 'none';
        processing.style.display = 'block';
        
        // In a real app, you would send this data to your server
        const withdrawalData = {
            method: selectedMethod,
            amount: document.getElementById('amount').value + ' USDT',
            blockchain: selectedMethod === 'blockchain' ? selectedBlockchain.textContent : null,
            walletAddress: selectedMethod === 'blockchain' ? document.getElementById('walletAddress').value : null,
            voucherCode: selectedMethod === 'voucher' ? document.getElementById('generatedToken').textContent : null,
            status: 'pending',
            date: new Date().toLocaleString()
        };
        
        // Simulate processing delay
        setTimeout(() => {
            // Add to history
            addToHistory(withdrawalData);
            
            // Reset form
            withdrawalForm.style.display = 'block';
            processing.style.display = 'none';
            document.getElementById('amount').value = '';
            selectedBlockchain.textContent = 'Select a blockchain';
            document.getElementById('walletAddress').value = '';
            document.getElementById('walletAddressGroup').style.display = 'none';
            document.getElementById('generatedToken').textContent = 'Not Generated';
            document.getElementById('voucherStatus').textContent = 'Ready to Generate';
            document.getElementById('submitBtn').disabled = true;
            
            // Add to recent withdrawals if amount is >= $100
            if (parseFloat(withdrawalData.amount) >= 100) {
                addToRecent(withdrawalData);
            }
        }, 3000);
    });
    
    // Sample history data (USDT only, all >= $100)
    const historyData = [
        { amount: '150 USDT', wallet: 'TYq...', date: '2023-05-14 09:15', status: 'completed' },
        { amount: '250 USDT', wallet: '0x8...', date: '2023-05-12 18:45', status: 'completed' },
        { amount: '100 USDT', wallet: 'bnb...', date: '2023-05-10 11:20', status: 'completed' },
        { amount: '500 USDT', wallet: 'TNP...', date: '2023-05-08 16:30', status: 'completed' }
    ];
    
    // Sample recent withdrawals (all >= $100)
    let recentWithdrawals = [
        { amount: '120 USDT', wallet: '0x7...' },
        { amount: '200 USDT', wallet: 'TYq...' },
        { amount: '150 USDT', wallet: 'bnb...' },
        { amount: '300 USDT', wallet: 'TNP...' },
        { amount: '100 USDT', wallet: '0x8...' }
    ];
    
    // Network connection status
    let isOnline = true;
    let updateInterval;
    
    // Check network status
    function checkNetworkStatus() {
        isOnline = navigator.onLine;
        const networkStatus = document.getElementById('networkStatus');
        
        if (isOnline) {
            networkStatus.className = 'network-status network-online';
            networkStatus.innerHTML = '<div class="network-indicator online"></div><span>Online - Live Updates</span>';
            startAutoUpdate();
        } else {
            networkStatus.className = 'network-status network-offline';
            networkStatus.innerHTML = '<div class="network-indicator offline"></div><span>Offline - Updates Paused</span>';
            stopAutoUpdate();
        }
    }
    
    // Start auto-updating recent withdrawals
    function startAutoUpdate() {
        if (!updateInterval) {
            updateInterval = setInterval(autoUpdateRecent, 5000);
        }
    }
    
    // Stop auto-updating
    function stopAutoUpdate() {
        if (updateInterval) {
            clearInterval(updateInterval);
            updateInterval = null;
        }
    }
    
    // Auto-update recent withdrawals (70% $100-$2000, 30% $2000+)
    function autoUpdateRecent() {
        if (!isOnline) return;
        
        // Generate amount based on 70/30 distribution
        let newAmount;
        const isLargeAmount = Math.random() < 0.3; // 30% chance for >$2000
        
        if (isLargeAmount) {
            // $2000-$5000 (30%)
            newAmount = `${Math.floor(Math.random() * 3000) + 2000} USDT`;
        } else {
            // $100-$2000 (70%)
            newAmount = `${Math.floor(Math.random() * 1900) + 100} USDT`;
        }
        
        // Generate a random wallet prefix (first 3 characters)
        const newWallet = generateRandomWalletPrefix() + '...';
        
        // Create new withdrawal
        const newItem = {
            amount: newAmount,
            wallet: newWallet
        };
        
        // Add to recent withdrawals
        recentWithdrawals.unshift(newItem);
        
        // Keep only the last 5 items
        if (recentWithdrawals.length > 5) {
            recentWithdrawals.pop();
        }
        
        // Update the display
        populateRecent();
    }
    
    // Generate random wallet prefix (3 characters)
    function generateRandomWalletPrefix() {
        const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
        let result = '';
        for (let i = 0; i < 3; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }
    
    // Populate history
    function populateHistory() {
        const historyContainer = document.getElementById('withdrawalHistory');
        historyContainer.innerHTML = ''; // Clear existing
        
        historyData.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.classList.add('history-item');
            
            historyItem.innerHTML = `
                <div class="history-amount">${item.amount}</div>
                <div class="history-wallet">${item.wallet}</div>
                <div>
                    <div>${item.date}</div>
                    <div class="history-status status-${item.status}">${item.status}</div>
                </div>
            `;
            
            historyContainer.appendChild(historyItem);
        });
    }
    
    // Populate recent withdrawals with new layout
    function populateRecent() {
        const recentContainer = document.getElementById('recentWithdrawals');
        recentContainer.innerHTML = ''; // Clear existing
        
        recentWithdrawals.forEach(item => {
            const recentItem = document.createElement('div');
            recentItem.classList.add('recent-item');
            
            recentItem.innerHTML = `
                <div class="recent-amount">${item.amount}</div>
                <div class="recent-wallet">${item.wallet}</div>
                <div class="recent-label">Withdrawal</div>
            `;
            
            recentContainer.appendChild(recentItem);
        });
    }
    
    // Add new item to history
    function addToHistory(data) {
        const historyContainer = document.getElementById('withdrawalHistory');
        const historyItem = document.createElement('div');
        historyItem.classList.add('history-item');
        
        let displayInfo = '';
        if (data.method === 'blockchain') {
            // Format wallet address (show first 3 characters with dots)
            const formattedWallet = data.walletAddress.length > 3 
                ? `${data.walletAddress.substring(0, 3)}...`
                : data.walletAddress + '...';
            displayInfo = `<div class="history-wallet">${formattedWallet}</div>`;
        } else if (data.method === 'voucher') {
            displayInfo = `<div class="history-wallet" style="color: var(--accent-gold);">🎫 Voucher: ${data.voucherCode.substring(0, 8)}...</div>`;
        }
        
        historyItem.innerHTML = `
            <div class="history-amount">${data.amount}</div>
            ${displayInfo}
            <div>
                <div>${data.date}</div>
                <div class="history-status status-${data.status}">${data.status}</div>
            </div>
        `;
        
        historyContainer.insertBefore(historyItem, historyContainer.firstChild);
    }
    
    // Add new item to recent withdrawals (only if >= $100)
    function addToRecent(data) {
        const amount = parseFloat(data.amount);
        if (amount < 100) return;
        
        const recentContainer = document.getElementById('recentWithdrawals');
        const recentItem = document.createElement('div');
        recentItem.classList.add('recent-item');
        
        let displayInfo = '';
        if (data.method === 'blockchain') {
            // Format wallet address (show first 3 characters with dots)
            const formattedWallet = data.walletAddress.length > 3 
                ? `${data.walletAddress.substring(0, 3)}...`
                : data.walletAddress + '...';
            displayInfo = `<div class="recent-wallet">${formattedWallet}</div>`;
        } else {
            displayInfo = `<div class="recent-wallet" style="color: var(--accent-gold);">🎫 Voucher System</div>`;
        }
        
        recentItem.innerHTML = `
            <div class="recent-amount">${data.amount}</div>
            ${displayInfo}
            <div class="recent-label">Withdrawal</div>
        `;
        
        // Add to recent withdrawals list
        recentWithdrawals.unshift({
            amount: data.amount,
            wallet: data.method === 'blockchain' ? formattedWallet : 'Voucher System'
        });
        
        // Keep only the 5 most recent items
        if (recentWithdrawals.length > 5) {
            recentWithdrawals.pop();
        }
        
        // Update the display
        populateRecent();
    }
    
    // Initialize the page
    function init() {
        populateHistory();
        populateRecent();
        checkNetworkStatus();
        startAutoUpdate();
        updateWithdrawableAmount();
        updateActiveVouchers();
        
        // Listen for network status changes
        window.addEventListener('online', checkNetworkStatus);
        window.addEventListener('offline', checkNetworkStatus);
    }
    
    // Run initialization when DOM is fully loaded
    init();
});