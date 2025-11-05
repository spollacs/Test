# Kalshi-Inspired Prediction Market Website

A modern, responsive web application inspired by Kalshi - a prediction market platform where users can trade on the outcome of real-world events.

## Features

- **Modern UI Design**: Clean, professional interface inspired by Kalshi's design system
- **Interactive Markets**: Browse and interact with prediction markets across multiple categories
- **Real-time Price Display**: View current Yes/No prices with percentage changes
- **Market Categories**: Filter markets by Politics, Economics, Climate, Sports, and more
- **Trading Interface**: Interactive modal for placing trades with cost/profit calculations
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Smooth Animations**: Polished transitions and hover effects for enhanced user experience

## Market Categories

- **Politics**: Government decisions, elections, policy changes
- **Economics**: Stock market, cryptocurrency, employment, interest rates
- **Climate**: Temperature records, environmental events
- **Sports**: Team performance, playoff predictions

## Getting Started

### Prerequisites

No build tools or dependencies required! This is a pure HTML/CSS/JavaScript application.

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Test
```

2. Open the website:
   - Simply open `index.html` in your web browser
   - Or use a local server (recommended):

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js
npx http-server
```

3. Navigate to `http://localhost:8000` in your browser

## Project Structure

```
.
├── index.html          # Main HTML structure
├── styles.css          # All styling and responsive design
├── script.js           # JavaScript for interactivity and market data
└── README.md          # Project documentation
```

## How It Works

### Trading Mechanics

1. **Browse Markets**: Explore available prediction markets in various categories
2. **View Prices**: Prices range from 1¢ to 99¢, representing the market's probability
3. **Place Trades**: Click on a market to open the trading interface
4. **Select Position**: Choose "Yes" or "No" based on your prediction
5. **Calculate Returns**: Enter contract amount to see max cost and potential profit
6. **Place Order**: Submit your trade (demo mode - no real money)

### How Prices Work

- Each contract pays out $1.00 if you're correct
- If "Yes" trades at 67¢, the market suggests a 67% probability
- Your profit = ($1.00 - purchase price) × number of contracts
- Example: Buy 100 "Yes" contracts at 67¢ = $67 cost, $33 max profit

## Sample Markets

The website includes 12 sample prediction markets covering:

- Federal Reserve interest rate decisions
- Cryptocurrency price predictions
- Political elections and government actions
- Stock market milestones
- Climate and environmental events
- Sports team performance
- AI technological achievements

## Customization

### Adding New Markets

Edit `script.js` and add new market objects to the `markets` array:

```javascript
{
    id: 13,
    title: "Your market question?",
    category: "economics", // politics, economics, climate, sports
    volume: "$1.0M",
    closes: "Dec 31, 2025",
    yesPrice: 0.50,
    noPrice: 0.50,
    yesChange: 0,
    noChange: 0,
    description: "Detailed resolution criteria..."
}
```

### Styling

All styles are in `styles.css`. Key variables for customization:

```css
:root {
    --primary-color: #00E396;      /* Main brand color */
    --secondary-color: #1A1D1F;    /* Dark backgrounds */
    --text-primary: #1A1D1F;       /* Primary text */
    --yes-color: #00E396;          /* Yes option color */
    --no-color: #FF4D4D;           /* No option color */
}
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Features Overview

### Interactive Elements

- **Market Cards**: Hover effects and click-to-expand functionality
- **Category Filters**: Dynamic filtering of markets by category
- **Trading Modal**: Full-featured trading interface with calculations
- **Smooth Scrolling**: Navigate sections smoothly
- **Responsive Navigation**: Adapts to mobile devices

### Design Highlights

- Google Fonts (Inter) for clean typography
- Gradient backgrounds and modern color scheme
- Card-based layout with shadows and depth
- Responsive grid system
- Mobile-optimized navigation

## Demo Notes

This is a **demonstration website** and does not involve real money or actual trading:

- All market data is simulated
- Prices and volumes are for demonstration purposes
- No real financial transactions occur
- This is not financial advice
- Use for educational and portfolio purposes only

## Future Enhancements

Potential features for future development:

- [ ] User authentication system
- [ ] Real-time price updates via WebSocket
- [ ] Historical price charts
- [ ] Portfolio tracking
- [ ] Order history
- [ ] Social features (comments, following)
- [ ] API integration
- [ ] Advanced filtering and search
- [ ] Market creation tools
- [ ] Mobile app version

## Legal Disclaimer

This is an educational project inspired by Kalshi. It is not affiliated with, endorsed by, or connected to Kalshi or any prediction market platform. This website does not facilitate real trading or financial transactions.

**Trading involves risk. This demo is for educational purposes only.**

## License

This project is open source and available for educational use.

## Acknowledgments

- Design inspired by [Kalshi](https://kalshi.com)
- Built with vanilla HTML, CSS, and JavaScript
- Fonts by Google Fonts (Inter)

## Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ for learning and demonstration purposes**
