🌤️ Weather App

Real-time Weather Dashboard built with Next.js + OpenWeather API

Overview

A modern, responsive **Weather Dashboard** that displays **real-time weather data** for multiple cities using the **OpenWeather API**.
It includes a single-card expanded view, auto-updating weather data, a clean UI, and caching for performance optimization.



## Features

### **Real-Time Weather**

* Fetches weather using **OpenWeather API**
* Auto-refreshes every **5 minutes**
* Local caching using `localStorage`

###  **Dynamic Weather Cards**

* Temperature-based gradient backgrounds
* Smooth hover animations
* Responsive grid layout

###  **Single Card Detailed View**

* Click a card → expand into full detailed view
* Back button to return to full list

###  **Search / Add City (UI Ready)**

* Input field visible only when all cards are shown
* Easily extendable to add user cities



##  Tech Stack

| Stack               | Description              |
| ------------------- | ------------------------ |
| **Next.js 14**      | Main framework           |
| **React**           | UI rendering             |
| **TypeScript**      | Added type safety        |
| **Tailwind CSS**    | Styling                  |
| **Axios**           | API requests             |
| **OpenWeather API** | Real-time weather source |



## 📦 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```



### 2️⃣ Install dependencies

```bash
npm install
```

---

### 3️⃣ Add environment variable

Create a file:

```
.env.local
```

Add:

```env
NEXT_PUBLIC_WEATHER_API_KEY=YOUR_OPENWEATHER_API_KEY
AUTH0_DOMAIN
AUTH0_CLIENT_ID
AUTH0_SECRET
APP_BASE_URL
```

Get your API key here:
 [https://openweathermap.org/api]



### 4️⃣ Start the development server

```bash
npm run dev
```

Your app will run on:

```
http://localhost:3000
```

---

## 📁 Project Structure




## 🔑 API Reference

Each weather request uses:

```
https://api.openweathermap.org/data/2.5/weather?id={CITY_ID}&units=metric&appid={API_KEY}
```


## 🧑‍💻 Author

**Your Name Here**
💼 Weather App Developer
📧 [kayaththirikanagasabai@gmail.com](mailto:kayaththirikanagasabai@gmail.com)
🌐 Linkedin: [https://www.linkedin.com/in/kayaththiri-kanagasabai-158182303](https://www.linkedin.com/in/kayaththiri-kanagasabai-158182303)



