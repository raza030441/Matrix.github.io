// Global arrays to store packages
let investmentPackages = [];
let teamLeadership = [];

document.addEventListener('DOMContentLoaded', function() {
    // Initialize with default data
    investmentPackages = [
        {
            id: 'bronze',
            title: 'Starter (Bronze)',
            icon: 'seedling',
            minInvest: 0,
            maxInvest: 100,
            referralCommission: 5,
            teamCommissions: [3, 1, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5],
            active: true,
            levelsCount: 10
        },
        {
            id: 'silver',
            title: 'Silver',
            icon: 'award',
            minInvest: 100,
            maxInvest: 500,
            referralCommission: 7,
            teamCommissions: [5, 2, 1, 1, 1, 0.5, 0.5, 0.5, 0.5, 0.5],
            active: true,
            levelsCount: 10
        },
        {
            id: 'gold',
            title: 'Gold',
            icon: 'crown',
            minInvest: 500,
            maxInvest: 2000,
            referralCommission: 10,
            teamCommissions: [7, 3, 2, 1, 1, 1, 0.5, 0.5, 0.5, 0.5],
            active: true,
            levelsCount: 10
        },
        {
            id: 'platinum',
            title: 'Platinum',
            icon: 'gem',
            minInvest: 2000,
            maxInvest: 5000,
            referralCommission: 12,
            teamCommissions: [10, 5, 3, 2, 1, 1, 1, 0.5, 0.5, 0.5],
            active: true,
            levelsCount: 10
        },
        {
            id: 'diamond',
            title: 'Diamond',
            icon: 'diamond',
            minInvest: 5000,
            maxInvest: null,
            referralCommission: 15,
            teamCommissions: [12, 7, 5, 3, 2, 1, 1, 1, 0.5, 0.5],
            active: true,
            levelsCount: 10
        }
    ];

    teamLeadership = [
        {
            id: 'team-leader',
            title: 'Team Leader',
            icon: 'users',
            minMembers: 5,
            minVolume: 500,
            badgeText: 'Team Leader',
            active: true
        },
        {
            id: 'supervisor',
            title: 'Supervisor',
            icon: 'user-tie',
            minMembers: 15,
            minVolume: 2000,
            badgeText: 'Supervisor',
            active: true
        },
        {
            id: 'director',
            title: 'Director',
            icon: 'chess-king',
            minMembers: 50,
            minVolume: 10000,
            badgeText: 'Director',
            active: true
        }
    ];

    renderAllPackages();
});

function renderAllPackages() {
    // Render Investment Packages
    const investmentContainer = document.getElementById('investmentPackages');
    investmentContainer.innerHTML = '';
    investmentPackages.forEach(pkg => {
        investmentContainer.appendChild(createPackageCard(pkg, 'investment'));
    });

    // Render Team Leadership
    const teamContainer = document.getElementById('teamLeadership');
    teamContainer.innerHTML = '';
    teamLeadership.forEach(team => {
        teamContainer.appendChild(createPackageCard(team, 'team'));
    });
}

