import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './ParkingMapsPage.css';

// Add this fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

export default function ParkingMapsPage() {
  const center = [23.0225, 72.5714]; // Ahmedabad coordinates
  const parkingSlots = [
    { id: 1, position: [23.0225, 72.5714], status: 'available', name: 'Law Garden Parking', capacity: 50 },
    { id: 2, position: [23.0250, 72.5700], status: 'occupied', name: 'Manek Chowk Parking', capacity: 30 },
    { id: 3, position: [23.0200, 72.5730], status: 'available', name: 'SG Highway Parking', capacity: 40 },
    { id: 4, position: [23.0240, 72.5680], status: 'occupied', name: 'Navrangpura Parking', capacity: 25 }
  ];
  const statusColors = {
    available: 'green',
    occupied: 'red'
  };

  return (
    <div className="map-container">
      <MapContainer 
        center={center} 
        zoom={15}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {parkingSlots.map((slot) => (
          <CircleMarker
            key={slot.id}
            center={slot.position}
            radius={10}
            pathOptions={{ color: 'white', fillColor: statusColors[slot.status], fillOpacity: 0.8, weight: 1 }}
          >
            <Tooltip>
              {`Name: ${slot.name}\nStatus: ${slot.status}\nCapacity: ${slot.capacity}`}
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
