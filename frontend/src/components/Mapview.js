import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function MapView() {
  return (
    <MapContainer
      center={[10.8505, 76.2711]} // Example: Kerala, India
      zoom={5}
      className="h-96 w-full rounded-2xl shadow-lg"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='© <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
      />

      <Marker position={[10.8505, 76.2711]}>
        <Popup>🐟 Kerala Fisheries Zone</Popup>
      </Marker>
      <Marker position={[19.076, 72.8777]}>
        <Popup>🌊 Mumbai Coastal Data</Popup>
      </Marker>
      <Marker position={[13.0827, 80.2707]}>
        <Popup>🦀 Chennai Bay Studies</Popup>
      </Marker>
    </MapContainer>
  );
}
