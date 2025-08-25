// import React, { useState, useEffect } from 'react';

// const PriceRangeInput = () => {
//   const [isRTL, setIsRTL] = useState(false);
//   const [searchState, setSearchState] = useState({
//     filters: {
//       minPrice: '',
//       maxPrice: ''
//     }
//   });
//   const [activeInput, setActiveInput] = useState(null);
//   const [rangeValues, setRangeValues] = useState([0, 10000]);
//   const [inputMode, setInputMode] = useState('slider'); // 'slider' or 'input'

//   // Predefined price ranges for quick selection
//   const priceRanges = [
//     { min: 0, max: 100, label: isRTL ? '٠ - ١٠٠' : '$0 - $100' },
//     { min: 100, max: 500, label: isRTL ? '١٠٠ - ٥٠٠' : '$100 - $500' },
//     { min: 500, max: 1000, label: isRTL ? '٥٠٠ - ١٠٠٠' : '$500 - $1K' },
//     { min: 1000, max: 5000, label: isRTL ? '١٠٠٠ - ٥٠٠٠' : '$1K - $5K' },
//     { min: 5000, max: 10000, label: isRTL ? '٥٠٠٠ - ١٠٠٠٠' : '$5K - $10K' },
//     { min: 10000, max: null, label: isRTL ? '١٠٠٠٠+' : '$10K+' }
//   ];

//   const updateFilter = (field, value) => {
//     setSearchState(prev => ({
//       ...prev,
//       filters: {
//         ...prev.filters,
//         [field]: value
//       }
//     }));
//   };

//   const formatPrice = (price) => {
//     if (!price && price !== 0) return '';
//     return new Intl.NumberFormat('en-US', {
//       style: 'currency',
//       currency: 'USD',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0
//     }).format(price);
//   };

//   const handleRangeChange = (index, value) => {
//     const newRangeValues = [...rangeValues];
//     newRangeValues[index] = parseInt(value);
    
//     // Ensure min doesn't exceed max and vice versa
//     if (index === 0 && newRangeValues[0] > newRangeValues[1]) {
//       newRangeValues[1] = newRangeValues[0];
//     } else if (index === 1 && newRangeValues[1] < newRangeValues[0]) {
//       newRangeValues[0] = newRangeValues[1];
//     }
    
//     setRangeValues(newRangeValues);
//     updateFilter('minPrice', newRangeValues[0] || '');
//     updateFilter('maxPrice', newRangeValues[1] || '');
//   };

//   const handleQuickSelect = (min, max) => {
//     updateFilter('minPrice', min || '');
//     updateFilter('maxPrice', max || '');
//     setRangeValues([min || 0, max || 10000]);
//   };

//   const clearPriceRange = () => {
//     updateFilter('minPrice', '');
//     updateFilter('maxPrice', '');
//     setRangeValues([0, 10000]);
//   };

//   return (
//     <div className="w-full max-w-2xl mx-auto p-6 bg-white">
//       {/* Header with mode toggle */}
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-lg font-semibold text-gray-900">
//           {isRTL ? 'نطاق السعر' : 'Price Range'}
//         </h3>
//         <div className="flex items-center gap-4">
//           <button
//             onClick={() => setIsRTL(!isRTL)}
//             className="px-3 py-1 text-sm bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
//           >
//             {isRTL ? 'English' : 'العربية'}
//           </button>
//           <div className="flex bg-gray-100 rounded-lg p-1">
//             <button
//               onClick={() => setInputMode('slider')}
//               className={`px-3 py-1 text-sm rounded-md transition-all ${
//                 inputMode === 'slider' 
//                   ? 'bg-white shadow-sm text-green-600 font-medium' 
//                   : 'text-gray-600 hover:text-gray-800'
//               }`}
//             >
//               {isRTL ? 'منزلق' : 'Slider'}
//             </button>
//             <button
//               onClick={() => setInputMode('input')}
//               className={`px-3 py-1 text-sm rounded-md transition-all ${
//                 inputMode === 'input' 
//                   ? 'bg-white shadow-sm text-green-600 font-medium' 
//                   : 'text-gray-600 hover:text-gray-800'
//               }`}
//             >
//               {isRTL ? 'إدخال' : 'Input'}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Quick Select Price Ranges */}
//       <div className="mb-6">
//         <label className="block text-sm font-medium text-gray-700 mb-3">
//           {isRTL ? 'اختيار سريع' : 'Quick Select'}
//         </label>
//         <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//           {priceRanges.map((range, index) => (
//             <button
//               key={index}
//               onClick={() => handleQuickSelect(range.min, range.max)}
//               className="px-3 py-2 text-sm border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-200"
//             >
//               {range.label}
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Current Selection Display */}
//       <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-green-100">
//         <div className="flex items-center justify-between">
//           <div className="text-lg font-semibold text-gray-800">
//             {searchState.filters.minPrice || searchState.filters.maxPrice ? (
//               <>
//                 {formatPrice(searchState.filters.minPrice || 0)} - {formatPrice(searchState.filters.maxPrice || '∞')}
//               </>
//             ) : (
//               <span className="text-gray-500">{isRTL ? 'لم يتم تحديد نطاق' : 'No range selected'}</span>
//             )}
//           </div>
//           {(searchState.filters.minPrice || searchState.filters.maxPrice) && (
//             <button
//               onClick={clearPriceRange}
//               className="px-3 py-1 text-sm text-gray-500 hover:text-red-500 transition-colors"
//             >
//               {isRTL ? 'مسح' : 'Clear'}
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Input Mode Toggle */}
//       {inputMode === 'slider' ? (
//         /* Dual Range Slider */
//         <div className="mb-6">
//           <label className="block text-sm font-medium text-gray-700 mb-4">
//             {isRTL ? 'استخدم المنزلق لتحديد النطاق' : 'Use slider to set range'}
//           </label>
//           <div className="relative px-2">
//             <div className="flex justify-between text-sm text-gray-500 mb-2">
//               <span>$0</span>
//               <span>$50K+</span>
//             </div>
//             <div className="relative">
//               <input
//                 type="range"
//                 min="0"
//                 max="50000"
//                 step="100"
//                 value={rangeValues[0]}
//                 onChange={(e) => handleRangeChange(0, e.target.value)}
//                 className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer range-slider z-10"
//                 style={{
//                   background: `linear-gradient(to right, #e5e7eb 0%, #10b981 ${(rangeValues[0] / 50000) * 100}%, #10b981 ${(rangeValues[1] / 50000) * 100}%, #e5e7eb 100%)`
//                 }}
//               />
//               <input
//                 type="range"
//                 min="0"
//                 max="50000"
//                 step="100"
//                 value={rangeValues[1]}
//                 onChange={(e) => handleRangeChange(1, e.target.value)}
//                 className="absolute w-full h-2 bg-transparent rounded-lg appearance-none cursor-pointer range-slider z-20"
//               />
//             </div>
//             <div className="flex justify-between mt-3">
//               <div className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-lg font-medium">
//                 {formatPrice(rangeValues[0])}
//               </div>
//               <div className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-lg font-medium">
//                 {formatPrice(rangeValues[1])}
//               </div>
//             </div>
//           </div>
//         </div>
//       ) : (
//         /* Traditional Input Fields with Enhanced Design */
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               {isRTL ? 'أقل سعر' : 'Min Price'}
//             </label>
//             <div className="relative">
//               <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
//                 $
//               </span>
//               <input
//                 type="number"
//                 placeholder={isRTL ? 'أقل سعر' : 'Minimum price'}
//                 value={searchState.filters.minPrice || ''}
//                 onChange={(e) => updateFilter('minPrice', e.target.value)}
//                 onFocus={() => setActiveInput('min')}
//                 onBlur={() => setActiveInput(null)}
//                 className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
//                   activeInput === 'min'
//                     ? 'border-green-500 ring-4 ring-green-100 shadow-lg'
//                     : 'border-gray-200 hover:border-gray-300'
//                 } focus:outline-none`}
//               />
//               {searchState.filters.minPrice && (
//                 <button
//                   onClick={() => updateFilter('minPrice', '')}
//                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors"
//                 >
//                   ×
//                 </button>
//               )}
//             </div>
//           </div>

//           <div className="relative">
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               {isRTL ? 'أعلى سعر' : 'Max Price'}
//             </label>
//             <div className="relative">
//               <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">
//                 $
//               </span>
//               <input
//                 type="number"
//                 placeholder={isRTL ? 'أعلى سعر' : 'Maximum price'}
//                 value={searchState.filters.maxPrice || ''}
//                 onChange={(e) => updateFilter('maxPrice', e.target.value)}
//                 onFocus={() => setActiveInput('max')}
//                 onBlur={() => setActiveInput(null)}
//                 className={`w-full pl-8 pr-4 py-3 border-2 rounded-xl transition-all duration-200 ${
//                   activeInput === 'max'
//                     ? 'border-green-500 ring-4 ring-green-100 shadow-lg'
//                     : 'border-gray-200 hover:border-gray-300'
//                 } focus:outline-none`}
//               />
//               {searchState.filters.maxPrice && (
//                 <button
//                   onClick={() => updateFilter('maxPrice', '')}
//                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-red-500 transition-colors"
//                 >
//                   ×
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       <style jsx>{`
//         .range-slider::-webkit-slider-thumb {
//           appearance: none;
//           height: 20px;
//           width: 20px;
//           border-radius: 50%;
//           background: #10b981;
//           border: 2px solid white;
//           box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
//           cursor: pointer;
//         }
        
//         .range-slider::-moz-range-thumb {
//           height: 20px;
//           width: 20px;
//           border-radius: 50%;
//           background: #10b981;
//           border: 2px solid white;
//           box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
//           cursor: pointer;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default PriceRangeInput;