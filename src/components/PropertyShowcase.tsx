import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Maximize2, Compass, Tag, Calendar, ShieldCheck, ChevronRight, Calculator, Check } from "lucide-react";
import { PROPERTIES } from "../data";
import { Property } from "../types";

interface PropertyShowcaseProps {
  onInquireClick: (propertyName: string) => void;
}

export default function PropertyShowcase({ onInquireClick }: PropertyShowcaseProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property>(PROPERTIES[0]);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  
  // Custom interactive property upgrades
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([]);
  
  const upgradesList = [
    { id: "smarthome", name: "Circadian Smart Home Control", price: 45000 },
    { id: "security", name: "Biometric Secure Panic Vault", price: 125000 },
    { id: "solargrid", name: "Off-Grid Solar & Tesla Powerwalls", price: 85000 },
    { id: "wellness", name: "Himalayan Salt Sauna & Cryo Plunge", price: 110000 }
  ];

  const toggleUpgrade = (id: string) => {
    if (selectedUpgrades.includes(id)) {
      setSelectedUpgrades(selectedUpgrades.filter(item => item !== id));
    } else {
      setSelectedUpgrades([...selectedUpgrades, id]);
    }
  };

  const calculateTotalPrice = () => {
    const basePrice = selectedProperty.priceNumeric;
    const upgradesPrice = upgradesList
      .filter(up => selectedUpgrades.includes(up.id))
      .reduce((sum, up) => sum + up.price, 0);
    return basePrice + upgradesPrice;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(amount);
  };

  // Specs array helper
  const getSpecsList = (property: Property) => [
    { key: "location", label: "Location", value: property.specs.location, icon: MapPin },
    { key: "size", label: "Internal Footprint", value: property.specs.size, icon: Maximize2 },
    { key: "price", label: "Listing Valuations", value: property.specs.price, icon: Tag },
    { key: "bedrooms", label: "Bedrooms & Suites", value: property.specs.bedrooms, icon: Check },
    { key: "bathrooms", label: "Bathroom Sanctuaries", value: property.specs.bathrooms, icon: Check },
    { key: "garage", label: "Vehicle Gallery", value: property.specs.garage, icon: ShieldCheck },
    { key: "views", label: "Unobstructed Views", value: property.specs.views, icon: Compass },
    { key: "year", label: "Completion Year", value: property.specs.year, icon: Calendar }
  ];

  return (
    <section
      id="properties"
      className="relative py-24 md:py-32 bg-[#0B0B0C] border-t border-[#1A1A1C]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4A373] font-semibold mb-3 block">
              ESTATE PORTFOLIO
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light text-white leading-tight">
              View Bestatendes
            </h2>
          </div>
          <p className="text-gray-400 font-light text-sm md:text-base max-w-md leading-relaxed">
            Select an estate card below to explore real-time spec matrices, architectural highlights, and customize high-end luxury upgrade valuations dynamically.
          </p>
        </div>

        {/* Content Split: Cards Grid (Left) & Spec Matrix (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Two Property Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8" id="properties-grid">
            {PROPERTIES.map((property) => {
              const isSelected = selectedProperty.id === property.id;
              return (
                <div
                  id={`property-card-${property.id}`}
                  key={property.id}
                  onClick={() => {
                    setSelectedProperty(property);
                    setSelectedUpgrades([]); // Reset upgrades on switch
                  }}
                  className={`group relative cursor-pointer border p-3 transition-all duration-700 select-none ${
                    isSelected
                      ? "border-[#D4A373] bg-[#121214] shadow-[0_0_30px_rgba(212,163,115,0.08)]"
                      : "border-[#1A1A1C] bg-[#0E0E10] hover:border-gray-700"
                  }`}
                >
                  {/* Image Container with Zoom hover effect */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-neutral-900 border border-neutral-800">
                    <img
                      src={property.imageUrl}
                      alt={property.name}
                      className="w-full h-full object-cover transform scale-100 group-hover:scale-108 transition-transform duration-1000 ease-out"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Golden Selection Badge */}
                    {isSelected && (
                      <div className="absolute top-4 left-4 bg-[#D4A373] text-[#0B0B0C] text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 shadow-md">
                        Selected Masterpiece
                      </div>
                    )}

                    {/* Gradient Overlay for overlay text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85" />

                    {/* Floating Title Overlay inside Card */}
                    <div className="absolute bottom-6 left-6 right-6 z-10">
                      <p className="text-[10px] uppercase tracking-widest text-[#D4A373] font-semibold mb-1">
                        {property.location}
                      </p>
                      <h3 className="font-serif text-2xl text-white font-medium mb-1 leading-tight">
                        {property.name}
                      </h3>
                      <p className="text-white/70 text-sm font-serif italic">
                        {property.price}
                      </p>
                    </div>
                  </div>

                  {/* Highlight card indicators */}
                  <div className="flex items-center justify-between mt-4 px-2">
                    <span className="text-xs uppercase tracking-widest text-gray-500 group-hover:text-[#D4A373] transition-colors duration-300">
                      VIEW FULL SPECS
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      isSelected ? "translate-x-1 text-[#D4A373]" : "text-gray-600 group-hover:text-[#D4A373] group-hover:translate-x-1"
                    }`} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Interactive Spec Matrix */}
          <div className="lg:col-span-5 bg-[#121214] border border-[#1A1A1C] p-8 md:p-10 relative" id="spec-matrix-container">
            {/* Ambient gold glow line on top of card */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#D4A373] to-transparent" />

            <div className="mb-8">
              <span className="text-[10px] font-semibold tracking-[0.25em] text-[#D4A373] uppercase">
                NESSTLIINE SPECIFICATION MATRIX
              </span>
              <h3 className="font-serif text-3xl text-white font-light mt-1 mb-3">
                {selectedProperty.name}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {selectedProperty.description}
              </p>
            </div>

            {/* Matrix Rows (with row hover highlight requested) */}
            <div className="border-t border-b border-[#1A1A1C] divide-y divide-[#1A1A1C] mb-8" id="spec-matrix-rows">
              {getSpecsList(selectedProperty).map((spec) => {
                const Icon = spec.icon;
                const isHovered = hoveredRow === spec.key;
                return (
                  <div
                    id={`spec-row-${spec.key}`}
                    key={spec.key}
                    onMouseEnter={() => setHoveredRow(spec.key)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className="flex items-center justify-between py-4 group transition-all duration-300 cursor-default px-2 relative overflow-hidden"
                  >
                    {/* Sliding row highlight effect on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r from-[#D4A373]/5 via-transparent to-transparent transition-transform duration-500 -translate-x-full ${
                      isHovered ? "translate-x-0" : ""
                    }`} />

                    <div className="flex items-center gap-3 relative z-10">
                      <Icon className={`w-4 h-4 transition-colors duration-300 ${
                        isHovered ? "text-[#D4A373] scale-110" : "text-gray-500"
                      }`} />
                      <span className={`text-xs uppercase tracking-widest transition-colors duration-300 ${
                        isHovered ? "text-white" : "text-gray-400"
                      }`}>
                        {spec.label}
                      </span>
                    </div>

                    <span className={`text-sm font-serif transition-colors duration-300 relative z-10 ${
                      isHovered ? "text-[#D4A373] translate-x-[-4px]" : "text-[#E5E5E5]"
                    }`}>
                      {spec.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Interactive Section: Luxury Upgrade Configurator */}
            <div className="bg-[#0E0E10] border border-[#1A1A1C] p-6 mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-4 h-4 text-[#D4A373]" />
                <h4 className="text-xs font-semibold tracking-wider text-white uppercase">
                  VIP AMENITY CONFIGURATOR
                </h4>
              </div>
              <p className="text-xs text-gray-500 font-light mb-4">
                Tailor this estate to your personal security and lifestyle preferences. Upgrade selections accumulate dynamically.
              </p>
              
              <div className="flex flex-col gap-3 mb-6" id="upgrades-checkboxes">
                {upgradesList.map((upgrade) => {
                  const isChecked = selectedUpgrades.includes(upgrade.id);
                  return (
                    <button
                      id={`upgrade-checkbox-${upgrade.id}`}
                      key={upgrade.id}
                      onClick={() => toggleUpgrade(upgrade.id)}
                      className={`flex items-center justify-between p-3 border text-left transition-all duration-300 ${
                        isChecked 
                          ? "border-[#D4A373] bg-[#D4A373]/5 text-white" 
                          : "border-[#1A1A1C] hover:border-gray-600 text-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 border flex items-center justify-center transition-all ${
                          isChecked ? "border-[#D4A373] bg-[#D4A373]" : "border-gray-600"
                        }`}>
                          {isChecked && <Check className="w-3 h-3 text-[#0B0B0C]" />}
                        </div>
                        <span className="text-xs font-medium">{upgrade.name}</span>
                      </div>
                      <span className="text-xs font-serif text-[#D4A373]">{formatCurrency(upgrade.price)}</span>
                    </button>
                  );
                })}
              </div>

              {/* Recalculated Valuation */}
              <div className="flex items-center justify-between pt-4 border-t border-[#1A1A1C]">
                <div>
                  <p className="text-[10px] tracking-widest text-gray-500 uppercase">ESTIMATED VIP VALUATION</p>
                  <p className="text-lg font-serif font-bold text-[#D4A373]">
                    {formatCurrency(calculateTotalPrice())}
                  </p>
                </div>
                {selectedUpgrades.length > 0 && (
                  <span className="text-[10px] bg-[#D4A373]/10 text-[#D4A373] border border-[#D4A373]/20 px-2 py-1 font-mono">
                    +{selectedUpgrades.length} CUSTOMIZED
                  </span>
                )}
              </div>
            </div>

            {/* Direct Consultation Request */}
            <button
              id="spec-inquire-btn"
              onClick={() => onInquireClick(selectedProperty.name)}
              className="w-full text-center py-4 border border-[#D4A373] text-[#D4A373] hover:text-[#0B0B0C] hover:bg-[#D4A373] font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_4px_20px_rgba(212,163,115,0.05)]"
            >
              Inquire About {selectedProperty.name}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
