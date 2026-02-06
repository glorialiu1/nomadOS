import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import 'leaflet-defaulticon-compatibility';
import { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Icons for the button

function App() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50 overflow-hidden">
      {/* 1. KEEP YOUR NAVBAR: Good for branding and user info */}
      <header className="bg-blue-600 text-white p-4 shadow-lg z-[1000] flex justify-between items-center">
        <div className="flex items-center gap-4">
          {/* Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1 hover:bg-blue-500 rounded-md transition colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          <h1 className="text-xl font-bold">🌍 NomadOS</h1>
        </div>
        <button className="bg-white text-blue-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-blue-50 transition">
          My Trips
        </button>
      </header>

      {/* 2. THE MAIN CONTENT AREA: Split into Sidebar + Map */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* ADD THIS SIDEBAR: This is where country details or itineraries live */}
        <aside className={
          `bg-white border-r border-slate-200 shadow-inner z-[1000]
          transition-all duration-300 ease-in-out overflow-hidden
          ${isOpen ? 'w-80 opacity-100' : 'w-0 opacity-0'}`
        }>
          <div className="p-6 w-80"> {/* Fixed width inner div prevents text "squishing" */}
            <h2 className="text-lg font-bold text-slate-800 mb-4">Destination Info</h2>
            <p className="text-sm text-slate-500">Search for a country to start.</p>
          </div>
          {/* Future: <CountryCard /> component goes here */}
        </aside>

        {/* 3. THE MAP: Fills the remaining space */}
        <main className="flex-1 relative">
          <MapContainer center={[20, 0]} zoom={3} className="h-full w-full">
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          </MapContainer>
        </main>
      </div>
    </div>
  );
}

export default App;