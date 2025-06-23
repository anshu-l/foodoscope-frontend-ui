import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCode, 
  faLock, 
  faChevronDown, 
  faChevronUp, 
  faInfoCircle,
  faCheckCircle,
  faExclamationTriangle,
  faLightbulb,
  faServer,
  faPlay,
  faKey,
  faExclamationCircle,
  faLink,
  faAngleDown,
  faTimes,
  faSearch
} from '@fortawesome/free-solid-svg-icons';
import { formatParameterType, getMethodColor } from '../../utils/apiUtils';
import { motion, AnimatePresence } from 'framer-motion';

const PARAM_SUGGESTIONS = {
  region: ['Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'],
  recipe_id: ['1234', '5678', '91011'],
  method: ['baking', 'frying', 'boiling', 'steaming', 'grilling'],
  id: ['recipe_12345', 'recipe_67890', 'recipe_24680'],
  flavor: ['sweet', 'sour', 'bitter', 'salty', 'umami'],
  
  limit: ['10', '20', '50', '100'],
  page: ['1', '2', '3'],
  diet: ['vegetarian', 'vegan', 'pescatarian', 'paleo', 'keto'],
  minCalories: ['100', '200', '500'],
  maxCalories: ['500', '800', '1000'],
  minCarbs: ['10', '20', '50'],
  maxCarbs: ['50', '100', '200'],
  minEnergy: ['100', '200', '500'],
  maxEnergy: ['500', '1000', '2000'],
  min: ['0', '10', '100'],
  max: ['100', '500', '1000'],
  title: ['pasta', 'curry', 'salad', 'soup', 'cake'],
  utensils: ['pan', 'pot', 'oven', 'knife', 'blender'],
  includeIngredients: ['tomato', 'onion', 'garlic', 'chicken', 'beef', 'rice', 'potato', 'carrot', 'spinach', 'bell pepper', 'mushroom', 'pasta', 'lemon', 'ginger', 'cucumber', 'avocado', 'olive oil', 'butter', 'cheese', 'yogurt'],
  excludeIngredients: ['peanuts', 'milk', 'gluten', 'shellfish', 'eggs', 'soy', 'fish', 'tree nuts', 'wheat', 'sesame', 'mustard'],
  includeCategories: ['breakfast', 'lunch', 'dinner', 'dessert', 'snack'],
  excludeCategories: ['spicy', 'fried', 'raw'],
  continent: ['Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'],
  subRegion: ['Eastern', 'Western', 'Northern', 'Southern', 'Central'],
  field: ['calories', 'protein', 'fat', 'carbs']
};

// Default min-max values for sliders
const SLIDER_DEFAULTS = {
  min: { min: 0, max: 200, default: 0 },
  max: { min: 0, max: 1000, default: 100 },
  limit: { min: 1, max: 100, default: 10 },
  page: { min: 1, max: 10, default: 1 },
  minCalories: { min: 0, max: 1000, default: 100 },
  maxCalories: { min: 0, max: 2000, default: 500 },
  minCarbs: { min: 0, max: 200, default: 10 },
  maxCarbs: { min: 0, max: 300, default: 50 },
  minEnergy: { min: 0, max: 1000, default: 100 },
  maxEnergy: { min: 0, max: 3000, default: 500 },
};

