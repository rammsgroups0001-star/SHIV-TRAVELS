import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ChevronRight,
  Car,
  CarFront,
  CheckCircle2,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
  COMPANY_INFO,
  CITIES,
  FIXED_PACKAGES,
  DISTANCE_MAP,
  FLEET_DATA,
} from '../data/travelsData.js';

export default function BookingSystem() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];

  const [tripType, setTripType] = useState('One-Way Drop');
  const [pickupCity, setPickupCity] = useState('Tata (Jamshedpur)');
  const [dropCity, setDropCity] = useState('Ranchi');
  const [selectedCarValue, setSelectedCarValue] = useState('Swift Dzire (4+1 AC)');

  const [custName, setCustName] = useState('');
  const [custPhone, setCustPhone] = useState('');
  const [travelDate, setTravelDate] = useState(defaultDate);
  const [travelTime, setTravelTime] = useState('07:00');
  const [pickupAddress, setPickupAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const activeCar = FLEET_DATA.find((c) => c.value === selectedCarValue) || FLEET_DATA[0];

  // Match fixed one-way package from Tata
  const matchedFixedPackage =
    tripType === 'One-Way Drop'
      ? FIXED_PACKAGES.find(
          (pkg) =>
            (pkg.from === pickupCity && pkg.to === dropCity) ||
            (pkg.to === pickupCity && pkg.from === dropCity)
        )
      : null;

  let km = 130;
  let totalFare = 0;
  let fareBreakdownText = '';

  if (pickupCity === dropCity) {
    km = 80;
    totalFare = activeCar.baseCharge + km * activeCar.perKmRate;
    fareBreakdownText = `Local 80 km (${activeCar.tariffLabel})`;
  } else if (matchedFixedPackage) {
    km = matchedFixedPackage.km;
    totalFare =
      activeCar.id === 'ertiga'
        ? matchedFixedPackage.ertigaFixed
        : matchedFixedPackage.dzireFixed;
    fareBreakdownText = `Fixed One-Way Package (~${km} km)`;
  } else {
    const baseKm = DISTANCE_MAP[`${pickupCity}-${dropCity}`] || 250;
    km = tripType === 'Round Trip' ? baseKm * 2 : baseKm;
    totalFare = activeCar.baseCharge + km * activeCar.perKmRate;
    fareBreakdownText = `₹${activeCar.baseCharge} + ${km} km × ₹${activeCar.perKmRate}/km`;
  }

  const formattedFare = `₹${totalFare.toLocaleString('en-IN')}`;
  const routeSummary =
    pickupCity === dropCity
      ? `${pickupCity} Local Package`
      : `${pickupCity} to ${dropCity} (${tripType})`;

  const scrollToBooking = () => {
    const el = document.getElementById('booking-box');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPackage = (pkg) => {
    setPickupCity(pkg.from);
    setDropCity(pkg.to);
    setTripType('One-Way Drop');
    scrollToBooking();
  };

  const handleSelectCar = (carVal) => {
    setSelectedCarValue(carVal);
    scrollToBooking();
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload = {
      timestamp: new Date().toLocaleString('en-IN'),
      route: routeSummary,
      vehicle: activeCar.value,
      fare: `${formattedFare} (${fareBreakdownText})`,
      name: custName,
      phone: custPhone,
      date: travelDate,
      time: travelTime,
      address: pickupAddress,
    };

    try {
      if (COMPANY_INFO.googleSheetScriptUrl) {
        await fetch(COMPANY_INFO.googleSheetScriptUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setStatusMessage(
        `✅ Thank you ${custName}! Your cab inquiry (${routeSummary} - ${activeCar.value}) for ${travelDate} has been submitted. Please also send a message on WhatsApp below for instant confirmation.`
      );
    } catch (err) {
      setStatusMessage(
        'Your inquiry has been received! Please tap the "Instant Book on WhatsApp" button below for immediate confirmation.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleWhatsAppBooking = () => {
    const message =
      `*CAB BOOKING INQUIRY - ${COMPANY_INFO.name}*%0A` +
      `--------------------------------%0A` +
      `*Name:* ${custName || 'Customer'}%0A` +
      `*Phone:* ${custPhone || 'Not Provided'}%0A` +
      `*Route:* ${routeSummary}%0A` +
      `*Car:* ${activeCar.value}%0A` +
      `*Est. Fare:* ${formattedFare} (${fareBreakdownText})%0A` +
      `*Date & Time:* ${travelDate} at ${travelTime}%0A` +
      `*Pickup Location:* ${pickupAddress || 'Will share on call'}`;

    window.open(`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${message}`, '_blank');
  };

  return (
    <>
      {/* 1. MOBILE-FIRST HERO & INSTANT FARE CALCULATOR */}
      <section id="home" className="pt-6 sm:pt-10 pb-10 sm:pb-14 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-7 sm:gap-10 items-center">
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] sm:text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
              100% Own AC Fleet • Jamshedpur (Tata) Based
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Safe &amp; Affordable{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                Outstation Cabs
              </span>{' '}
              From Tata.
            </h1>

            <p className="text-slate-600 text-sm sm:text-lg leading-relaxed">
              Book clean AC <strong>Swift Dzire</strong> &amp; <strong>Maruti Ertiga</strong> cabs
              for <strong>Ranchi (₹1,800)</strong>, <strong>Dhanbad (₹2,700)</strong>,{' '}
              <strong>Kolkata (₹5,000)</strong> &amp; outstation trips directly from our own fleet.
            </p>

            {/* Clear Notice: No Car Attachment / No Old Car Selling */}
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-2.5">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-950 leading-relaxed">
                <strong>Important Notice:</strong> We operate passenger cab services exclusively
                with our own company vehicles.{' '}
                <strong>
                  Please do not call for vehicle attachment, monthly car rental, or buying and
                  selling used cars.
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-1">
              <div className="glass-card p-3 sm:p-3.5 rounded-2xl text-center sm:text-left">
                <p className="text-lg sm:text-2xl font-extrabold text-slate-900">₹1,800</p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Tata → Ranchi</p>
              </div>
              <div className="glass-card p-3 sm:p-3.5 rounded-2xl text-center sm:text-left">
                <p className="text-lg sm:text-2xl font-extrabold text-blue-600">24/7</p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Doorstep Pickup</p>
              </div>
              <div className="glass-card p-3 sm:p-3.5 rounded-2xl text-center sm:text-left">
                <p className="text-lg sm:text-2xl font-extrabold text-slate-900">100%</p>
                <p className="text-[11px] sm:text-xs text-slate-500 font-medium">Own AC Cars</p>
              </div>
            </div>
          </div>

          {/* Right Live Route & Fare Calculator */}
          <div id="calculator" className="lg:col-span-6">
            <div className="glass-card rounded-3xl p-5 sm:p-8 border border-white shadow-xl">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    Check Route &amp; Instant Fare
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select route &amp; car to auto-fill booking form
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                  Live Tariff
                </span>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setTripType('One-Way Drop')}
                    className={`py-2.5 text-xs font-bold rounded-lg transition ${
                      tripType === 'One-Way Drop'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    One-Way Drop
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripType('Round Trip')}
                    className={`py-2.5 text-xs font-bold rounded-lg transition ${
                      tripType === 'Round Trip'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Round Trip
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Pickup City
                    </label>
                    <select
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      className="glass-input w-full px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      {CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Drop City
                    </label>
                    <select
                      value={dropCity}
                      onChange={(e) => setDropCity(e.target.value)}
                      className="glass-input w-full px-3 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      {CITIES.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Select Car
                  </label>
                  <select
                    value={selectedCarValue}
                    onChange={(e) => setSelectedCarValue(e.target.value)}
                    className="glass-input w-full px-3.5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-800"
                  >
                    {FLEET_DATA.map((car) => (
                      <option key={car.id} value={car.value}>
                        {car.value} — {car.tariffLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-blue-100 font-medium">{routeSummary}</p>
                    <p className="text-2xl font-extrabold mt-0.5">{formattedFare}</p>
                    <p className="text-[11px] text-blue-100 mt-0.5">
                      {activeCar.value} • {fareBreakdownText}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={scrollToBooking}
                    className="w-full sm:w-auto bg-white text-blue-700 hover:bg-blue-50 active:scale-95 font-bold text-xs px-4 py-3 rounded-xl shadow-md transition text-center"
                  >
                    Proceed to Book →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FIXED ONE-WAY ROUTE PACKAGES FROM TATA */}
      <section id="packages" className="py-10 sm:py-12 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 sm:mb-8 gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              Special Fixed Rates
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              Popular Routes From Tata (Jamshedpur)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Tap any route card to auto-fill it in the booking form below.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {FIXED_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => handleSelectPackage(pkg)}
              className="glass-card rounded-2xl p-5 sm:p-6 cursor-pointer hover:border-blue-400 active:scale-[0.99] transition group"
            >
              <div className="flex items-center justify-between text-xs font-bold mb-3">
                <span className={`px-2.5 py-1 rounded-md ${pkg.tagClass}`}>{pkg.tag}</span>
                <span className="text-slate-600">~{pkg.km} KM</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
                {pkg.from} <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" /> {pkg.to}
              </h3>
              <p className="text-xs text-slate-500 mt-1">{pkg.desc}</p>

              <div className="mt-4 pt-3.5 border-t border-slate-200/70 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">Dzire Fixed Fare</span>
                  <span className="text-xl font-extrabold text-slate-900">
                    ₹{pkg.dzireFixed.toLocaleString('en-IN')}/-
                  </span>
                </div>
                <span className="text-xs font-bold text-blue-600 group-hover:translate-x-1 transition flex items-center gap-1">
                  Select Route <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR CARS & RENT DETAILS */}
      <section id="fleet" className="py-10 sm:py-14 px-3.5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Our Own Fleet &amp; Tariff
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Choose Your Car &amp; Check Rent
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-2">
            Tap any car below to auto-select it. Toll tax &amp; parking charges extra as per actual
            receipt.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 sm:gap-8 max-w-4xl mx-auto">
          {FLEET_DATA.map((car) => {
            const isSelected = selectedCarValue === car.value;
            const CarIcon = car.id === 'ertiga' ? CarFront : Car;

            return (
              <div
                key={car.id}
                onClick={() => handleSelectCar(car.value)}
                className={`glass-card rounded-3xl p-5 sm:p-7 cursor-pointer transition hover:shadow-xl flex flex-col justify-between ${
                  isSelected ? 'border-2 border-blue-600 bg-blue-50/80' : ''
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className={`px-3 py-1 rounded-lg text-xs font-bold ${car.badgeClass}`}>
                      {car.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {car.seats}
                    </span>
                  </div>

                  <div className="h-24 sm:h-28 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                    <CarIcon className={`w-14 h-14 sm:w-16 sm:h-16 ${car.iconColor}`} />
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">{car.title}</h3>
                  <p className="text-xs text-slate-500 mt-1">{car.desc}</p>

                  <div className="mt-4 pt-4 border-t border-slate-200/80 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Outstation Tariff:</span>
                      <span className="font-extrabold text-sm text-blue-700">
                        {car.tariffLabel}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Base Charge:</span>
                      <span className="font-bold text-slate-900">
                        ₹{car.baseCharge.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Per KM Rate:</span>
                      <span className="font-bold text-slate-900">₹{car.perKmRate} / km</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500 shrink-0">Ideal For:</span>
                      <span className="font-semibold text-slate-700 text-right">{car.idealFor}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className={`mt-5 w-full py-3 rounded-xl text-white text-xs font-bold transition ${
                    isSelected ? 'bg-blue-600' : 'bg-slate-900 hover:bg-blue-600'
                  }`}
                >
                  {isSelected ? `✓ Selected (${car.title})` : `Select ${car.title}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. AUTO-FILLED BOOKING FORM (GOOGLE SHEETS & WHATSAPP READY) */}
      <section id="booking-box" className="py-10 sm:py-12 px-3.5 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-5 sm:p-10 border border-white shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
                Direct Cab Booking Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Book Your Cab Now
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Strictly for passenger travel bookings only.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={`tel:+91${COMPANY_INFO.callingRaw}`}
                className="bg-blue-50 border border-blue-200 rounded-xl px-3.5 py-2 text-xs font-extrabold text-blue-800 flex items-center gap-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5 text-blue-600" /> Call: {COMPANY_INFO.callingDisplay}
              </a>
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2 text-xs font-extrabold text-emerald-800 flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-600" /> WA: {COMPANY_INFO.whatsappDisplay}
              </a>
            </div>
          </div>

          <form onSubmit={handleFormSubmit} className="mt-5 space-y-4 sm:space-y-5">
            {/* Auto-Populated Summary Banner */}
            <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 p-4 rounded-2xl bg-slate-900 text-white">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  Selected Route
                </span>
                <p className="font-bold text-sm text-white mt-0.5">{routeSummary}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  Selected Car
                </span>
                <p className="font-bold text-sm text-blue-400 mt-0.5">{activeCar.value}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  Estimated Fare
                </span>
                <p className="font-bold text-sm text-emerald-400 mt-0.5">
                  {formattedFare} ({fareBreakdownText})
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Passenger Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={custName}
                  onChange={(e) => setCustName(e.target.value)}
                  placeholder="Enter your full name"
                  className="glass-input w-full px-4 py-3 rounded-xl text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mobile / WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={custPhone}
                  onChange={(e) => setCustPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="glass-input w-full px-4 py-3 rounded-xl text-sm font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Pickup Date *
                </label>
                <input
                  type="date"
                  required
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="glass-input w-full px-3 sm:px-4 py-3 rounded-xl text-xs sm:text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Pickup Time *
                </label>
                <input
                  type="time"
                  required
                  value={travelTime}
                  onChange={(e) => setTravelTime(e.target.value)}
                  className="glass-input w-full px-3 sm:px-4 py-3 rounded-xl text-xs sm:text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pickup Landmark / Location
              </label>
              <input
                type="text"
                value={pickupAddress}
                onChange={(e) => setPickupAddress(e.target.value)}
                placeholder="e.g. Tatanagar Station, Sakchi, Bistupur, Mango, Adityapur"
                className="glass-input w-full px-4 py-3 rounded-xl text-sm font-medium"
              />
            </div>

            <div className="flex items-start gap-2.5 pt-1">
              <input
                type="checkbox"
                id="agreeTerms"
                required
                defaultChecked
                className="mt-1 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="agreeTerms" className="text-xs text-slate-600 leading-relaxed">
                I am booking a cab for passenger travel and agree to {COMPANY_INFO.name}&apos;s{' '}
                <a href="#terms" className="text-blue-600 font-semibold underline">
                  Terms &amp; Conditions (including ₹500 post-dispatch cancellation policy)
                </a>
                .
              </label>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Instant Book on WhatsApp ({COMPANY_INFO.whatsappDisplay})</span>
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="sm:w-auto bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 transition flex items-center justify-center gap-2 text-sm"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>{isSubmitting ? 'Saving...' : 'Submit Booking Form'}</span>
              </button>
            </div>

            {statusMessage && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold">
                {statusMessage}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
