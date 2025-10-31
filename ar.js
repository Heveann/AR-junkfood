import React, { useState, useRef, useEffect } from 'react';
import { Camera, Info, X, Zap, AlertCircle } from 'lucide-react';

const JunkfoodARTracker = () => {
  const [isStreaming, setIsStreaming] = useState(false);
  const [detectedFood, setDetectedFood] = useState(null);
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  // Database makanan junkfood dengan informasi gizi
  const foodDatabase = {
    'burger': {
      name: 'Burger',
      calories: 540,
      protein: 25,
      carbs: 45,
      fat: 28,
      sugar: 8,
      sodium: 1050,
      warning: 'Tinggi kalori dan natrium',
      color: '#FF6B6B'
    },
    'pizza': {
      name: 'Pizza (1 slice)',
      calories: 285,
      protein: 12,
      carbs: 36,
      fat: 10,
      sugar: 4,
      sodium: 640,
      warning: 'Tinggi karbohidrat',
      color: '#FFA500'
    },
    'fries': {
      name: 'French Fries',
      calories: 365,
      protein: 4,
      carbs: 48,
      fat: 17,
      sugar: 0,
      sodium: 246,
      warning: 'Tinggi lemak jenuh',
      color: '#FFD93D'
    },
    'soda': {
      name: 'Soda (355ml)',
      calories: 140,
      protein: 0,
      carbs: 39,
      fat: 0,
      sugar: 39,
      sodium: 45,
      warning: 'Sangat tinggi gula',
      color: '#FF4757'
    },
    'donut': {
      name: 'Donut',
      calories: 290,
      protein: 5,
      carbs: 34,
      fat: 16,
      sugar: 10,
      sodium: 340,
      warning: 'Tinggi gula dan lemak',
      color: '#FF69B4'
    },
    'chips': {
      name: 'Chips (50g)',
      calories: 270,
      protein: 3,
      carbs: 27,
      fat: 17,
      sugar: 2,
      sodium: 180,
      warning: 'Tinggi lemak dan natrium',
      color: '#FDB44B'
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsStreaming(true);
      }
    } catch (err) {
      alert('Tidak dapat mengakses kamera. Pastikan Anda memberikan izin akses kamera.');
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
      setIsStreaming(false);
      setDetectedFood(null);
    }
  };

  const simulateDetection = () => {
    setScanning(true);
    setDetectedFood(null);
    
    // Simulasi scanning
    setTimeout(() => {
      const foods = Object.keys(foodDatabase);
      const randomFood = foods[Math.floor(Math.random() * foods.length)];
      setDetectedFood(foodDatabase[randomFood]);
      setScanning(false);
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-6 pt-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-8 h-8 text-yellow-400" />
            <h1 className="text-3xl font-bold">AR Junkfood Tracker</h1>
          </div>
          <p className="text-blue-200 text-sm">Scan makanan untuk info gizi instan</p>
        </div>

        {/* Camera View */}
        <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl mb-4">
          {!isStreaming ? (
            <div className="aspect-[3/4] flex flex-col items-center justify-center bg-gradient-to-b from-gray-800 to-gray-900">
              <Camera className="w-20 h-20 text-gray-600 mb-4" />
              <button
                onClick={startCamera}
                className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg"
              >
                Aktifkan Kamera
              </button>
              <p className="text-gray-400 text-sm mt-4">Izinkan akses kamera untuk mulai</p>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full aspect-[3/4] object-cover"
              />
              
              {/* Scanning Overlay */}
              {scanning && (
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                  <div className="text-center">
                    <div className="w-32 h-32 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-xl font-semibold">Scanning...</p>
                  </div>
                </div>
              )}

              {/* AR Overlay - Nutrition Info */}
              {detectedFood && !scanning && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/95 to-transparent p-6 animate-in slide-in-from-bottom duration-500">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full animate-pulse" 
                        style={{ backgroundColor: detectedFood.color }}
                      ></div>
                      <h3 className="text-2xl font-bold">{detectedFood.name}</h3>
                    </div>
                    <button 
                      onClick={() => setDetectedFood(null)}
                      className="text-gray-400 hover:text-white"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Warning Badge */}
                  <div className="flex items-center gap-2 bg-red-500/20 border border-red-500 rounded-lg px-3 py-2 mb-4">
                    <AlertCircle className="w-4 h-4 text-red-400" />
                    <span className="text-sm text-red-200">{detectedFood.warning}</span>
                  </div>

                  {/* Nutrition Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-white/10 backdrop-blur rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-yellow-400">{detectedFood.calories}</div>
                      <div className="text-xs text-gray-300">Kalori</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-green-400">{detectedFood.protein}g</div>
                      <div className="text-xs text-gray-300">Protein</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-blue-400">{detectedFood.carbs}g</div>
                      <div className="text-xs text-gray-300">Karbo</div>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center">
                      <div className="text-red-400 font-semibold">{detectedFood.fat}g</div>
                      <div className="text-gray-400 text-xs">Lemak</div>
                    </div>
                    <div className="text-center">
                      <div className="text-pink-400 font-semibold">{detectedFood.sugar}g</div>
                      <div className="text-gray-400 text-xs">Gula</div>
                    </div>
                    <div className="text-center">
                      <div className="text-orange-400 font-semibold">{detectedFood.sodium}mg</div>
                      <div className="text-gray-400 text-xs">Natrium</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Scan Button */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                {!detectedFood && !scanning && (
                  <button
                    onClick={simulateDetection}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-4 rounded-full font-bold text-lg shadow-2xl transition-all transform hover:scale-110 flex items-center gap-2"
                  >
                    <Camera className="w-5 h-5" />
                    Scan Makanan
                  </button>
                )}
              </div>

              {/* Close Camera Button */}
              <button
                onClick={stopCamera}
                className="absolute top-4 right-4 bg-red-500/80 hover:bg-red-600 p-3 rounded-full backdrop-blur transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Info Card */}
        <div className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-blue-100">
              <p className="font-semibold mb-1">Cara Penggunaan:</p>
              <ol className="list-decimal list-inside space-y-1 text-xs text-blue-200">
                <li>Aktifkan kamera dan izinkan akses</li>
                <li>Arahkan ke makanan/minuman junkfood</li>
                <li>Tekan tombol "Scan Makanan"</li>
                <li>Lihat informasi gizi secara real-time</li>
              </ol>
              <p className="mt-2 text-xs text-yellow-300">
                *Prototype ini menggunakan simulasi deteksi. Versi lengkap memerlukan AI model untuk deteksi akurat.
              </p>
            </div>
          </div>
        </div>

        {/* Food Database Preview */}
        <div className="mt-4 bg-white/5 backdrop-blur rounded-xl p-4 border border-white/10">
          <h3 className="text-sm font-semibold mb-3 text-blue-200">Database Makanan:</h3>
          <div className="grid grid-cols-3 gap-2">
            {Object.values(foodDatabase).map((food, idx) => (
              <div 
                key={idx}
                className="bg-white/10 rounded-lg p-2 text-center text-xs"
              >
                <div 
                  className="w-2 h-2 rounded-full mx-auto mb-1" 
                  style={{ backgroundColor: food.color }}
                ></div>
                <div className="font-medium">{food.name.split('(')[0]}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JunkfoodARTracker;