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
  faAngleDown
} from '@fortawesome/free-solid-svg-icons';
import { formatParameterType, getMethodColor } from '../utils/apiUtils';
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
  includeIngredients: ['tomato', 'onion', 'garlic', 'chicken', 'beef'],
  excludeIngredients: ['peanuts', 'milk', 'gluten', 'shellfish', 'eggs'],
  includeCategories: ['breakfast', 'lunch', 'dinner', 'dessert', 'snack'],
  excludeCategories: ['spicy', 'fried', 'raw'],
  continent: ['Asia', 'Europe', 'Africa', 'North America', 'South America', 'Oceania'],
  subRegion: ['Eastern', 'Western', 'Northern', 'Southern', 'Central'],
  field: ['calories', 'protein', 'fat', 'carbs']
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
  const suggestionRef = useRef(null);
  
  const endpointSpec = spec.paths[path][method];
  const parameters = endpointSpec.parameters || [];
  const responses = endpointSpec.responses || {};
  const security = endpointSpec.security || spec.security || [];
  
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
      onTryItOut(paramValues);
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
  
  const renderParameterInput = (param) => {
    const paramName = param.name;
    const suggestions = getParamSuggestions(paramName);
    const hasError = !!paramErrors[paramName];
    const hasSuggestions = suggestions.length > 0;
    
    if (param.in === 'body') {
      return (
        <div className="relative">
          <textarea
            id={`param-${paramName}`}
            rows={5}
            className={`block w-full rounded-md shadow-sm sm:text-sm font-mono 
              ${hasError 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
            placeholder={`{"example": "value"}`}
            value={paramValues[paramName] || ''}
            onChange={(e) => handleParamChange(paramName, e.target.value)}
          />
          {hasError && (
            <div className="mt-1 text-sm text-red-600">
              <FontAwesomeIcon icon={faExclamationTriangle} className="mr-1" />
              {paramErrors[paramName]}
            </div>
          )}
          <div className="mt-1 text-xs text-gray-500 flex items-start">
            <FontAwesomeIcon icon={faLightbulb} className="mr-1 mt-0.5 text-amber-500" />
            <span>Enter a valid JSON object for the request body</span>
          </div>
        </div>
      );
    }
    
    if (param.enum) {
      return (
        <div>
          <div className="relative">
            <select
              id={`param-${paramName}`}
              className={`block w-full rounded-md shadow-sm sm:text-sm appearance-none
                ${hasError 
                  ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                  : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}`}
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
              <FontAwesomeIcon icon={faAngleDown} className="text-gray-400" />
            </div>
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
    
    return (
      <div className="relative">
        <div className="flex">
          <input
            type="text"
            id={`param-${paramName}`}
            className={`block w-full rounded-md shadow-sm sm:text-sm
              ${hasError 
                ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 focus:ring-indigo-500 focus:border-indigo-500'}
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
              className="inline-flex items-center px-2 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100"
              onClick={() => setActiveSuggestionField(activeSuggestionField === paramName ? null : paramName)}
            >
              <FontAwesomeIcon icon={faChevronDown} />
            </button>
          )}
        </div>
        
        {hasError && (
          <div className="mt-1 text-sm text-red-600">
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
              className="absolute z-[100] mt-1 w-full bg-white shadow-lg rounded-md border border-gray-200 max-h-60 overflow-y-auto"
              style={{ backgroundColor: 'white' }}
            >
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-sm border-b border-gray-100 last:border-0 bg-white"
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
            <h3 className="text-sm font-medium text-gray-900 break-all">{path}</h3>
            {endpointSpec.summary && (
              <p className="text-xs text-gray-600 mt-0.5">{endpointSpec.summary}</p>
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
      
      <div className="mb-2 border rounded-md bg-white overflow-hidden">
        <div 
          className="flex justify-between items-center px-3 py-2 bg-gray-50 border-b cursor-pointer"
          onClick={() => toggleSection('description')}
        >
          <div className="flex items-center">
            <FontAwesomeIcon 
              icon={faInfoCircle} 
              className="text-gray-500 w-4 h-4 mr-2" 
            />
            <h4 className="text-xs font-medium text-gray-700">Description</h4>
          </div>
          <FontAwesomeIcon 
            icon={expandedSection.description ? faChevronUp : faChevronDown} 
            className="text-gray-500 w-3 h-3" 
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
              <div className="p-3 text-xs text-gray-600">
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
        <div className="mb-2 border rounded-md bg-white overflow-hidden">
          <div 
            className="flex justify-between items-center px-3 py-2 bg-gray-50 border-b cursor-pointer"
            onClick={() => toggleSection('auth')}
          >
            <div className="flex items-center">
              <FontAwesomeIcon 
                icon={faKey} 
                className="text-amber-500 w-4 h-4 mr-2" 
              />
              <h4 className="text-xs font-medium text-gray-700">Authentication</h4>
            </div>
            <FontAwesomeIcon 
              icon={expandedSection.auth ? faChevronUp : faChevronDown} 
              className="text-gray-500 w-3 h-3" 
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
                      className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 text-xs"
                      placeholder="Enter your API key"
                      value={apiKey}
                    onChange={handleApiKeyChange}
                  />
                    <div className="mt-1 text-xs text-gray-500 flex items-start">
                      <FontAwesomeIcon icon={faInfoCircle} className="mr-1 mt-0.5 text-gray-400" />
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
        <div className="mb-2 border rounded-md bg-white overflow-hidden">
        <div 
            className="flex justify-between items-center px-3 py-2 bg-gray-50 border-b cursor-pointer"
          onClick={() => toggleSection('parameters')}
        >
            <div className="flex items-center">
              <FontAwesomeIcon 
                icon={faServer} 
                className="text-blue-500 w-4 h-4 mr-2" 
              />
              <h4 className="text-xs font-medium text-gray-700">Parameters</h4>
            </div>
          <FontAwesomeIcon 
            icon={expandedSection.parameters ? faChevronUp : faChevronDown} 
              className="text-gray-500 w-3 h-3" 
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
                          type === 'query' ? 'bg-green-100 text-green-800' :
                          type === 'path' ? 'bg-blue-100 text-blue-800' :
                          type === 'body' ? 'bg-purple-100 text-purple-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {type.charAt(0).toUpperCase() + type.slice(1)} Parameters
                            </div>
                        <div className="space-y-3">
                          {params.map(param => (
                            <div key={param.name} className="border rounded-md p-2 bg-gray-50">
                              <div className="flex flex-wrap items-start justify-between">
                                <div className="mb-1">
                                  <div className="flex items-center">
                                    <span className="font-medium text-xs text-gray-900">{param.name}</span>
                                    {param.required && (
                                      <span className="ml-1 text-xs text-red-500">*</span>
                              )}
                            </div>
                                  <div className="text-xs text-gray-500 mt-0.5">
                                {formatParameterType(param)}
                      </div>
                    </div>
                                
                                {param.description && (
                                  <div className="text-xs text-gray-600 mb-2 w-full">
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
                      className="px-4 py-2 bg-indigo-600 text-white rounded-md text-xs font-medium hover:bg-indigo-700 flex items-center shadow-sm"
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
      
      <div className="mb-2 border rounded-md bg-white overflow-hidden">
        <div 
          className="flex justify-between items-center px-3 py-2 bg-gray-50 border-b cursor-pointer"
          onClick={() => toggleSection('responses')}
        >
          <div className="flex items-center">
            <FontAwesomeIcon 
              icon={faLink} 
              className="text-green-500 w-4 h-4 mr-2" 
            />
            <h4 className="text-xs font-medium text-gray-700">Responses</h4>
          </div>
          <FontAwesomeIcon 
            icon={expandedSection.responses ? faChevronUp : faChevronDown} 
            className="text-gray-500 w-3 h-3" 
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
                  <div key={code} className="bg-gray-50 p-2 rounded">
                    <div className="flex items-center">
                            <StatusCode code={code} />
                      <span className="ml-2 text-xs text-gray-700">{response.description}</span>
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
            className="px-4 py-2 bg-indigo-600 text-white rounded-md text-xs font-medium hover:bg-indigo-700 flex items-center shadow-sm"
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
    color = 'bg-green-100 text-green-800';
  } else if (code.startsWith('3')) {
    color = 'bg-blue-100 text-blue-800';
  } else if (code.startsWith('4')) {
    color = 'bg-yellow-100 text-yellow-800';
  } else if (code.startsWith('5')) {
    color = 'bg-red-100 text-red-800';
  } else {
    color = 'bg-gray-100 text-gray-800';
  }
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {code}
    </span>
  );
};

export default ApiEndpointEnhanced; 