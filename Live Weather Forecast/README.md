# Live Weather Forecast App

A beautiful, responsive weather application that displays current weather conditions, 5-day forecast, air quality index, and hourly temperature data for any city worldwide.

## Features

- **Current Weather**: Temperature, humidity, pressure, feels-like temperature, and visibility
- **5-Day Forecast**: Extended weather forecast with dynamic weather icons
- **Hourly Forecast**: Today's temperature changes throughout the day
- **Air Quality Index**: Real-time air pollution data (CO, SO2, O3, NO2)
- **Sunrise/Sunset**: Daily sunrise and sunset times
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dynamic Icons**: Real weather icons from OpenWeatherMap API

## Setup Instructions

### 1. Get Your API Key
1. Visit [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key

### 2. Configure the App
1. Open `config.js` file
2. Replace `'d28274b5fe592e1f1e558103a5e66370'` with your actual API key:
   ```javascript
   const CONFIG = {
       API_KEY: 'YOUR_ACTUAL_API_KEY_HERE',
       BASE_URL: 'https://api.openweathermap.org/data/2.5',
       DEFAULT_CITY: 'London',
       UNITS: 'metric'
   };
   ```

### 3. Run the Application
1. Open `index.html` in your web browser
2. The app will automatically load weather data for London (or your default city)
3. Search for any city using the search bar
4. Press Enter or click the search icon to get weather data

## How to Use

1. **Search for a City**: Type any city name in the search bar
2. **View Current Weather**: See temperature, conditions, and basic metrics
3. **Check Forecast**: View 5-day forecast and hourly temperatures
4. **Monitor Air Quality**: Check real-time air pollution levels
5. **Plan Your Day**: Use sunrise/sunset times for planning

## API Endpoints Used

- **Current Weather**: `/weather` - Current conditions for a city
- **5-Day Forecast**: `/forecast` - Extended weather forecast
- **Air Pollution**: `/air_pollution` - Real-time air quality data

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **"City not found"**: Check spelling and try different city names
2. **"Invalid API key"**: Verify your API key in `config.js`
3. **"Failed to load data"**: Check your internet connection
4. **Mixed content errors**: Ensure you're using HTTPS or running locally

### API Key Issues

- Make sure your API key is active
- Check if you've exceeded the free tier limits
- Verify the key is correctly placed in `config.js`

## File Structure

```
Live Weather Forecast/
├── index.html          # Main application file
├── index.css           # Styling and responsive design
├── config.js           # API configuration
├── README.md           # This documentation
└── images/             # Weather icons and backgrounds
    ├── cloud.png
    ├── sun.png
    ├── moon.png
    └── ...
```

## Customization

### Change Default City
Edit `config.js`:
```javascript
DEFAULT_CITY: 'New York'  // Change to your preferred city
```

### Modify Units
Edit `config.js`:
```javascript
UNITS: 'imperial'  // For Fahrenheit instead of Celsius
```

### Add More Features
The modular JavaScript structure makes it easy to add:
- Weather alerts
- Historical data
- Weather maps
- More detailed forecasts

## Support

For issues or questions:
1. Check the browser console for error messages
2. Verify your API key is working
3. Ensure all files are in the same directory
4. Check your internet connection

Enjoy your weather app! 🌤️
