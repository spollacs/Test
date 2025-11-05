// Sample Market Data
const markets = [
    {
        id: 1,
        title: "Will the Federal Reserve raise interest rates at the next FOMC meeting?",
        category: "economics",
        volume: "$2.4M",
        closes: "Mar 20, 2025",
        yesPrice: 0.67,
        noPrice: 0.33,
        yesChange: 5.2,
        noChange: -5.2,
        description: "This market resolves to Yes if the Federal Reserve announces an interest rate increase of at least 25 basis points at the next Federal Open Market Committee meeting scheduled for March 2025."
    },
    {
        id: 2,
        title: "Will Bitcoin close above $100,000 by the end of March 2025?",
        category: "economics",
        volume: "$1.8M",
        closes: "Mar 31, 2025",
        yesPrice: 0.42,
        noPrice: 0.58,
        yesChange: 8.1,
        noChange: -8.1,
        description: "This market resolves to Yes if Bitcoin's closing price on any major exchange (Coinbase, Binance, or Kraken) is above $100,000 USD at 23:59 UTC on March 31, 2025."
    },
    {
        id: 3,
        title: "Will Donald Trump win the 2024 Republican primary?",
        category: "politics",
        volume: "$5.2M",
        closes: "Jul 15, 2025",
        yesPrice: 0.85,
        noPrice: 0.15,
        yesChange: 2.1,
        noChange: -2.1,
        description: "This market resolves to Yes if Donald Trump receives the Republican Party nomination for President at the 2024 Republican National Convention."
    },
    {
        id: 4,
        title: "Will there be a government shutdown in 2025?",
        category: "politics",
        volume: "$1.2M",
        closes: "Dec 31, 2025",
        yesPrice: 0.38,
        noPrice: 0.62,
        yesChange: -3.5,
        noChange: 3.5,
        description: "This market resolves to Yes if the U.S. federal government experiences a shutdown lasting at least 24 hours at any point during calendar year 2025."
    },
    {
        id: 5,
        title: "Will global temperatures exceed 1.5°C above pre-industrial levels in 2025?",
        category: "climate",
        volume: "$890K",
        closes: "Dec 31, 2025",
        yesPrice: 0.72,
        noPrice: 0.28,
        yesChange: 6.8,
        noChange: -6.8,
        description: "This market resolves to Yes if NOAA or NASA reports that the global average temperature for 2025 exceeds 1.5°C above pre-industrial baseline levels."
    },
    {
        id: 6,
        title: "Will the S&P 500 close above 6000 by June 2025?",
        category: "economics",
        volume: "$3.1M",
        closes: "Jun 30, 2025",
        yesPrice: 0.54,
        noPrice: 0.46,
        yesChange: 4.2,
        noChange: -4.2,
        description: "This market resolves to Yes if the S&P 500 index closes above 6000 points on any trading day before or on June 30, 2025."
    },
    {
        id: 7,
        title: "Will unemployment rate fall below 3.5% in Q1 2025?",
        category: "economics",
        volume: "$1.5M",
        closes: "Mar 31, 2025",
        yesPrice: 0.29,
        noPrice: 0.71,
        yesChange: -2.8,
        noChange: 2.8,
        description: "This market resolves to Yes if the U.S. Bureau of Labor Statistics reports an unemployment rate below 3.5% for any month in Q1 2025."
    },
    {
        id: 8,
        title: "Will the Lakers make the NBA playoffs in 2025?",
        category: "sports",
        volume: "$620K",
        closes: "Apr 15, 2025",
        yesPrice: 0.76,
        noPrice: 0.24,
        yesChange: 3.2,
        noChange: -3.2,
        description: "This market resolves to Yes if the Los Angeles Lakers qualify for the 2025 NBA playoffs, either through regular seeding or the play-in tournament."
    },
    {
        id: 9,
        title: "Will AI pass the Bar Exam with a 90%+ score in 2025?",
        category: "economics",
        volume: "$2.7M",
        closes: "Dec 31, 2025",
        yesPrice: 0.61,
        noPrice: 0.39,
        yesChange: 12.5,
        noChange: -12.5,
        description: "This market resolves to Yes if any publicly available AI model scores 90% or higher on the Uniform Bar Examination during calendar year 2025."
    },
    {
        id: 10,
        title: "Will Congress pass comprehensive immigration reform in 2025?",
        category: "politics",
        volume: "$980K",
        closes: "Dec 31, 2025",
        yesPrice: 0.22,
        noPrice: 0.78,
        yesChange: -1.9,
        noChange: 1.9,
        description: "This market resolves to Yes if Congress passes and the President signs legislation that significantly reforms U.S. immigration policy during 2025."
    },
    {
        id: 11,
        title: "Will Arctic sea ice reach a new record low in 2025?",
        category: "climate",
        volume: "$445K",
        closes: "Sep 30, 2025",
        yesPrice: 0.34,
        noPrice: 0.66,
        yesChange: 1.5,
        noChange: -1.5,
        description: "This market resolves to Yes if the National Snow and Ice Data Center reports that Arctic sea ice extent reaches a new record low minimum during 2025."
    },
    {
        id: 12,
        title: "Will Tesla stock close above $400 by end of Q2 2025?",
        category: "economics",
        volume: "$1.9M",
        closes: "Jun 30, 2025",
        yesPrice: 0.48,
        noPrice: 0.52,
        yesChange: 7.3,
        noChange: -7.3,
        description: "This market resolves to Yes if Tesla (TSLA) stock closes above $400 per share on any trading day before or on June 30, 2025."
    }
];

