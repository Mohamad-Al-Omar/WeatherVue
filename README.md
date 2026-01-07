# 🌤️ WeatherVue
> A modern, elegant weather dashboard built with Vue 3, Vuetify, and Open-Meteo.

![Vue.js](https://img.shields.io/badge/vuejs-%2335495e.svg?style=for-the-badge&logo=vuedotjs&logoColor=%234FC08D)
![Vuetify](https://img.shields.io/badge/Vuetify-1867C0?style=for-the-badge&logo=vuetify&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-yellow?style=for-the-badge&logo=pinia&logoColor=black)


## ✨ Features

- **🌍 Interactive Map Integration**: Built with Leaflet, fully responsive and touch-friendly. Click anywhere to get local weather.
- **🔍 Smart Autocomplete Search**: Instantly find any city worldwide with our predictive search bar powered by Open-Meteo Geocoding.
- **📅 7-Day Forecast**: Accurate daily forecasts including high/low temps, precipitation checks, and sunrise/sunset times.
- **🌗 Dark/Light Mode**: Seamless theme switching for day or night usage.
- **⚡ Lightning Fast**: Powered by Vite and Pinia for instantaneous state updates and hot module replacement.
- **📱 Fully Responsive**: Optimized dashboard layout that adapts from desktop split-screens to mobile stack views.
- **🆓 Free & Open**: Uses Open-Meteo API - No API keys required!

## 🛠️ Tech Stack

- **Framework**: [Vue 3](https://vuejs.org/) (Composition API)
- **UI Component Library**: [Vuetify 3](https://vuetifyjs.com/)
- **Store**: [Pinia](https://pinia.vuejs.org/)
- **Map Engine**: [Leaflet](https://leafletjs.com/) + Vue3-Leaflet
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Data Source**: [Open-Meteo API](https://open-meteo.com/) (Weather & Geocoding), [Nominatim](https://nominatim.org/) (Reverse Geocoding)

## 🚀 Getting Started

### Prerequisites

- Node.js (v16.0.0 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mohamad-Al-Omar/weathervue.git
   cd weathervue
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```text
src/
├── components/
│   ├── ForecastList.vue      # 7-day forecast scrollable list
│   ├── MapMap.vue            # Leaflet map wrapper component
│   └── WeatherCard.vue       # Current weather details card
├── pages/
│   └── Home.vue              # Main Dashboard Layout
├── stores/
│   └── weatherStore.js       # Pinia store (API calls, State)
├── plugins/
│   └── vuetify.js            # Theme configuration
└── App.vue                   # Application Shell
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<p align="center">
  Built with ❤️ by [Your Name]
</p>
