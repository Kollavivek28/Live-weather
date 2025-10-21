// Weather App Configuration
// Replace 'YOUR_API_KEY_HERE' with your actual OpenWeatherMap API key
// Get your free API key from: https://openweathermap.org/api

const CONFIG = {
    API_KEY: 'd28274b5fe592e1f1e558103a5e66370', // Replace with your actual API key
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    DEFAULT_CITY: 'Kakinada',
    UNITS: 'metric'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
