import { useState, useEffect } from "react";
import "./App.css";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function CpuChart() {
  const [cpuData, setCpuData] = useState([
    { time: "10:00", usage: 20 },
    { time: "10:05", usage: 35 },
    { time: "10:10", usage: 28 },
    { time: "10:15", usage: 50 },
    { time: "10:20", usage: 42 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuData(previousData => {
        const newReading = {
          time: new Date().toLocaleTimeString(),
          usage: Math.floor(Math.random() * 100)
        };

        return [...previousData.slice(1), newReading];
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);


  return (
    <div className="chart-container">
      <h2>Cpu Usage History</h2>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={cpuData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="usage"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.2}
          />



        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
function HardwareCard(props) {
  return (
    <div className="hardware-card">
      <h2>{props.name}</h2>
      <p>{props.model}</p>
      <p>{props.usage}</p>

    </div>
  );
}

function Sidebar({ activePage, onNavigate }) {

const pages = [
  "Overview",
  "CPU",
  "Memory",
  "GPU",
  "Storage",
  "Network",
  "Processes",
  "Settings",
];
  return (
    <aside className="sidebar">
      <h2>Fathan Monitor</h2>
      <nav>
        {/* Generate one navigation button for each page. */}
        {pages.map((page) => (
          <button
            key={page}
            // Highlight the currently selected page.
            className={activePage === page ? "nav-button active" : "nav-button"}

            // Change the selected page when clicked.
            onClick={() => onNavigate(page)}
          >
            {page}
          </button>
        ))}
      </nav>

    </aside >
  );
}

function App() {

  // Remember which dashboard page is currently selected.
  const [activePage, setActivePage] = useState("Overview");

  // Store the simulated GPU usage.
  const [gpuUsage, setGpuUsage] = useState(18);

  return (
    <div className="app">

      {/* Sidebar navigation */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {/* Main application content */}
      <main className="main-content">

        {/* Display the selected page title */}
        <h1>{activePage}</h1>

        {/* Display the dashboard only on Overview */}
        {activePage === "Overview" && (
          <>

            <p>Welcome to your system dashboard.</p>

            {/* Hardware information cards */}
            <div className="hardware-grid">

              <HardwareCard
                name="GPU"
                model="GTX 1050 Ti"
                usage={`${gpuUsage}%`}
              />

              <HardwareCard
                name="CPU"
                model="Intel Core i5-10400F"
                usage="24%"
              />

              <HardwareCard
                name="RAM"
                model="34GB DDR4"
                usage="45%"
              />

            </div>

            {/* CPU history chart */}
            <CpuChart />

            {/* Demonstration GPU usage button */}
            <button onClick={() => setGpuUsage(gpuUsage + 5)}>
              Increase GPU Usage
            </button>

          </>
        )}

      </main>
    </div>
  );
}

export default App;
