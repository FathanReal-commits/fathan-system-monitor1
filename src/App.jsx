// Import Tauri's command invocation API.
import { invoke } from "@tauri-apps/api/core";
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

function Network() {
  return (
    <div className="overview">
      <h2>Network</h2>
      <div className="hardware-grid">
        <HardwareCard
          name="Wi-Fi"
          model="Realtek T2U"
          usage="120 Mbps"
        />


      </div>

    </div>
  );
}

function Overview() {
  return (
    <div className="overview">
      <h2>System overview</h2>
      <div className="hardware-grid">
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

        <HardwareCard
          name="GPU"
          model="GTX 1050 Ti"
          usage="18%"
        />

        <HardwareCard
          name="Storage"
          model="512GB SSD"
          usage="62%"
        />
      </div>
      <CpuChart />
    </div>
  );
}
function PageContent({ activePage }) {

  if (activePage === "Overview")
    return <Overview />;

  if (activePage === "Network")
    return <Network />;

  if (activePage === "CPU")
    return (
      <div>
        <h2>CPU Monitor</h2>
        <CpuChart />
      </div>
    )

  if (activePage === "Memory")
    return (
      <div>
        <h2>Memory Monitor</h2>
        <p>Memory screen</p>
      </div>
    )

  if (activePage === "GPU")
    return (
      <div>
        <h2>GPU Monitor</h2>
        <p>GPU monitoring will be implemented here.</p>
      </div>
    )

  if (activePage === "Storage")
    return (
      <div>
        <h2>Storage Monitor</h2>
        <p>Storage monitoring will be implemented here.</p>
      </div>
    )


  return (
    <div>
      <h2>{activePage}</h2>
      <p>This page is under devlopment</p>
    </div>
  )
}
function App() {

  // Store the response received from Rust.
  const [rustMessage, setRustMessage] = useState("");

  // Store the currently selected navigation page.
  const [activePage, setActivePage] = useState("Overview");

  // Store the current application theme.
  const [theme, setTheme] = useState("light");

  // Function that communicates with the Rust backend.
  async function callRust() {

    try {
      // Invoke the Rust command named "greet".
      const response = await invoke("greet", {
        name: "Fathan"
      });

      // Save the Rust response in React state.
      setRustMessage(response);

    } catch (error) {
      // Display an error if the Rust command fails.
      console.error("Rust command failed:", error);
    }
  }

  // Render the application interface.
  return (
    <div className="app" data-theme={theme}>

      {/* Sidebar navigation */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {/* Main application content */}
      <main className="main-content">

        {/* Button that calls Rust */}
        <button onClick={callRust}>
          Test Rust Connection
        </button>

        {/* Display Rust's response */}
        <p>{rustMessage}</p>

        {/* Switch between light and dark themes */}
        <button
          onClick={() => {
            setTheme(theme === "light" ? "dark" : "light");
          }}
        >
          Switch Theme
        </button>

        {/* Display the selected monitoring page */}
        <PageContent activePage={activePage} />

      </main>
    </div>
  );
}

export default App;