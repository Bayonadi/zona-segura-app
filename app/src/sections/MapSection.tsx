import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Check, X, Navigation, Crosshair } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useApp } from '@/context/AppContext';
import PulseButton from '@/components/PulseButton';
import { testCenters } from '@/data/mockData';
import type { TestCenter, AppState } from '@/types';

// Fix Leaflet default icons
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function createCustomIcon(color: string) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 0C7.16 0 0 7.16 0 16c0 12 16 24 16 24s16-12 16-24c0-8.84-7.16-16-16-16z" fill="${color}"/>
      <circle cx="16" cy="16" r="6" fill="white"/>
    </svg>`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -40],
  });
}

const markerColors: Record<string, string> = {
  hospital: '#C4674F',
  pharmacy: '#D4956B',
  ngo: '#8A9570',
};

const filterOptions: { id: string; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'hospital', label: 'Hospitales' },
  { id: 'pharmacy', label: 'Farmacias' },
  { id: 'ngo', label: 'ONGs' },
  { id: 'free', label: 'Pruebas Gratis' },
];

export default function MapSection() {
  const { state, dispatch } = useApp();
  const [selectedCenter, setSelectedCenter] = useState<TestCenter | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<L.Marker[]>([]);

  const filteredCenters = useMemo(() => {
    if (state.mapFilter === 'all') return testCenters;
    if (state.mapFilter === 'free') return testCenters.filter((c) => c.isFree);
    return testCenters.filter((c) => c.type === state.mapFilter);
  }, [state.mapFilter]);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [7.0617, -73.854],
      zoom: 13,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update markers when filtered centers change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear existing markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // Add new markers
    filteredCenters.forEach((center) => {
      const marker = L.marker([center.lat, center.lng], {
        icon: createCustomIcon(markerColors[center.type] || '#C4674F'),
      })
        .addTo(map)
        .on('click', () => {
          setSelectedCenter(center);
          map.flyTo([center.lat, center.lng], 15, { duration: 0.8 });
        });

      const popupContent = `
        <div style="background:#221814;border-radius:16px;padding:16px;min-width:180px;max-width:220px;color:#F5F5F0;font-family:Inter,sans-serif;">
          <h3 style="font-size:15px;font-weight:600;margin:0 0 4px;color:#F5F5F0;">${center.name}</h3>
          <p style="font-size:11px;color:#C4674F;margin:0 0 8px;text-transform:capitalize;">${center.type === 'ngo' ? 'ONG' : center.type}</p>
          <p style="font-size:11px;color:rgba(245,245,240,0.6);margin:0 0 8px;">${center.address}</p>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px;">
            ${center.services.map((s) => `<span style="font-size:10px;padding:2px 8px;border-radius:9999px;background:rgba(196,103,79,0.15);color:#D4956B;">${s}</span>`).join('')}
            ${center.isFree ? '<span style="font-size:10px;padding:2px 8px;border-radius:9999px;background:rgba(138,149,112,0.15);color:#8A9570;">Gratis</span>' : ''}
          </div>
          <p style="font-size:10px;color:#8A9570;margin:0;">${center.hours}</p>
        </div>
      `;

      marker.bindPopup(popupContent, {
        className: 'warm-popup',
        closeButton: false,
        offset: [0, -10],
      });

      markersRef.current.push(marker);
    });
  }, [filteredCenters]);

  const handleUserLocation = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.flyTo([7.0617, -73.854], 15, { duration: 0.8 });
    }
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedCenter(null);
  }, []);

  return (
    <section className="h-full flex flex-col lg:flex-row bg-[#141414] pt-[env(safe-area-inset-top,0px)] relative overflow-hidden">
      
      {/* Sidebar for PC / Header for Mobile */}
      <div className="shrink-0 lg:w-[380px] flex flex-col bg-[#221814]/90 backdrop-blur-xl border-b lg:border-b-0 lg:border-r border-[#DCC8A5]/8 z-20">
        <div className="px-5 py-4 border-b border-[#DCC8A5]/8">
          <h2 className="text-xl font-medium text-[#F5F5F0]" style={{ fontFamily: 'Playfair Display, serif' }}>
            Centros de Prueba
          </h2>
          <p className="text-xs text-[rgba(245,245,240,0.5)] mt-1">Encuentra dónde realizarte pruebas seguras</p>
        </div>

        {/* Filter Bar */}
        <div className="px-4 py-3 bg-[#141414]">
          <div className="flex gap-2 overflow-x-auto scrollbar-none pb-1">
            {filterOptions.map((opt) => (
              <motion.button
                key={opt.id}
                onClick={() => {
                  dispatch({ type: 'SET_MAP_FILTER', filter: opt.id as AppState['mapFilter'] });
                  setSelectedCenter(null); // Clear selection on filter change
                }}
                className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-[#C4674F]/50 ${
                  state.mapFilter === opt.id
                    ? 'bg-[#C4674F] text-[#F5F5F0]'
                    : 'bg-[#221814] text-[rgba(245,245,240,0.6)] hover:text-[#F5F5F0]'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {opt.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Center List (Visible only on PC or when no center is selected on mobile) */}
        <div className="flex-1 overflow-y-auto hidden lg:block px-4 py-4 space-y-3">
          {filteredCenters.map(center => (
            <div 
              key={center.id}
              onClick={() => {
                setSelectedCenter(center);
                mapRef.current?.flyTo([center.lat, center.lng], 15, { duration: 0.8 });
              }}
              className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                selectedCenter?.id === center.id 
                  ? 'bg-[#C4674F]/10 border-[#C4674F]/30' 
                  : 'bg-[#1a1a1a] border-[#DCC8A5]/10 hover:border-[#DCC8A5]/30'
              }`}
            >
              <h3 className="text-[15px] font-semibold text-[#F5F5F0]">{center.name}</h3>
              <p className="text-xs text-[#D4956B] capitalize mb-2">{center.type === 'ngo' ? 'ONG' : center.type}</p>
              
              <div className="flex items-start gap-2 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[rgba(245,245,240,0.4)] mt-0.5 shrink-0" />
                <span className="text-xs text-[rgba(245,245,240,0.6)]">{center.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[rgba(245,245,240,0.4)] shrink-0" />
                <span className="text-xs text-[rgba(245,245,240,0.6)] truncate">{center.hours}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative min-h-[50vh]">
        <div ref={mapContainerRef} className="w-full h-full" />

        {/* User Location Button */}
        <motion.button
          onClick={handleUserLocation}
          className="absolute right-4 top-4 z-[400] w-12 h-12 rounded-full bg-[#221814] shadow-lg flex items-center justify-center border border-[#DCC8A5]/10 focus:outline-none focus:ring-2 focus:ring-[#C4674F]/50"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Mi ubicación"
        >
          <Crosshair className="w-5 h-5 text-[#F5F5F0]" />
        </motion.button>
      </div>

      {/* Bottom Sheet Detail (Mobile Only) */}
      <AnimatePresence>
        {selectedCenter && (
          <motion.div
            className="lg:hidden absolute bottom-0 left-0 right-0 z-30 bg-[#221814] rounded-t-3xl shadow-[0_-8px_32px_rgba(0,0,0,0.3)] max-h-[60%] overflow-y-auto"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 35 }}
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-[rgba(245,245,240,0.3)]" />
            </div>

            <div className="px-5 pb-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#F5F5F0]">{selectedCenter.name}</h3>
                  <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full capitalize ${
                    selectedCenter.type === 'hospital' ? 'bg-[#C4674F]/15 text-[#C4674F]' :
                    selectedCenter.type === 'pharmacy' ? 'bg-[#D4956B]/15 text-[#D4956B]' :
                    'bg-[#8A9570]/15 text-[#8A9570]'
                  }`}>
                    {selectedCenter.type === 'ngo' ? 'ONG' : selectedCenter.type}
                  </span>
                </div>
                <motion.button
                  onClick={handleCloseDetail}
                  className="w-8 h-8 rounded-full bg-[#2E1F16] flex items-center justify-center focus:outline-none"
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-4 h-4 text-[rgba(245,245,240,0.6)]" />
                </motion.button>
              </div>

              {/* Info */}
              <div className="space-y-3 mb-5">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D4956B] mt-0.5 shrink-0" />
                  <span className="text-sm text-[rgba(245,245,240,0.72)]">{selectedCenter.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D4956B] shrink-0" />
                  <a href={`tel:${selectedCenter.phone}`} className="text-sm text-[#D4956B] hover:underline">
                    {selectedCenter.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#D4956B] shrink-0" />
                  <span className="text-sm text-[rgba(245,245,240,0.72)]">{selectedCenter.hours}</span>
                </div>
              </div>

              {/* Services */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-[rgba(245,245,240,0.5)] uppercase tracking-wider mb-2">
                  Servicios disponibles
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedCenter.services.map((s) => (
                    <span key={s} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-[#8A9570]/10 text-[#8A9570]">
                      <Check className="w-3 h-3" />
                      {s}
                    </span>
                  ))}
                  {selectedCenter.isFree && (
                    <span className="text-xs px-3 py-1.5 rounded-full bg-[#C4674F]/10 text-[#C4674F] font-medium">
                      Pruebas Gratuitas
                    </span>
                  )}
                </div>
              </div>

              {/* CTA */}
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${selectedCenter.lat},${selectedCenter.lng}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <PulseButton variant="primary" size="md" fullWidth pulse={false}>
                  <Navigation className="w-4 h-4 inline mr-2" />
                  Cómo llegar
                </PulseButton>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