// Create Package Card
function createPackageCard(data, type) {
    const card = document.createElement('div');
    card.className = `package-card ${data.id} ${data.active ? '' : 'inactive'}`;
    
    // Package Header
    const header = document.createElement('div');
    header.className = 'package-header';
    
    const icon = document.createElement('div');
    icon.className = 'package-icon';
    icon.innerHTML = `<i class="fas fa-${data.icon}"></i>`;
    
    const title = document.createElement('h2');
    title.className = 'package-title';
    title.textContent = data.title;
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
    deleteBtn.onclick = () => deletePackage(data.id, type);
    
    header.appendChild(icon);
    header.appendChild(title);
    header.appendChild(deleteBtn);
    card.appendChild(header);
    
    if (type === 'investment') {
        // Investment Range
        const rangeGroup = document.createElement('div');
        rangeGroup.className = 'form-group';
        rangeGroup.innerHTML = `
            <label class="form-label">Investment Range ($)</label>
            <div style="display: flex; gap: 10px;">
                <input type="number" class="form-control" value="${data.minInvest}" placeholder="Min" onchange="updatePackage('${data.id}', 'minInvest', this.value)">
                <input type="number" class="form-control" value="${data.maxInvest || ''}" placeholder="${data.maxInvest ? 'Max' : 'No max'}" onchange="updatePackage('${data.id}', 'maxInvest', this.value)">
            </div>
        `;
        card.appendChild(rangeGroup);
        
        // Referral Commission
        const referralSection = document.createElement('div');
        referralSection.className = 'commission-section';
        referralSection.innerHTML = `
            <h3 class="commission-title">
                <i class="fas fa-handshake"></i> Referral Commission
            </h3>
            <div class="form-group">
                <label class="form-label">Direct Referral (%)</label>
                <input type="number" class="form-control" value="${data.referralCommission}" onchange="updatePackage('${data.id}', 'referralCommission', this.value)">
            </div>
        `;
        card.appendChild(referralSection);
        
        // Team Bonus with Levels Control
        const teamSection = document.createElement('div');
        teamSection.className = 'commission-section';
        
        let teamHTML = `
            <h3 class="commission-title">
                <i class="fas fa-users"></i> Team Bonus
            </h3>
            <div class="levels-control">
                <label>Number of Levels:</label>
                <select onchange="updateLevelsCount('${data.id}', this.value)">
        `;
        
        // Add options from 1 to 10
        for (let i = 1; i <= 10; i++) {
            teamHTML += `<option value="${i}" ${data.levelsCount === i ? 'selected' : ''}>${i}</option>`;
        }
        
        teamHTML += `
                </select>
            </div>
            <div class="commission-levels">
        `;
        
        // Show only the selected number of levels
        for (let i = 0; i < data.levelsCount; i++) {
            const commission = data.teamCommissions[i] || 0;
            teamHTML += `
                <div class="form-group">
                    <label class="form-label">Level ${i+1} ${i === 0 ? '(Direct)' : ''} (%)</label>
                    <input type="number" class="form-control" value="${commission}" step="0.1" onchange="updateTeamCommission('${data.id}', ${i}, this.value)">
                </div>
            `;
        }
        
        teamHTML += `</div>`;
        teamSection.innerHTML = teamHTML;
        card.appendChild(teamSection);
        
    } else if (type === 'team') {
        // Team Leadership only shows basic info (commission rates removed)
        const membersGroup = document.createElement('div');
        membersGroup.className = 'form-group';
        membersGroup.innerHTML = `
            <label class="form-label">Minimum Team Members</label>
            <input type="number" class="form-control" value="${data.minMembers}" onchange="updatePackage('${data.id}', 'minMembers', this.value)">
        `;
        card.appendChild(membersGroup);
        
        // Team Volume
        const volumeGroup = document.createElement('div');
        volumeGroup.className = 'form-group';
        volumeGroup.innerHTML = `
            <label class="form-label">Minimum Team Volume ($)</label>
            <input type="number" class="form-control" value="${data.minVolume}" onchange="updatePackage('${data.id}', 'minVolume', this.value)">
        `;
        card.appendChild(volumeGroup);
        
        // Badge Text
        const badgeGroup = document.createElement('div');
        badgeGroup.className = 'form-group';
        badgeGroup.innerHTML = `
            <label class="form-label">Badge Display Text</label>
            <input type="text" class="form-control" value="${data.badgeText}" onchange="updatePackage('${data.id}', 'badgeText', this.value)">
            <span class="badge-preview team-badge">${data.badgeText}</span>
        `;
        card.appendChild(badgeGroup);
    }
    
    // Save Button
    const saveBtn = document.createElement('button');
    saveBtn.className = 'save-btn';
    saveBtn.textContent = `Save ${data.title}`;
    saveBtn.onclick = () => savePackage(data.id, type);
    card.appendChild(saveBtn);

    // Toggle Active/Inactive Button
    const toggleBtn = document.createElement('button');
    toggleBtn.className = `toggle-btn ${data.active ? 'active' : ''}`;
    toggleBtn.textContent = data.active ? 'Deactivate Package' : 'Activate Package';
    toggleBtn.onclick = () => togglePackage(data.id, type);
    card.appendChild(toggleBtn);
    
    return card;
}

function addNewPackage() {
    const newId = 'package-' + Date.now();
    const newPackage = {
        id: newId,
        title: 'New Package',
        icon: 'star',
        minInvest: 0,
        maxInvest: 1000,
        referralCommission: 5,
        teamCommissions: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        active: true,
        levelsCount: 10
    };
    
    investmentPackages.push(newPackage);
    renderAllPackages();
}

function addNewTeamLevel() {
    const newId = 'team-' + Date.now();
    const newTeam = {
        id: newId,
        title: 'New Level',
        icon: 'user-plus',
        minMembers: 10,
        minVolume: 1000,
        badgeText: 'New Level',
        active: true
    };
    
    teamLeadership.push(newTeam);
    renderAllPackages();
}

function deletePackage(id, type) {
    if (confirm('Are you sure you want to delete this package?')) {
        if (type === 'investment') {
            investmentPackages = investmentPackages.filter(pkg => pkg.id !== id);
        } else {
            teamLeadership = teamLeadership.filter(team => team.id !== id);
        }
        renderAllPackages();
    }
}

function togglePackage(id, type) {
    let packageArray = type === 'investment' ? investmentPackages : teamLeadership;
    const pkg = packageArray.find(p => p.id === id);
    if (pkg) {
        pkg.active = !pkg.active;
        renderAllPackages();
    }
}

function updatePackage(id, field, value) {
    // Find package in both arrays
    let pkg = investmentPackages.find(p => p.id === id) || teamLeadership.find(p => p.id === id);
    if (pkg) {
        if (field === 'minInvest' || field === 'maxInvest' || field === 'minMembers' || field === 'minVolume' || field === 'referralCommission') {
            value = parseFloat(value) || 0;
        }
        pkg[field] = value;
    }
}

function updateTeamCommission(id, level, value) {
    const pkg = investmentPackages.find(p => p.id === id);
    if (pkg) {
        pkg.teamCommissions[level] = parseFloat(value) || 0;
    }
}

function updateLevelsCount(id, count) {
    const pkg = investmentPackages.find(p => p.id === id);
    if (pkg) {
        count = parseInt(count);
        pkg.levelsCount = count;
        
        // Ensure teamCommissions array has the right length
        if (pkg.teamCommissions.length < count) {
            // Add zeros for new levels
            while (pkg.teamCommissions.length < count) {
                pkg.teamCommissions.push(0);
            }
        } else if (pkg.teamCommissions.length > count) {
            // Remove extra levels
            pkg.teamCommissions = pkg.teamCommissions.slice(0, count);
        }
        
        renderAllPackages();
    }
}

function savePackage(id, type) {
    let packageArray = type === 'investment' ? investmentPackages : teamLeadership;
    const pkg = packageArray.find(p => p.id === id);
    if (pkg) {
        // Here you would typically send data to server
        alert(`${pkg.title} settings saved successfully!`);
        console.log('Saved package:', pkg);
    }
}