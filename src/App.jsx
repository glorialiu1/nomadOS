import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css';
import 'leaflet-defaulticon-compatibility';

function App() {
  // Center of the world view
  const center = [20, 0]; 

  return (
    <div className="flex flex-col h-screen w-full bg-slate-50">
      {/* Tailwind v4 Navbar */}
      <header className="bg-blue-600 text-white p-4 shadow-lg z-[1000] flex justify-between items-center">
        <h1 className="text-xl font-bold">🌍 NomadOS</h1>
        <button className="bg-white text-blue-600 px-4 py-1 rounded-full text-sm font-semibold hover:bg-blue-50 transition">
          My Trips
        </button>
      </header>

      {/* Map Section */}
      <main className="flex-grow">
        <MapContainer center={center} zoom={3} scrollWheelZoom={true}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Example pin for a traveler */}
          <Marker position={[59.3293, 18.0686]}>
            <Popup>
              <b>Stockholm, Sweden</b> <br />
              Perfect for a summer trip!
            </Popup>
          </Marker>
        </MapContainer>
      </main>
    </div>
  );
}

export default App;