// State
let currentFilter = 'all';
let selectedMarket = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMarkets();
    setupEventListeners();
});

// Render markets based on current filter
function renderMarkets() {
    const marketsGrid = document.getElementById('markets-grid');
    const filteredMarkets = currentFilter === 'all'
        ? markets
        : markets.filter(m => m.category === currentFilter);

    marketsGrid.innerHTML = filteredMarkets.map(market => `
        <div class="market-card" data-market-id="${market.id}">
            <div class="market-header">
                <span class="market-category">${market.category}</span>
                <span class="market-volume">${market.volume}</span>
            </div>
            <h3 class="market-title">${market.title}</h3>
            <div class="market-closes">Closes ${market.closes}</div>
            <div class="market-prices">
                <div class="price-option yes">
                    <div class="option-label">Yes</div>
                    <div class="option-price">${formatPrice(market.yesPrice)}</div>
                    <div class="option-change ${market.yesChange >= 0 ? 'positive' : 'negative'}">
                        ${market.yesChange >= 0 ? '↑' : '↓'} ${Math.abs(market.yesChange).toFixed(1)}%
                    </div>
                </div>
                <div class="price-option no">
                    <div class="option-label">No</div>
                    <div class="option-price">${formatPrice(market.noPrice)}</div>
                    <div class="option-change ${market.noChange >= 0 ? 'positive' : 'negative'}">
                        ${market.noChange >= 0 ? '↑' : '↓'} ${Math.abs(market.noChange).toFixed(1)}%
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Add click listeners to market cards
    document.querySelectorAll('.market-card').forEach(card => {
        card.addEventListener('click', () => {
            const marketId = parseInt(card.dataset.marketId);
            openMarketModal(marketId);
        });
    });
}

// Format price as cents
function formatPrice(price) {
    return `${Math.round(price * 100)}¢`;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderMarkets();
        });
    });

    // Modal close
    document.getElementById('close-modal').addEventListener('click', closeMarketModal);
    document.getElementById('market-modal').addEventListener('click', (e) => {
        if (e.target.id === 'market-modal') {
            closeMarketModal();
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Open market modal
function openMarketModal(marketId) {
    selectedMarket = markets.find(m => m.id === marketId);
    if (!selectedMarket) return;

    const modal = document.getElementById('market-modal');
    const modalBody = document.getElementById('modal-body');

    modalBody.innerHTML = `
        <h2 class="modal-market-title">${selectedMarket.title}</h2>

        <div class="modal-market-info">
            <div class="modal-info-item">
                <div class="modal-info-label">Category</div>
                <div class="modal-info-value">${selectedMarket.category}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Volume</div>
                <div class="modal-info-value">${selectedMarket.volume}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Closes</div>
                <div class="modal-info-value">${selectedMarket.closes}</div>
            </div>
        </div>

        <div style="margin-bottom: 24px; line-height: 1.6; color: var(--text-secondary);">
            ${selectedMarket.description}
        </div>

        <div class="modal-trade-section">
            <div class="trade-option yes" data-option="yes">
                <div class="trade-label">Buy Yes</div>
                <div class="trade-price">${formatPrice(selectedMarket.yesPrice)}</div>
                <div class="trade-change ${selectedMarket.yesChange >= 0 ? 'positive' : 'negative'}">
                    ${selectedMarket.yesChange >= 0 ? '↑' : '↓'} ${Math.abs(selectedMarket.yesChange).toFixed(1)}% today
                </div>
            </div>
            <div class="trade-option no" data-option="no">
                <div class="trade-label">Buy No</div>
                <div class="trade-price">${formatPrice(selectedMarket.noPrice)}</div>
                <div class="trade-change ${selectedMarket.noChange >= 0 ? 'positive' : 'negative'}">
                    ${selectedMarket.noChange >= 0 ? '↑' : '↓'} ${Math.abs(selectedMarket.noChange).toFixed(1)}% today
                </div>
            </div>
        </div>

        <div class="trade-inputs">
            <label>Number of contracts</label>
            <input type="number" id="contract-amount" min="1" value="100" placeholder="Enter amount">

            <div class="trade-summary" id="trade-summary">
                <div class="summary-row">
                    <span>Max cost:</span>
                    <span id="max-cost">$0.00</span>
                </div>
                <div class="summary-row">
                    <span>Max profit:</span>
                    <span id="max-profit">$0.00</span>
                </div>
            </div>

            <div class="trade-actions">
                <button class="btn-secondary">Cancel</button>
                <button class="btn-primary" id="place-order-btn">Place Order</button>
            </div>
        </div>
    `;

    modal.classList.add('active');

    // Setup trade option selection
    let selectedOption = null;
    document.querySelectorAll('.trade-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.trade-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            selectedOption = option.dataset.option;
            updateTradeSummary();
        });
    });

    // Update trade summary on input change
    document.getElementById('contract-amount').addEventListener('input', updateTradeSummary);

    // Cancel button
    modalBody.querySelector('.btn-secondary').addEventListener('click', closeMarketModal);

    // Place order button
    document.getElementById('place-order-btn').addEventListener('click', () => {
        if (!selectedOption) {
            alert('Please select Yes or No first');
            return;
        }
        const amount = document.getElementById('contract-amount').value;
        if (amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        alert(`Order placed successfully!\n${amount} contracts of ${selectedOption.toUpperCase()}\n\nThis is a demo - no real money was used.`);
        closeMarketModal();
    });

    function updateTradeSummary() {
        const amount = parseFloat(document.getElementById('contract-amount').value) || 0;
        if (!selectedOption || amount <= 0) {
            document.getElementById('max-cost').textContent = '$0.00';
            document.getElementById('max-profit').textContent = '$0.00';
            return;
        }

        const price = selectedOption === 'yes' ? selectedMarket.yesPrice : selectedMarket.noPrice;
        const maxCost = amount * price;
        const maxProfit = amount * (1 - price);

        document.getElementById('max-cost').textContent = `$${maxCost.toFixed(2)}`;
        document.getElementById('max-profit').textContent = `$${maxProfit.toFixed(2)}`;
    }
}

// Close market modal
function closeMarketModal() {
    document.getElementById('market-modal').classList.remove('active');
    selectedMarket = null;
}

// Add some interactivity to buttons
document.addEventListener('DOMContentLoaded', () => {
    // Hero buttons
    const heroButtons = document.querySelectorAll('.hero-actions .btn-primary, .hero-actions .btn-secondary');
    heroButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent === 'Browse Markets') {
                document.querySelector('#markets').scrollIntoView({ behavior: 'smooth' });
            } else {
                alert('Sign up feature coming soon! This is a demo website.');
            }
        });
    });

    // Nav buttons
    const navButtons = document.querySelectorAll('.nav-actions button');
    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            alert('Authentication feature coming soon! This is a demo website.');
        });
    });
});