const ApiEndpointEnhanced = ({ path, method, spec, apiKey, onApiKeyChange, onTryItOut }) => {
  const [expandedSection, setExpandedSection] = useState({
    description: true,
    parameters: true,
    responses: true,
    schema: false,
    auth: true
  });
  const [paramValues, setParamValues] = useState({});
  const [paramErrors, setParamErrors] = useState({});
  const [activeSuggestionField, setActiveSuggestionField] = useState(null);
  const [selectedIngredients, setSelectedIngredients] = useState({});
  const [searchQueries, setSearchQueries] = useState({});
  const suggestionRef = useRef(null);
  
  const endpointSpec = spec.paths[path][method];
  const parameters = endpointSpec.parameters || [];
  const responses = endpointSpec.responses || {};
  const security = endpointSpec.security || spec.security || [];
  const alias = endpointSpec.alias || '';
  
  const hasBodyParam = parameters.some(p => p.in === 'body');
  const hasPathParams = parameters.some(p => p.in === 'path');
  const requiresAuth = security.length > 0;
  
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (activeSuggestionField && 
          suggestionRef.current && 
          !suggestionRef.current.contains(event.target) && 
          !event.target.id.includes(`param-${activeSuggestionField}`)) {
        setActiveSuggestionField(null);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [activeSuggestionField]);
  
  useEffect(() => {
    setParamValues({});
    setParamErrors({});
  }, [path, method]);
  
  const toggleSection = (section) => {
    setExpandedSection(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  
  const validateParams = () => {
    const errors = {};
    let isValid = true;
    
    parameters.forEach(param => {
      if (param.required && (!paramValues[param.name] || paramValues[param.name].trim() === '')) {
        errors[param.name] = `${param.name} is required`;
        isValid = false;
      }
    });
    
    setParamErrors(errors);
    return isValid;
  };
  
  const handleParamChange = (paramName, value) => {
    setParamValues(prev => ({
      ...prev,
      [paramName]: value
    }));
    
    if (value && paramErrors[paramName]) {
      setParamErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[paramName];
        return newErrors;
      });
    }
    
    // If this is a min/max parameter, we need to make sure that if CodeExamples is rendered,
    // it has the latest values as well
    if (onTryItOut && (paramName.toLowerCase().includes('min') || paramName.toLowerCase().includes('max'))) {
      // Find the current parameter in the parameters array
      const param = parameters.find(p => p.name === paramName);
      if (param && param['x-statistics']) {
        // Dynamically update if there's a change to min/max values
        onTryItOut({...paramValues, [paramName]: value});
      }
    }
  };

  const handleMultiSelectChange = (paramName, ingredient, isSelected) => {
    setSelectedIngredients(prev => {
      const currentItems = prev[paramName] || [];
      let newItems;
      
      if (isSelected) {
        newItems = [...currentItems, ingredient];
      } else {
        newItems = currentItems.filter(item => item !== ingredient);
      }
      
      // Update the param value with comma-separated string
      const valueString = newItems.join(',');
      handleParamChange(paramName, valueString);
      
      return {
        ...prev,
        [paramName]: newItems
      };
    });
  };

  const removeIngredient = (paramName, ingredient) => {
    handleMultiSelectChange(paramName, ingredient, false);
  };
  
  const handleApiKeyChange = (e) => {
    if (onApiKeyChange) {
      onApiKeyChange(e.target.value);
    }
  };
  
  const handleSuggestionClick = (paramName, value) => {
    handleParamChange(paramName, value);
    setActiveSuggestionField(null);
  };
  
  const handleTryItOut = () => {
    if (!validateParams()) {
      const firstErrorEl = document.querySelector('.text-red-600');
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    
    if (onTryItOut) {
      // Make sure all min/max values use their statistical data if available
      const enhancedParamValues = {...paramValues};
      
      parameters.forEach(param => {
        const paramName = param.name;
        if ((paramName.toLowerCase().includes('min') || paramName.toLowerCase().includes('max')) && 
            param['x-statistics'] && !enhancedParamValues[paramName]) {
          // Set default values from statistics if not already set
          const stats = param['x-statistics'];
          if (paramName.toLowerCase().includes('min')) {
            enhancedParamValues[paramName] = String(stats.min || 0);
          } else if (paramName.toLowerCase().includes('max')) {
            enhancedParamValues[paramName] = String(stats.max || 100);
          }
        }
      });
      
      onTryItOut(enhancedParamValues);
    }
  };
  
  const getParamSuggestions = (paramName) => {
    if (PARAM_SUGGESTIONS[paramName]) {
      return PARAM_SUGGESTIONS[paramName];
    }
    
    const param = parameters.find(p => p.name === paramName);
    if (!param) return [];
    
    if (param.enum) {
      return param.enum;
    }
    
    if (param.type === 'boolean') {
      return ['true', 'false'];
    }
    
    return [];
  };
  
  const isIntegerParam = (paramName) => {
    return ['min', 'max', 'limit', 'page', 'minCalories', 'maxCalories', 
            'minCarbs', 'maxCarbs', 'minEnergy', 'maxEnergy'].includes(paramName) ||
           paramName.toLowerCase().includes('min') || 
           paramName.toLowerCase().includes('max') ||
           paramName.toLowerCase().includes('limit') ||
           paramName.toLowerCase().includes('page');
  };
  
  const isIngredientsParam = (paramName) => {
    return paramName.toLowerCase().includes('ingredients');
  };
  
  const isMultiSelectParam = (param) => {
    return param.collectionFormat === 'multi';
  };

  const isSingleSelectParam = (param) => {
    return param.collectionFormat === 'single';
  };

  const handleSearchInputChange = (paramName, value) => {
    setSearchQueries(prev => ({
      ...prev,
      [paramName]: value
    }));
  };
  
  const fuzzySearch = (searchTerm, items) => {
    if (!searchTerm || searchTerm.trim() === '') return items;
    
    searchTerm = searchTerm.toLowerCase();
    
    return items.filter(item => 
      item.toLowerCase().includes(searchTerm)
    );
  };

  const renderParameterInput = (param) => {
    const paramName = param.name;
    const suggestions = param['x-enum-values'] || getParamSuggestions(paramName);
    const hasError = !!paramErrors[paramName];
    const hasSuggestions = suggestions && suggestions.length > 0;
    
    // Special case for body parameters
    if (param.in === 'body') {
      return (
        <div className="relative">
          <textarea
            id={`param-${paramName}`}
            rows={5}
            className={`block w-full rounded-md shadow-sm sm:text-sm font-mono 
              ${hasError 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200'}`}
            placeholder={`{"example": "value"}`}
            value={paramValues[paramName] || ''}
            onChange={(e) => handleParamChange(paramName, e.target.value)}
          />
          {hasError && (
            <div className="mt-1 text-sm text-red-600 dark:text-red-400">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
          <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 flex items-start">
            <FontAwesomeIcon icon={faLightbulb} className="mr-1 mt-0.5 text-amber-500" />
            <span>Enter a valid JSON object for the request body</span>
          </div>
        </div>
      );
    }
    
    // Special case for enum parameters
    if (param.enum) {
      return (
        <div>
          <div className="relative">
            <select
              id={`param-${paramName}`}
              className={`block w-full rounded-md shadow-sm sm:text-sm appearance-none
                ${hasError 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200'}`}
              value={paramValues[paramName] || ''}
              onChange={(e) => handleParamChange(paramName, e.target.value)}
            >
              <option value="">Select a value</option>
              {param.enum.map(value => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <FontAwesomeIcon icon={faAngleDown} className="text-gray-400 dark:text-gray-500" />
            </div>
          </div>
          {hasError && (
            <div className="mt-1 text-sm text-red-600 dark:text-red-400">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
        </div>
      );
    }

    // Handle page parameter (always use input field, not slider)
    if (paramName === 'page') {
      return (
        <div className="relative space-y-2">
          <div className="flex items-center">
            <input
              type="text"
              id={`param-${paramName}`}
              className={`w-24 rounded-md shadow-sm text-sm
                ${hasError 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
              value={paramValues[paramName] || ''}
              onChange={(e) => handleParamChange(paramName, e.target.value)}
              placeholder="Enter page number"
            />
          </div>
          
          {hasError && (
            <div className="mt-1 text-sm text-red-600">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
          
          <div className="mt-1 text-xs text-gray-500 flex items-start">
            <FontAwesomeIcon icon={faLightbulb} className="mr-1 mt-0.5 text-amber-500" />
            <span>Please enter an integer value</span>
          </div>
        </div>
      );
    }
    
    // Handle limit parameter (slider with range 1-10)
    if (paramName === 'limit') {
      const minLimit = 1;
      const maxLimit = 10;
      const defaultLimit = 10;
      
      const currentValue = paramValues[paramName] ? parseInt(paramValues[paramName], 10) : defaultLimit;
      const fillPercentage = ((currentValue - minLimit) / (maxLimit - minLimit)) * 100;
      
      return (
        <div className="relative space-y-2">
          <div className="flex items-center justify-between">
            <input
              type="text"
              id={`param-${paramName}`}
              className={`w-24 rounded-md shadow-sm text-sm
                ${hasError 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
              value={paramValues[paramName] || ''}
              onChange={(e) => {
                const value = e.target.value;
                const numValue = parseInt(value, 10);
                if (value === '' || (numValue >= minLimit && numValue <= maxLimit)) {
                  handleParamChange(paramName, value);
                }
              }}
              placeholder="Enter limit"
            />
            <span className="text-xs text-gray-500 ml-2">
              {minLimit} - {maxLimit}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-600">{minLimit}</span>
            <div className="relative w-full">
              <div className="absolute top-1/2 left-0 right-0 -mt-1 h-2 bg-gray-200 rounded-lg"></div>
              <div 
                className="absolute top-1/2 left-0 -mt-1 h-2 bg-indigo-500 rounded-lg" 
                style={{ width: `${fillPercentage}%` }}
              ></div>
              <input
                type="range"
                min={minLimit}
                max={maxLimit}
                value={currentValue}
                onChange={(e) => handleParamChange(paramName, e.target.value)}
                className="relative w-full h-2 bg-transparent appearance-none cursor-pointer z-10"
                style={{ 
                  WebkitAppearance: 'none',
                  appearance: 'none'
                }}
              />
            </div>
            <span className="text-xs text-gray-600">{maxLimit}</span>
          </div>
          
          {hasError && (
            <div className="mt-1 text-sm text-red-600">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
          
          <div className="mt-1 text-xs text-gray-500 flex items-start">
            <FontAwesomeIcon icon={faLightbulb} className="mr-1 mt-0.5 text-amber-500" />
            <span>Please enter a value between {minLimit} and {maxLimit}</span>
          </div>
        </div>
      );
    }

    // Handle min/max parameters with two-way slider
    if ((paramName.toLowerCase().includes('min') || paramName.toLowerCase().includes('max')) && 
        param['x-statistics']) {
      
      const stats = param['x-statistics'];
      const isMinParam = paramName.toLowerCase().includes('min');
      const isMaxParam = paramName.toLowerCase().includes('max');
      
      // Get the complementary parameter name (if this is min, find max and vice versa)
      const baseParamName = paramName.replace(/min|max/i, '').toLowerCase();
      const complementaryParamName = isMinParam 
        ? Object.keys(paramValues).find(p => p.toLowerCase().includes('max') && p.toLowerCase().includes(baseParamName))
        : Object.keys(paramValues).find(p => p.toLowerCase().includes('min') && p.toLowerCase().includes(baseParamName));
      
      if ((isMinParam || isMaxParam) && stats) {
        const minPossible = stats.min || 0;
        const maxPossible = stats.max || 100;
        
        // Get current values
        const currentMinValue = isMinParam 
          ? (paramValues[paramName] ? parseFloat(paramValues[paramName]) : minPossible)
          : (complementaryParamName && paramValues[complementaryParamName] 
              ? parseFloat(paramValues[complementaryParamName]) 
              : minPossible);
        
        const currentMaxValue = isMaxParam 
          ? (paramValues[paramName] ? parseFloat(paramValues[paramName]) : maxPossible)
          : (complementaryParamName && paramValues[complementaryParamName] 
              ? parseFloat(paramValues[complementaryParamName]) 
              : maxPossible);

        // Calculate percentages for positioning
        const minPercent = ((currentMinValue - minPossible) / (maxPossible - minPossible)) * 100;
        const maxPercent = ((currentMaxValue - minPossible) / (maxPossible - minPossible)) * 100;
        
        return (
          <div className="relative space-y-4">
            <div className="flex justify-between items-center mb-1">
              <div className="w-20">
                <input
                  type="text"
                  id={isMinParam ? `param-${paramName}` : `param-${complementaryParamName}`}
                  className={`w-full rounded-md shadow-sm text-sm
                    ${isMinParam && hasError 
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                      : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
                  value={isMinParam ? paramValues[paramName] || '' : (complementaryParamName ? paramValues[complementaryParamName] || '' : '')}
                  onChange={(e) => {
                    const newMin = parseFloat(e.target.value);
                    if (!isNaN(newMin) && (isNaN(currentMaxValue) || newMin <= currentMaxValue - 1)) {
                      if (isMinParam) {
                        handleParamChange(paramName, e.target.value);
                      } else if (complementaryParamName) {
                        handleParamChange(complementaryParamName, e.target.value);
                      }
                    }
                  }}
                  placeholder="Min"
                />
              </div>
              
              <div className="flex-1 px-4 text-xs text-gray-500 text-center">
                {stats.field || 'Value Range'}
              </div>
              
              <div className="w-20">
                <input
                  type="text"
                  id={isMaxParam ? `param-${paramName}` : `param-${complementaryParamName}`}
                  className={`w-full rounded-md shadow-sm text-sm
                    ${isMaxParam && hasError 
                      ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                      : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
                  value={isMaxParam ? paramValues[paramName] || '' : (complementaryParamName ? paramValues[complementaryParamName] || '' : '')}
                  onChange={(e) => {
                    const newMax = parseFloat(e.target.value);
                    if (!isNaN(newMax) && (isNaN(currentMinValue) || newMax >= currentMinValue + 1)) {
                      if (isMaxParam) {
                        handleParamChange(paramName, e.target.value);
                      } else if (complementaryParamName) {
                        handleParamChange(complementaryParamName, e.target.value);
                      }
                    }
                  }}
                  placeholder="Max"
                />
              </div>
            </div>
            
            {/* Two-way slider implementation */}
            <div className="px-1 py-4 relative">
              {/* Slider track background */}
              <div className="absolute w-full h-2 bg-gray-200 rounded top-1/2 -mt-1"></div>
              
              {/* Active range */}
              <div 
                className="absolute h-2 bg-indigo-500 rounded top-1/2 -mt-1" 
                style={{
                  left: `${minPercent}%`,
                  width: `${maxPercent - minPercent}%`
                }}
              ></div>
              
              {/* Min thumb */}
              <div className="absolute top-0 left-0 w-full">
                <input
                  type="range"
                  min={minPossible}
                  max={maxPossible}
                  step="1"
                  value={currentMinValue}
                  onChange={(e) => {
                    const newMin = parseFloat(e.target.value);
                    if (newMin <= currentMaxValue - 1) {
                      if (isMinParam) {
                        handleParamChange(paramName, newMin.toString());
                      } else if (complementaryParamName) {
                        handleParamChange(complementaryParamName, newMin.toString());
                      }
                    }
                  }}
                  className="absolute w-full h-10 appearance-none bg-transparent cursor-pointer"
                  style={{ 
                    WebkitAppearance: 'none',
                    appearance: 'none',
                    pointerEvents: isMinParam || complementaryParamName ? 'auto' : 'none',
                    zIndex: 20
                  }}
                />
                <div 
                  className="absolute w-5 h-5 bg-white border-2 border-indigo-500 rounded-full -ml-2.5 top-1/2 -mt-2.5 pointer-events-none"
                  style={{ left: `${minPercent}%` }}
                ></div>
              </div>
              
              {/* Max thumb */}
              <div className="absolute top-0 left-0 w-full">
                <input
                  type="range"
                  min={minPossible}
                  max={maxPossible}
                  step="1"
                  value={currentMaxValue}
                  onChange={(e) => {
                    const newMax = parseFloat(e.target.value);
                    if (newMax >= currentMinValue + 1) {
                      if (isMaxParam) {
                        handleParamChange(paramName, newMax.toString());
                      } else if (complementaryParamName) {
                        handleParamChange(complementaryParamName, newMax.toString());
                      }
                    }
                  }}
                  className="absolute w-full h-10 appearance-none bg-transparent cursor-pointer"
                  style={{ 
                    WebkitAppearance: 'none',
                    appearance: 'none',
                    pointerEvents: isMaxParam || complementaryParamName ? 'auto' : 'none',
                    zIndex: 30
                  }}
                />
                <div 
                  className="absolute w-5 h-5 bg-white border-2 border-indigo-500 rounded-full -ml-2.5 top-1/2 -mt-2.5 pointer-events-none"
                  style={{ left: `${maxPercent}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between text-xs text-gray-500 px-1">
              <span>{minPossible}</span>
              <span>{maxPossible}</span>
            </div>
            
            {hasError && (
              <div className="mt-1 text-sm text-red-600">
                <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
                {paramErrors[paramName]}
              </div>
            )}
          </div>
        );
      }
    }

    // Handle integer parameters with sliders (other than page and min/max)
    if (isIntegerParam(paramName) && paramName !== 'page' && 
        !paramName.toLowerCase().includes('min') && !paramName.toLowerCase().includes('max')) {
      // Use x-statistics if available, otherwise use defaults
      let sliderDefaults = SLIDER_DEFAULTS[paramName] || SLIDER_DEFAULTS.limit;
      
      if (param['x-statistics']) {
        sliderDefaults = {
          min: param['x-statistics'].min || 0,
          max: param['x-statistics'].max || 100,
          default: param['x-statistics'].mean || 0
        };
      }
      
      const currentValue = paramValues[paramName] ? parseFloat(paramValues[paramName]) : sliderDefaults.default;
      
      // Calculate the percentage for the slider fill
      const fillPercentage = ((currentValue - sliderDefaults.min) / (sliderDefaults.max - sliderDefaults.min)) * 100;
      
      return (
        <div className="relative space-y-2">
          <div className="flex items-center justify-between">
            <input
              type="text"
              id={`param-${paramName}`}
              className={`w-24 rounded-md shadow-sm text-sm
                ${hasError 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
              value={paramValues[paramName] || ''}
              onChange={(e) => handleParamChange(paramName, e.target.value)}
              placeholder={param.example || `Enter ${paramName}`}
            />
            <span className="text-xs text-gray-500 ml-2">
              {sliderDefaults.min} - {sliderDefaults.max}
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-xs text-gray-600">{sliderDefaults.min}</span>
            <div className="relative w-full">
              <div className="absolute top-1/2 left-0 right-0 -mt-1 h-2 bg-gray-200 rounded-lg"></div>
              <div 
                className="absolute top-1/2 left-0 -mt-1 h-2 bg-indigo-500 rounded-lg" 
                style={{ width: `${fillPercentage}%` }}
              ></div>
              <input
                type="range"
                min={sliderDefaults.min}
                max={sliderDefaults.max}
                value={currentValue}
                onChange={(e) => handleParamChange(paramName, e.target.value)}
                className="relative w-full h-2 bg-transparent appearance-none cursor-pointer z-10"
                style={{ 
                  WebkitAppearance: 'none',
                  appearance: 'none'
                }}
              />
            </div>
            <span className="text-xs text-gray-600">{sliderDefaults.max}</span>
          </div>
          
          {hasError && (
            <div className="mt-1 text-sm text-red-600">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
        </div>
      );
    }
    
    // Handle parameters with collectionFormat: "single" (fuzzy search with single selection)
    if (isSingleSelectParam(param) && param['x-enum-values']) {
      const suggestions = param['x-enum-values'];
      const searchTerm = searchQueries[paramName] || '';
      const filteredSuggestions = fuzzySearch(searchTerm, suggestions);
      
      return (
        <div className="relative">
          <div className="flex">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
              </div>
              <input
                type="text" 
                id={`param-${paramName}`}
                className={`block w-full pl-10 pr-3 rounded-md shadow-sm sm:text-sm
                  ${hasError 
                    ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                    : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}
                  rounded-r-none`}
                placeholder={`Search for ${paramName}`}
                onFocus={() => setActiveSuggestionField(paramName)}
                value={paramValues[paramName] || searchTerm}
                onChange={(e) => {
                  handleSearchInputChange(paramName, e.target.value);
                  handleParamChange(paramName, e.target.value);
                }}
              />
            </div>
            
            <button
              id={`param-btn-${paramName}`}
              type="button"
              className="inline-flex items-center px-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100"
              onClick={() => setActiveSuggestionField(activeSuggestionField === paramName ? null : paramName)}
            >
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
          </div>
          
          {hasError && (
            <div className="mt-1 text-sm text-red-600">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
          
          <AnimatePresence>
            {activeSuggestionField === paramName && filteredSuggestions && filteredSuggestions.length > 0 && (
              <motion.div
                ref={suggestionRef}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.1 }}
                className="absolute z-[9999] mt-1 w-full bg-white shadow-lg rounded-md border border-gray-200 max-h-60 overflow-y-auto"
                style={{ backgroundColor: 'white' }}
              >
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((suggestion, idx) => (
                      <div
                        key={idx}
                      className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-sm border-b border-gray-100 last:border-0 cursor-pointer"
                      onClick={() => handleSuggestionClick(paramName, suggestion)}
                      >
                        {suggestion}
                      </div>
                  ))
                ) : (
                  <div className="p-3 text-sm text-gray-500">No matching options found</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }
    
    // Handle multi-select parameters with collectionFormat: "multi"
    if (isMultiSelectParam(param) && param['x-enum-values']) {
      const selectedItems = selectedIngredients[paramName] || [];
      const searchTerm = searchQueries[paramName] || '';
      const filteredSuggestions = fuzzySearch(searchTerm, param['x-enum-values']);
      
      return (
        <div className="relative">
          {selectedItems.length > 0 && (
          <div className="flex flex-wrap border rounded-md p-2 bg-white mb-2 min-h-[38px]">
            {selectedItems.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-indigo-100 text-indigo-800 rounded-full px-2 py-1 text-xs m-1 flex items-center"
              >
                <span>{item}</span>
                <button 
                  onClick={() => removeIngredient(paramName, item)}
                  className="ml-1 text-indigo-500 hover:text-indigo-700"
                >
                  <FontAwesomeIcon icon={faTimes} size="xs" />
                </button>
              </div>
            ))}
          </div>
          )}
          
          <div className="flex">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FontAwesomeIcon icon={faSearch} className="text-gray-400" />
              </div>
            <input
              type="text" 
              id={`param-${paramName}`}
                className={`block w-full pl-10 pr-3 rounded-md shadow-sm sm:text-sm
                ${hasError 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}
                rounded-r-none`}
                placeholder={`Search for ${paramName}`}
              onFocus={() => setActiveSuggestionField(paramName)}
                value={searchTerm}
                onChange={(e) => handleSearchInputChange(paramName, e.target.value)}
            />
            </div>
            
            <button
              id={`param-btn-${paramName}`}
              type="button"
              className="inline-flex items-center px-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100"
              onClick={() => setActiveSuggestionField(activeSuggestionField === paramName ? null : paramName)}
            >
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
          </div>
          
          {hasError && (
            <div className="mt-1 text-sm text-red-600">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
          
          <AnimatePresence>
            {activeSuggestionField === paramName && filteredSuggestions && filteredSuggestions.length > 0 && (
              <motion.div
                ref={suggestionRef}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.1 }}
                className="absolute z-[9999] mt-1 w-full bg-white shadow-lg rounded-md border border-gray-200 max-h-60 overflow-y-auto"
                style={{ backgroundColor: 'white' }}
              >
                {filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((suggestion, idx) => {
                  const isSelected = selectedItems.includes(suggestion);
                  return (
                    <div
                      key={idx}
                        className={`w-full text-left px-4 py-2 hover:bg-indigo-50 text-sm border-b border-gray-100 last:border-0 cursor-pointer ${isSelected ? 'bg-indigo-50' : 'bg-white'}`}
                      onClick={() => handleMultiSelectChange(paramName, suggestion, !isSelected)}
                    >
                      {suggestion}
                    </div>
                  );
                  })
                ) : (
                  <div className="p-3 text-sm text-gray-500">No matching options found</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }
    
    // Default text input for other cases
    return (
      <div className="relative">
        <div className="flex">
          <input
            type="text"
            id={`param-${paramName}`}
            className={`block w-full rounded-md shadow-sm sm:text-sm
              ${hasError 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200'}
              ${hasSuggestions ? 'rounded-r-none' : ''}`}
            placeholder={param.example || `Enter ${paramName}`}
            value={paramValues[paramName] || ''}
            onChange={(e) => handleParamChange(paramName, e.target.value)}
            onFocus={() => hasSuggestions && setActiveSuggestionField(paramName)}
          />
          
          {hasSuggestions && (
            <button
              id={`param-btn-${paramName}`}
              type="button"
              className="inline-flex items-center px-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-400 dark:hover:bg-gray-600"
              onClick={() => setActiveSuggestionField(activeSuggestionField === paramName ? null : paramName)}
            >
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
          )}
        </div>
        
        {hasError && (
          <div className="mt-1 text-sm text-red-600 dark:text-red-400">
            <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
            {paramErrors[paramName]}
          </div>
        )}
        
        <AnimatePresence>
          {activeSuggestionField === paramName && suggestions.length > 0 && (
            <motion.div
              ref={suggestionRef}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.1 }}
              className="absolute z-[9999] mt-1 w-full bg-white dark:bg-gray-800 shadow-lg rounded-md border border-gray-200 dark:border-gray-700 max-h-60 overflow-y-auto"
            >
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-4 py-2 hover:bg-indigo-50 dark:hover:bg-indigo-900 text-sm border-b border-gray-100 dark:border-gray-700 last:border-0 bg-white dark:bg-gray-800 dark:text-gray-200"
                  onClick={() => handleSuggestionClick(paramName, suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };
  
  const groupParametersByType = () => {
    const groups = {
      path: [],
      query: [],
      header: [],
      body: []
    };
    
    parameters.forEach(param => {
      if (groups[param.in]) {
        groups[param.in].push(param);
      }
    });
    
    return Object.fromEntries(
      Object.entries(groups).filter(([_, params]) => params.length > 0)
    );
  };
  
  const paramGroups = groupParametersByType();
  
  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-between items-center mb-3">
        <div className="flex items-start mb-2 sm:mb-0">
          <div 
            className={`px-2 py-1 rounded text-white text-sm font-bold uppercase ${getMethodColor(method)}`}
          >
            {method}
          </div>
          <div className="ml-2">
            <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 break-all">{path}</h3>
            {endpointSpec.summary && (
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5">{endpointSpec.summary}</p>
            )}
          </div>
        </div>
        
        <div className="flex items-center">
        {requiresAuth && (
            <div className="flex items-center text-amber-500 mr-3 text-xs">
              <FontAwesomeIcon icon={faLock} className="mr-1 text-amber-500" />
              <span>Auth required</span>
          </div>
        )}
        </div>
      </div>
      
      <div className="mb-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
        <div 
          className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600 cursor-pointer"
          onClick={() => toggleSection('description')}
        >
          <div className="flex items-center">
            <FontAwesomeIcon 
              icon={faInfoCircle} 
              className="text-gray-500 dark:text-gray-400 w-4 h-4 mr-2" 
            />
            <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300">Description</h4>
          </div>
          <FontAwesomeIcon 
            icon={expandedSection.description ? faChevronUp : faChevronDown} 
            className="text-gray-500 dark:text-gray-400 w-3 h-3" 
          />
        </div>
        <AnimatePresence>
          {expandedSection.description && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <div className="p-3 text-xs text-gray-600 dark:text-gray-300">
                {endpointSpec.description ? (
                  <p>{endpointSpec.description}</p>
                ) : (
                  <p>No description available for this endpoint.</p>
                )}
                </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {requiresAuth && (
        <div className="mb-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <div 
            className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600 cursor-pointer"
            onClick={() => toggleSection('auth')}
          >
            <div className="flex items-center">
              <FontAwesomeIcon 
                icon={faKey} 
                className="text-amber-500 w-4 h-4 mr-2" 
              />
              <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300">Authentication</h4>
            </div>
            <FontAwesomeIcon 
              icon={expandedSection.auth ? faChevronUp : faChevronDown} 
              className="text-gray-500 dark:text-gray-400 w-3 h-3" 
            />
          </div>
          <AnimatePresence>
            {expandedSection.auth && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.1 }}
              >
                <div className="p-3">
                  <div className="relative">
                  <input
                    type="text"
                      className="block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-gray-700 dark:text-gray-200 text-xs"
                      placeholder="Enter your API key"
                      value={apiKey}
                    onChange={handleApiKeyChange}
                  />
                    <div className="mt-1 text-xs text-gray-500 dark:text-gray-400 flex items-start">
                      <FontAwesomeIcon icon={faInfoCircle} className="mr-1 mt-0.5 text-gray-400 dark:text-gray-500" />
                      <span>Enter your API key without the "Bearer" prefix. This will be automatically added to the request header.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      
      {parameters.length > 0 && (
        <div className="mb-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
        <div 
            className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600 cursor-pointer"
          onClick={() => toggleSection('parameters')}
        >
            <div className="flex items-center">
              <FontAwesomeIcon 
                icon={faServer} 
                className="text-blue-500 w-4 h-4 mr-2" 
              />
              <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300">Parameters</h4>
            </div>
          <FontAwesomeIcon 
            icon={expandedSection.parameters ? faChevronUp : faChevronDown} 
              className="text-gray-500 dark:text-gray-400 w-3 h-3" 
          />
        </div>
        
        <AnimatePresence>
          {expandedSection.parameters && (
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.1 }}
              >
                <div className="p-3">
                  {Object.entries(paramGroups).map(([type, params]) => (
                    params.length > 0 && (
                      <div key={type} className="mb-4 last:mb-0">
                        <div className={`inline-block px-2 py-1 mb-2 text-xs font-medium rounded ${
                          type === 'query' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                          type === 'path' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                          type === 'body' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' :
                          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                        }`}>
                          {type.charAt(0).toUpperCase() + type.slice(1)} Parameters
                            </div>
                        <div className="space-y-3">
                          {params.map(param => (
                            <div key={param.name} className="border rounded-md p-2 bg-gray-50 dark:bg-gray-700 dark:border-gray-600">
                              <div className="flex flex-wrap items-start justify-between">
                                <div className="mb-1">
                                  <div className="flex items-center">
                                    <span className="font-medium text-xs text-gray-900 dark:text-gray-200">{param.name}</span>
                                    {param.required && (
                                      <span className="ml-1 text-xs text-red-500 dark:text-red-400">*</span>
                              )}
                            </div>
                                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                {formatParameterType(param)}
                      </div>
                    </div>
                                
                                {param.description && (
                                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-2 w-full">
                                    {param.description}
                                  </div>
                                )}
                              </div>
                              
                              <div className="mt-2">
                                {renderParameterInput(param)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    )
                  ))}
                  
                  <div className="flex justify-end mt-4">
                    <button 
                      className="px-4 py-2 bg-indigo-600 dark:bg-indigo-700 text-white rounded-md text-xs font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 flex items-center shadow-sm"
                      onClick={handleTryItOut}
                    >
                      <FontAwesomeIcon icon={faPlay} className="mr-2" />
                      Try It Out
                    </button>
                </div>
                </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      )}
      
      <div className="mb-2 border rounded-md bg-white dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
        <div 
          className="flex justify-between items-center px-3 py-2 bg-gray-50 dark:bg-gray-700 border-b dark:border-gray-600 cursor-pointer"
          onClick={() => toggleSection('responses')}
        >
          <div className="flex items-center">
            <FontAwesomeIcon 
              icon={faLink} 
              className="text-green-500 w-4 h-4 mr-2" 
            />
            <h4 className="text-xs font-medium text-gray-700 dark:text-gray-300">Responses</h4>
          </div>
          <FontAwesomeIcon 
            icon={expandedSection.responses ? faChevronUp : faChevronDown} 
            className="text-gray-500 dark:text-gray-400 w-3 h-3" 
          />
        </div>
        
        <AnimatePresence>
          {expandedSection.responses && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <div className="p-2 space-y-2">
                {Object.entries(responses).map(([code, response]) => (
                  <div key={code} className="bg-gray-50 dark:bg-gray-700 p-2 rounded">
                    <div className="flex items-center">
                            <StatusCode code={code} />
                      <span className="ml-2 text-xs text-gray-700 dark:text-gray-300">{response.description}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {parameters.length === 0 && (
        <div className="flex justify-end mt-2 mb-2">
        <button
            className="px-4 py-2 bg-indigo-600 dark:bg-indigo-700 text-white rounded-md text-xs font-medium hover:bg-indigo-700 dark:hover:bg-indigo-600 flex items-center shadow-sm"
          onClick={handleTryItOut}
        >
          <FontAwesomeIcon icon={faPlay} className="mr-2" />
            Try It Out
        </button>
        </div>
      )}
    </div>
  );
};

const StatusCode = ({ code }) => {
  let color;
  
  if (code.startsWith('2')) {
    color = 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
  } else if (code.startsWith('3')) {
    color = 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
  } else if (code.startsWith('4')) {
    color = 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
  } else if (code.startsWith('5')) {
    color = 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
  } else {
    color = 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
  }
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {code}
    </span>
  );
};

export default ApiEndpointEnhanced; 