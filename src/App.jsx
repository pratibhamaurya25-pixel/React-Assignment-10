
import { useState, useEffect } from "react";
import useDebounced from './Debounce'

function App(){
  const API_KEY = '55140bef13c48664c68c05e193f57bf5';

  const [search, setSearch] = useState('Delhi')

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedSearch = useDebounced(search, 500);

  const fetchApi = async () => {
    setLoading(true);
    setError(null);

    try{
      const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${debouncedSearch}&appid=${API_KEY}&units=metric`)
      if(!res.ok)
        throw new Error('Failed to fetch weather data');
    
      const data = await res.json();
      setWeather(data);
    } catch (err){
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchApi();
  }, [debouncedSearch])

  return (
    <div style={{textAlign: 'center', padding: '50px' }}>
      <h1>Weather App</h1>

      <input
      type = "text"
      placeholder="Search City..."
      value={search}
      onChange = {(e) => setSearch(e.target.value)}
      style = {{padding: '10px', fontSize: '16px'}}
      />

      <hr />

      {loading && <p>Loading...</p>}
      {error && <p style={{color: 'red' }}>{error}</p>}

      {weather && !loading && (
        <div>
          <h2>{weather.name}, {weather.sys.country}</h2>
          <h3>{Math.round(weather.main.temp)}°C</h3>
          <p>{weather.weather[0].description}</p>

          </div>
      )}
    </div>
  )
}

export default App;