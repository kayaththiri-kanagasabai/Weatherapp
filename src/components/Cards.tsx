"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import axios from "axios";

//   Format date with day suffix 
const formatDate = (date: Date) => {
    const day = date.getDate();
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const year = date.getFullYear();

    const getDaySuffix = (d: number) => {
        if (d > 3 && d < 21) return "th";
        switch (d % 10) {
            case 1: return "st";
            case 2: return "nd";
            case 3: return "rd";
            default: return "th";
        }
    };

    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    return `${day}${getDaySuffix(day)} ${monthNames[date.getMonth()]} ${year}, ${hours}:${minutes} ${ampm}`;
};

export default function Content() {


    //  Weather Cards Data 

    const [data, setData] = useState([
        { CityCode: "1248991", CityName: "Colombo", Temp: "33.0", Status: "Clouds" },
        { CityCode: "1850147", CityName: "Tokyo", Temp: "8.6", Status: "Clear" },
        { CityCode: "2644210", CityName: "Liverpool", Temp: "16.5", Status: "Rain" },
        { CityCode: "2988507", CityName: "Paris", Temp: "22.4", Status: "Clear" },
        { CityCode: "2147714", CityName: "Sydney", Temp: "27.3", Status: "Rain" },
        { CityCode: "4930956", CityName: "Boston", Temp: "4.2", Status: "Mist" },
        { CityCode: "1796236", CityName: "Shanghai", Temp: "10.1", Status: "Clouds" },
        { CityCode: "3143244", CityName: "Oslo", Temp: "-3.9", Status: "Clear" }
    ]);

    //  for single card view

    const [selectedCard, setSelectedCard] = useState<string | null>(null);

    // Loading & Error Handling

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<string | null>(null);

    //    Fetch Weather API + LocalStorage 5-min caching

    const fetchWeather = async () => {
        setLoading(true);
        setError(null);

        try {
            const updated = await Promise.all(
                data.map(async (item) => {
                    const now = Date.now();
                    const cached = JSON.parse(localStorage.getItem(`weather_${item.CityCode}`) || "null");

                    //  Use cached data if < 5 minutes old
                    if (cached && now - cached.timestamp < 5 * 60 * 1000) {
                        return {
                            ...item,
                            Temp: cached.data.main.temp,
                            CityName: cached.data.name,
                            Status: cached.data.weather[0].description,
                        };
                    }

                    //  Fetch live data from OpenWeather
                    const apiURL =
                        `https://api.openweathermap.org/data/2.5/weather?id=${item.CityCode}&units=metric&appid=e4efe39f0dfa4bc430f7d48d49dd9a93`;

                    const res = await axios.get(apiURL);

                    //  Cache the data
                    localStorage.setItem(
                        `weather_${item.CityCode}`,
                        JSON.stringify({ data: res.data, timestamp: now })
                    );

                    return {
                        ...item,
                        Temp: res.data.main.temp,
                        CityName: res.data.name,
                        Status: res.data.weather[0].description,
                    };
                })
            );

            setData(updated);
            setLastUpdated(formatDate(new Date()));
        } catch (err) {
            setError("Failed to fetch weather data");
        } finally {
            setLoading(false);
        }
    };

    // Auto-update every 5 minutes

    useEffect(() => {
        fetchWeather();
        const interval = setInterval(fetchWeather, 300000);
        return () => clearInterval(interval);
    }, []);

    // Dynamic Gradient Based on Temperature

    const getBgColor = (temp: string) => {
        const t = parseFloat(temp);
        if (t <= -15) return "from-indigo-900 to-indigo-700";
        if (t <= -10) return "from-indigo-800 to-indigo-600";
        if (t <= -5) return "from-purple-700 to-purple-500";
        if (t <= 0) return "from-purple-500 to-purple-400";
        if (t <= 5) return "from-blue-500 to-blue-400";
        if (t <= 10) return "from-teal-500 to-teal-400";
        if (t <= 15) return "from-green-500 to-green-400";
        if (t <= 20) return "from-lime-400 to-lime-300";
        if (t <= 25) return "from-yellow-400 to-yellow-300";
        if (t <= 30) return "from-orange-400 to-orange-300";
        if (t <= 35) return "from-red-400 to-red-300";
        if (t <= 40) return "from-red-600 to-red-500";
        if (t <= 45) return "from-pink-600 to-pink-500";
        return "from-pink-800 to-pink-600";
    };


    return (
        <div className="justify-items-center bg-[#1f1f28] text-white">

            {/*  Back button shown ONLY in single-card view */}
            {selectedCard && (
                <div className="justify-items-center">
                    <button
                        className="mb-6 px-4 py-2 bg-gray-700 rounded-md hover:bg-gray-600 transition"
                        onClick={() => setSelectedCard(null)}
                    >
                        ← Back to cities
                    </button>
                </div>
            )}

            {/* Search / Add City input → Only when all 8 cards visible */}
            {!selectedCard && (
                <div className="flex gap-2 pb-10 w-full max-w-lg">
                    <input
                        type="text"
                        placeholder="Enter a city"
                        className="flex-1 px-4 py-2 rounded-md bg-black border border-gray-400 text-white"
                    />
                    <button className="bg-purple-500 px-4 py-2 rounded-md hover:bg-purple-600 transition">
                        Add City
                    </button>
                </div>
            )}

            {/*Cards Section*/}
            <div className="justify-items-center">
                <div className="px-4 sm:px-8 md:px-10 lg:px-20 pb-20 max-w-7xl mx-auto">

                    <div className="grid 
                      grid-cols-1 
                      sm:grid-cols-2 
                      lg:grid-cols-2 
                      xl:grid-cols-2 
                      gap-5">

                        {data
                            .filter(card =>
                                selectedCard ? card.CityCode === selectedCard : true
                            )
                            .map((c, idx) => (
                                <div
                                    key={idx}
                                    className="bg-[#2a2a36] rounded-lg shadow-xl overflow-hidden transform 
                                               transition duration-400 hover:scale-105 hover:shadow-xl hover:-translate-y-2"
                                >

                                    {/* Clicking card → Open Single Card View */}
                                    <div
                                        role="button"
                                        aria-label={`View ${c.CityName} details`}
                                        tabIndex={0}
                                        onClick={() => setSelectedCard(c.CityCode)}
                                        className="cursor-pointer"
                                    >

                                        {/*  Temperature-based gradient */}
                                        <div className={`p-6 bg-gradient-to-r ${getBgColor(c.Temp)} relative`}>
                                            <button className="absolute right-3 top-3 text-white text-xl">×</button>

                                            <div className="flex justify-between gap-4">
                                                <div>
                                                    <h2 className="text-xl mt-2 font-bold">{c.CityName}</h2>
                                                    {lastUpdated && (
                                                        <p className="text-sm text-left opacity-50 mb-2">
                                                            {lastUpdated}
                                                        </p>
                                                    )}
                                                    <p className="opacity-80 text-sm pt-4 font-bold">
                                                        🌨️ {c.Status}
                                                    </p>
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-5xl font-bold leading-tight">{c.Temp} ℃</p>
                                                    <div className="mt-4 text-sm">
                                                        <p>Temp min: 25°C</p>
                                                        <p>Temp max: 28°C</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/*  Extra weather details */}
                                        <div className="grid grid-cols-3 gap-4 p-4 text-sm opacity-80">
                                            <div>
                                                <p>Pressure: 1018hPa</p>
                                                <p>Humidity: 78%</p>
                                                <p>Visibility: 8.0km</p>
                                            </div>

                                            <div className="text-center">
                                                <p>Wind</p>
                                                <p>4.0 m/s</p>
                                                <p>120° Degree</p>
                                            </div>

                                            <div className="text-right">
                                                <p>Sunrise: 6:05am</p>
                                                <p>Sunset: 6:05am</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
