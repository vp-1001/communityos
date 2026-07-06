import React, { useState } from 'react';
import { Map, Layers, Navigation, ZoomIn, ZoomOut, AlertCircle, X } from 'lucide-react';

/**
 * Google Maps API Replacement Instructions:
 * 
 * 1. Install Google Maps library: npm install @react-google-maps/api
 * 2. Import GoogleMap, Marker, and InfoWindow components.
 * 3. Replace the SVG container below with:
 * 
 *    <GoogleMap 
 *      mapContainerStyle={containerStyle} 
 *      center={center} 
 *      zoom={14} 
 *      options={{ styles: darkMapStyles }}
 *    >
 *      {markers.map(m => (
 *        <Marker 
 *          key={m.id} 
 *          position={{ lat: m.lat, lng: m.lng }} 
 *          onClick={() => handleMarkerSelect(m)}
 *        />
 *      ))}
 *      {selectedMarker && (
 *        <InfoWindow 
 *          position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
 *          onCloseClick={() => setSelectedMarker(null)}
 *        >
 *          {renderPopupContent(selectedMarker)}
 *        </InfoWindow>
 *      )}
 *    </GoogleMap>
 */

export default function MapPlaceholder({ onMarkerSelectExternal }) {
  const [mapType, setMapType] = useState('terrain'); // terrain, satellite, road
  const [activeLayers, setActiveLayers] = useState({ traffic: true, incidents: true });
  const [selectedMarker, setSelectedMarker] = useState(null);

  // Core incidents plotted in local coordinates (percent of container height/width)
  // and real world coordinates (lat/lng) for direct integration compatibility.
  const [markers, setMarkers] = useState([
    { 
      id: 1, 
      name: 'Ambulance Congestion (Metropolitan ER)', 
      severity: 'Critical', 
      status: 'Active', 
      department: 'Health Services', 
      lat: 34.0522, 
      lng: -118.2437, 
      x: '75%', 
      y: '32%',
      color: 'rose-500'
    },
    { 
      id: 2, 
      name: 'Storm Drain Overflow (12th St Underpass)', 
      severity: 'High', 
      status: 'Dispatched', 
      department: 'Public Works', 
      lat: 34.0622, 
      lng: -118.2537, 
      x: '38%', 
      y: '68%',
      color: 'amber-500'
    },
    { 
      id: 3, 
      name: 'Disabled Vehicle (Northbound Main St)', 
      severity: 'Medium', 
      status: 'Investigating', 
      department: 'Transit Operations', 
      lat: 34.0422, 
      lng: -118.2337, 
      x: '58%', 
      y: '48%',
      color: 'amber-500'
    },
    { 
      id: 4, 
      name: 'Industrial Exhaust Leak (Zone West)', 
      severity: 'Medium', 
      status: 'Monitoring', 
      department: 'Environmental Health', 
      lat: 34.0722, 
      lng: -118.2637, 
      x: '18%', 
      y: '22%',
      color: 'emerald-500'
    }
  ]);

  const toggleLayer = (layer) => {
    setActiveLayers(prev => ({ ...prev, [layer]: !prev[layer] }));
  };

  const handleMarkerClick = (marker) => {
    setSelectedMarker(marker);
    if (onMarkerSelectExternal) {
      onMarkerSelectExternal(marker);
    }
  };

  return (
    <div className="console-card h-[400px] flex flex-col relative overflow-hidden bg-[#16171d]">
      
      {/* Map Header Controls */}
      <div className="flex items-center justify-between border-b border-[#303136] px-3 py-2 bg-[#1c1d20] z-10">
        <div className="flex items-center space-x-2">
          <Map className="h-4 w-4 text-[#1a73e8]" />
          <span className="text-[12px] font-semibold text-white tracking-wide">Live Operations Map</span>
        </div>

        <div className="flex items-center space-x-2">
          {/* Map Layer Toggles */}
          <div className="flex items-center border border-[#303136] rounded text-[11px] bg-[#121212] overflow-hidden">
            <button
              onClick={() => toggleLayer('incidents')}
              className={`px-2 py-1 transition-all ${activeLayers.incidents ? 'bg-[#2d2e32] text-white font-medium' : 'text-gray-500'}`}
            >
              Incidents
            </button>
            <button
              onClick={() => toggleLayer('traffic')}
              className={`px-2 py-1 border-l border-[#303136] transition-all ${activeLayers.traffic ? 'bg-[#2d2e32] text-white font-medium' : 'text-gray-500'}`}
            >
              Traffic Flow
            </button>
          </div>

          {/* Map Style Dropdown */}
          <select
            value={mapType}
            onChange={(e) => setMapType(e.target.value)}
            className="text-[11px] bg-[#121212] border border-[#303136] rounded px-2 py-1 text-gray-300 focus:outline-none focus:border-[#1a73e8]"
          >
            <option value="terrain">Vector Dark</option>
            <option value="satellite">Satellite View</option>
            <option value="road">Hybrid Road</option>
          </select>
        </div>
      </div>

      {/* Map Visual Container (Mock Canvas/SVG Map Grid) */}
      <div className="flex-1 relative cursor-grab active:cursor-grabbing overflow-hidden">
        {/* Mock Satellite or Terrain Background Style */}
        <div className="absolute inset-0 bg-[#121214] opacity-90">
          {mapType === 'satellite' ? (
            <div className="absolute inset-0 bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px] bg-sky-950/20" />
          ) : (
            // Custom SVG grid system mimicking roads and grids
            <svg width="100%" height="100%" className="absolute inset-0 opacity-40">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2c2d30" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* Fake main street grids */}
              <line x1="0" y1="150" x2="1000" y2="150" stroke="#334155" strokeWidth="6" strokeDasharray="5,5" />
              <line x1="0" y1="280" x2="1000" y2="280" stroke="#334155" strokeWidth="8" />
              <line x1="300" y1="0" x2="300" y2="500" stroke="#334155" strokeWidth="6" />
              <line x1="650" y1="0" x2="650" y2="500" stroke="#334155" strokeWidth="8" />
              
              {/* Traffic Flow Overlay */}
              {activeLayers.traffic && (
                <>
                  <path d="M 300 0 L 300 500" fill="none" stroke="#db4437" strokeWidth="2" strokeDasharray="10,10" className="animate-pulse" />
                  <path d="M 0 280 L 1000 280" fill="none" stroke="#f4b400" strokeWidth="2" />
                  <path d="M 650 0 L 650 500" fill="none" stroke="#0f9d58" strokeWidth="3" />
                </>
              )}
            </svg>
          )}
        </div>

        {/* GPS Coordinates overlay corners */}
        <div className="absolute bottom-1 right-2 text-[9px] font-mono text-gray-500 select-none">
          34.0522° N, 118.2437° W
        </div>
        <div className="absolute top-2 left-2 bg-[#1c1d20]/80 backdrop-blur border border-[#303136] px-1.5 py-0.5 rounded text-[10px] font-mono text-gray-400 select-none">
          MOCK GOOGLE MAPS API CANVAS
        </div>

        {/* Dynamic Markers */}
        {activeLayers.incidents && markers.map((marker) => (
          <button
            key={marker.id}
            onClick={() => handleMarkerClick(marker)}
            style={{ left: marker.x, top: marker.y }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group focus:outline-none z-20"
          >
            {/* Pulsing indicator */}
            <span className="absolute inline-flex h-6 w-6 rounded-full bg-blue-500/30 animate-ping opacity-75"></span>
            
            {/* Pin core icon */}
            <div className={`relative h-4.5 w-4.5 rounded-full flex items-center justify-center border border-black shadow-md cursor-pointer transition-all duration-150 ${
              marker.severity === 'Critical' ? 'bg-rose-600 hover:scale-125' : 'bg-amber-500 hover:scale-125'
            }`}>
              <AlertCircle className="h-2.5 w-2.5 text-white" />
            </div>
            
            {/* Tooltip on hover */}
            <span className="absolute left-6 top-1/2 -translate-y-1/2 hidden group-hover:block bg-[#202124] text-[10px] text-white border border-[#303136] px-2 py-0.5 rounded whitespace-nowrap shadow-xl z-50">
              {marker.name}
            </span>
          </button>
        ))}

        {/* Detailed Marker Popup Card (Matches requested properties) */}
        {selectedMarker && (
          <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 bg-[#1e2022] border border-[#303136] rounded-lg shadow-2xl p-3.5 z-30 animate-slide-up">
            <div className="flex items-start justify-between border-b border-[#303136] pb-2 mb-2.5">
              <div className="flex items-center space-x-2">
                <div className={`h-2.5 w-2.5 rounded-full ${selectedMarker.severity === 'Critical' ? 'bg-rose-500' : 'bg-amber-500'}`} />
                <span className="text-[12px] font-bold text-white leading-tight">{selectedMarker.name}</span>
              </div>
              <button 
                onClick={() => setSelectedMarker(null)} 
                className="text-gray-500 hover:text-gray-300 p-0.5 rounded focus:outline-none"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px] font-mono">
              <div>
                <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Severity</span>
                <span className={`font-semibold ${selectedMarker.severity === 'Critical' ? 'text-rose-400' : 'text-amber-400'}`}>
                  {selectedMarker.severity}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Status</span>
                <span className="text-blue-400 font-semibold">{selectedMarker.status}</span>
              </div>
              <div className="col-span-2">
                <span className="text-gray-400 block text-[9px] uppercase tracking-wider">Assigned Department</span>
                <span className="text-white font-medium">{selectedMarker.department}</span>
              </div>
              <div className="col-span-2 border-t border-[#303136] pt-2 mt-1">
                <span className="text-gray-400 block text-[9px] uppercase tracking-wider">API Coordinates</span>
                <span className="text-gray-400">{selectedMarker.lat.toFixed(4)}° N, {selectedMarker.lng.toFixed(4)}° W</span>
              </div>
            </div>

            {/* Simulated Action */}
            <div className="mt-3 flex space-x-2">
              <button 
                onClick={() => alert(`Initiating priority dispatch for ${selectedMarker.name}`)}
                className="flex-1 py-1 rounded bg-[#1a73e8] hover:bg-[#1557b0] text-white text-[11px] font-medium"
              >
                Priority Dispatch
              </button>
              <button 
                onClick={() => setSelectedMarker(null)}
                className="px-2.5 py-1 rounded border border-[#303136] hover:bg-[#282a2d] text-gray-400 text-[11px]"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Map Zoom / Nav utility */}
      <div className="absolute right-3 bottom-12 flex flex-col space-y-1 z-10 bg-[#1c1d20] border border-[#303136] p-1 rounded shadow-lg">
        <button className="p-1 hover:bg-[#2d2e32] rounded text-gray-400 hover:text-white transition" title="Zoom In">
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        <button className="p-1 hover:bg-[#2d2e32] rounded text-gray-400 hover:text-white transition border-t border-[#303136]" title="Zoom Out">
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
