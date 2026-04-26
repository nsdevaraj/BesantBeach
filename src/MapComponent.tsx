import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Merchant } from './merchantData';

const defaultIconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const defaultIconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const defaultShadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: defaultIconUrl,
  iconRetinaUrl: defaultIconRetinaUrl,
  shadowUrl: defaultShadowUrl,
});

const customIcon = new L.Icon({

  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const groceryIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const cafeIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-violet.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function getIcon(category: string) {
  if (category === 'Grocery') return groceryIcon;
  if (category === 'Cafe/Dessert') return cafeIcon;
  return customIcon; // Restaurant default
}

interface MapComponentProps {
  merchants: Merchant[];
  selectedMerchantId: string | null;
  onSelectMerchant: (id: string | null) => void;
}

// Component to handle auto-panning when a point is selected
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 17, { animate: true, duration: 1 });
    }
  }, [center, map]);
  return null;
}

export default function MapComponent({ merchants, selectedMerchantId, onSelectMerchant }: MapComponentProps) {
  // Besant Nagar Coordinates
  const defaultCenter: [number, number] = [13.0010, 80.2709];
  const selectedMerchant = merchants.find(m => m.id === selectedMerchantId);
  const center = selectedMerchant ? [selectedMerchant.lat, selectedMerchant.lng] as [number, number] : defaultCenter;

  return (
    <MapContainer 
      center={defaultCenter} 
      zoom={16} 
      className="w-full h-full rounded-lg shadow-sm"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      {merchants.map((merchant) => (
        <Marker 
          key={merchant.id} 
          position={[merchant.lat, merchant.lng]}
          icon={getIcon(merchant.category)}
          eventHandlers={{
            click: () => onSelectMerchant(merchant.id),
          }}
        >
          <Popup>
            <div className="font-sans">
              <h3 className="font-bold text-gray-900 text-base mb-1">{merchant.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{merchant.address}</p>
              <div className="flex flex-wrap gap-1">
                {merchant.accepts.map((t, idx) => (
                  <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full font-medium">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
      <MapUpdater center={center} />
    </MapContainer>
  );
}
