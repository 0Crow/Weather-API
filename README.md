# Weather

A simple frontend weather demo (static UI). Can be extended to fetch real data from weather APIs.

## Tech

- HTML, CSS, JavaScript

## Features

- Static UI layout for current conditions and forecast (placeholder data)
- Easy to extend to fetch live data

## Run

1. Open `weather.html` in your browser.

## How It Works

- input desired location.
- if success, it display current weather from the chosen location, also the six days forecast and display the location on the global map.

## Files

- `weather.html` — UI
- `weather.css` — styles
- `weather.js` — behavior and (optionally) fetch logic

## Hooking up to a Weather API

- Use a service like OpenWeatherMap API and store your API key and use in backend proxy to avoid exposing keys.

Example fetch snippet (in `weather.js`):

```javascript
fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${API_KEY}`
)
  .then((res) => res.json())
  .then((data) => {})
  .catch((err) => console.error(err));
```

**Notes:**

- Be mindful of CORS and API rate limits.
- Consider adding fallback content for offline or failed requests.

