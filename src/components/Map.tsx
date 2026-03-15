import { useEffect } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Cafe } from '../types';
import { Typography, Box } from '@mui/material';

let DefaultIcon = L.icon({
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const customIcon = new L.Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

function MapEvents({
  onMoveEnd,
}: {
  onMoveEnd?: (center: [number, number]) => void;
}) {
  useMapEvents({
    dragend: (e) => {
      if (onMoveEnd) {
        const center = e.target.getCenter();
        onMoveEnd([center.lat, center.lng]);
      }
    },
    zoomend: (e) => {
      if (onMoveEnd) {
        const center = e.target.getCenter();
        onMoveEnd([center.lat, center.lng]);
      }
    },
  });
  return null;
}

interface MapProps {
  userLocation: [number, number];
  cafes: Cafe[];
  onSelectCafe: (cafe: Cafe) => void;
  selectedCafeId?: string;
  onMoveEnd?: (center: [number, number]) => void;
}

export default function Map({
  userLocation,
  cafes,
  onSelectCafe,
  selectedCafeId,
  onMoveEnd,
}: MapProps) {
  return (
    <Box
      sx={{ width: '100%', height: '100%', zIndex: 0, position: 'relative' }}
    >
      <MapContainer
        center={userLocation}
        zoom={14}
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={userLocation} />
        <MapEvents onMoveEnd={onMoveEnd} />

        {/* User Location Marker */}
        <Marker position={userLocation}>
          <Popup>You are here</Popup>
        </Marker>

        {/* Cafe Markers */}
        {cafes.map((cafe) => (
          <Marker
            key={cafe.id}
            position={[cafe.lat, cafe.lng]}
            icon={cafe.id === selectedCafeId ? customIcon : DefaultIcon}
            eventHandlers={{
              click: () => onSelectCafe(cafe),
            }}
          >
            <Popup>
              <Typography variant="subtitle2" fontWeight="bold">
                {cafe.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ⭐ {cafe.rating.toFixed(1)} ({cafe.reviews.length} reviews)
              </Typography>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </Box>
  );
}
