import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCopy, 
  faCode, 
  faPlay, 
  faLock, 
  faChevronDown, 
  faChevronUp, 
  faInfoCircle,
  faCheckCircle,
  faExclamationTriangle,
  faLightbulb,
  faServer,
  faKey,
  faExclamationCircle,
  faLink,
  faAngleDown
} from '@fortawesome/free-solid-svg-icons';
import { formatParameterType, getMethodColor, generateCodeSamples } from '../utils/apiUtils';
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

const ApiEndpoint = ({ path, method, spec, apiKey, onApiKeyChange, onTryItOut }) => {
  const [activeTab, setActiveTab] = useState('docs');
  const [copySuccess, setCopySuccess] = useState('');
  const [expandedSection, setExpandedSection] = useState({
    description: true,
    parameters: true,
    responses: true,
    schema: false,
    auth: true,
    examples: true,
    tryIt: false
  });
  const [paramValues, setParamValues] = useState({});
  const [paramErrors, setParamErrors] = useState({});
  const [activeSuggestionField, setActiveSuggestionField] = useState(null);
  const [apiResponse, setApiResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCodeLanguage, setSelectedCodeLanguage] = useState('curl');
  
  const endpointSpec = spec.paths[path][method];
  const parameters = endpointSpec.parameters || [];
  const responses = endpointSpec.responses || {};
  const security = endpointSpec.security || spec.security || [];
  
  const hasBodyParam = parameters.some(p => p.in === 'body');
  const hasPathParams = parameters.some(p => p.in === 'path');
  const requiresAuth = security.length > 0;
  
  const codeSamples = generateCodeSamples(path, method, parameters, spec);
  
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
  
  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopySuccess('Copied!');
    setTimeout(() => setCopySuccess(''), 2000);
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
  
  const handleApiKeyChange = (e) => {
    if (onApiKeyChange) {
      onApiKeyChange(e.target.value);
    }
  };
  
  const handleSuggestionClick = (paramName, value) => {
    handleParamChange(paramName, value);
    setActiveSuggestionField(null);
  };
  
  const handleTryItOut = async () => {
    if (!validateParams()) {
      return;
    }
    
    if (onTryItOut) {
      onTryItOut(paramValues);
      return;
    }
    
    setIsLoading(true);
    
    try {
    } catch (error) {
    }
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
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md border border-gray-200 max-h-60 overflow-y-auto"
            >
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  className="w-full text-left px-4 py-2 hover:bg-indigo-50 text-sm border-b border-gray-100 last:border-0"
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
    
    return groups;
  };
  
  const paramGroups = groupParametersByType();
  
  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between w-full">
        <div className="flex items-center mb-3 md:mb-0">
          <span className={`inline-block mr-3 text-sm font-bold uppercase px-2 py-1 rounded text-white ${getMethodColor(method)}`}>
            {method.toUpperCase()}
          </span>
          <h1 className="text-lg font-bold text-gray-800 font-mono">
            <span dangerouslySetInnerHTML={{ __html: path.replace(/{([^}]+)}/g, '<span class="text-amber-600 font-bold">{$1}</span>') }} />
          </h1>
        </div>
        
        {requiresAuth && (
          <div className="flex items-center text-sm text-gray-600">
            <FontAwesomeIcon icon={faLock} className="mr-2 text-amber-500" />
            Authentication required
          </div>
        )}
      </div>
      
      <div className="mt-3 mb-6">
        <div 
          className="flex justify-between items-center cursor-pointer border-b border-gray-200 pb-2 hover:text-indigo-600 transition-colors" 
          onClick={() => toggleSection('description')}
        >
          <h2 className="text-md font-semibold text-gray-800 flex items-center">
            <FontAwesomeIcon icon={faInfoCircle} className="mr-2 text-indigo-500" />
            Description
          </h2>
          <FontAwesomeIcon 
            icon={expandedSection.description ? faChevronUp : faChevronDown} 
            className="text-gray-500"
          />
        </div>
        
        <AnimatePresence>
          {expandedSection.description && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="py-3"
            >
              <p className="text-gray-600">{endpointSpec.description || 'No description available for this endpoint.'}</p>
              
              {endpointSpec.summary && (
                <div className="mt-3 bg-blue-50 p-3 rounded-md border border-blue-100 text-sm">
                  <h3 className="font-medium text-blue-800">Summary</h3>
                  <p className="mt-1 text-blue-700">{endpointSpec.summary}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {requiresAuth && (
        <div className="mt-6 mb-6 bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
          <div 
            className="flex justify-between items-center cursor-pointer pb-2 hover:text-indigo-600 transition-colors" 
            onClick={() => toggleSection('auth')}
          >
            <h2 className="text-md font-semibold text-gray-800 flex items-center">
              <FontAwesomeIcon icon={faKey} className="mr-2 text-amber-500" />
              Authentication
            </h2>
            <FontAwesomeIcon 
              icon={expandedSection.auth ? faChevronUp : faChevronDown} 
              className="text-gray-500"
            />
          </div>
          
          <AnimatePresence>
            {expandedSection.auth && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-3"
              >
                <div className="flex w-full">
                  <input
                    type="text"
                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder="Your API Key"
                    value={apiKey}
                    onChange={handleApiKeyChange}
                  />
                </div>
                <p className="mt-2 text-xs text-gray-500 flex items-start">
                  <FontAwesomeIcon icon={faInfoCircle} className="mr-1 mt-0.5 text-gray-400" />
                  Enter your API key without the "Bearer" prefix. This will be automatically added to the request header.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
      
      <div className="mt-6 mb-6">
        <div 
          className="flex justify-between items-center cursor-pointer border-b border-gray-200 pb-2 hover:text-indigo-600 transition-colors" 
          onClick={() => toggleSection('parameters')}
        >
          <h2 className="text-md font-semibold text-gray-800 flex items-center">
            <FontAwesomeIcon icon={faServer} className="mr-2 text-indigo-500" />
            Parameters
            {parameters.some(p => p.required) && (
              <span className="ml-2 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                Required
              </span>
            )}
          </h2>
          <FontAwesomeIcon 
            icon={expandedSection.parameters ? faChevronUp : faChevronDown} 
            className="text-gray-500"
          />
        </div>
        
        <AnimatePresence>
          {expandedSection.parameters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="py-3"
            >
              {parameters.length > 0 ? (
                <div className="space-y-5">
                  {paramGroups.path.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                      <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                        <span className="inline-block mr-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">PATH</span>
                        Path Parameters
                      </h3>
                      
                      <div className="space-y-4">
                        {paramGroups.path.map((param, idx) => (
                          <div key={idx} className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
                            <label htmlFor={`param-${param.name}`} className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                              {param.name}
                              {param.required && <span className="text-red-500 ml-1">*</span>}
                              <p className="mt-1 text-xs text-gray-500">
                                {formatParameterType(param)}
                              </p>
                            </label>
                            <div className="mt-1 sm:mt-0 sm:col-span-2">
                              {renderParameterInput(param)}
                              
                              {param.description && (
                                <p className="mt-1 text-xs text-gray-500">
                                  {param.description}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {paramGroups.query.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                      <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                        <span className="inline-block mr-2 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs">QUERY</span>
                        Query Parameters
                      </h3>
                      
                      <div className="space-y-4">
                        {paramGroups.query.map((param, idx) => (
                          <div key={idx} className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
                            <label htmlFor={`param-${param.name}`} className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                              {param.name}
                              {param.required && <span className="text-red-500 ml-1">*</span>}
                              <p className="mt-1 text-xs text-gray-500">
                                {formatParameterType(param)}
                              </p>
                            </label>
                            <div className="mt-1 sm:mt-0 sm:col-span-2">
                              {renderParameterInput(param)}
                              
                              {param.description && (
                                <p className="mt-1 text-xs text-gray-500">
                                  {param.description}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {paramGroups.header.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                      <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                        <span className="inline-block mr-2 px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs">HEADER</span>
                        Header Parameters
                      </h3>
                      
                      <div className="space-y-4">
                        {paramGroups.header.map((param, idx) => (
                          <div key={idx} className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
                            <label htmlFor={`param-${param.name}`} className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                              {param.name}
                              {param.required && <span className="text-red-500 ml-1">*</span>}
                              <p className="mt-1 text-xs text-gray-500">
                                {formatParameterType(param)}
                              </p>
                            </label>
                            <div className="mt-1 sm:mt-0 sm:col-span-2">
                              {renderParameterInput(param)}
                              
                              {param.description && (
                                <p className="mt-1 text-xs text-gray-500">
                                  {param.description}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {paramGroups.body.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                      <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                        <span className="inline-block mr-2 px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs">BODY</span>
                        Request Body
                      </h3>
                      
                      <div className="space-y-4">
                        {paramGroups.body.map((param, idx) => (
                          <div key={idx}>
                            <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
                              <label htmlFor={`param-${param.name}`} className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
                                {param.name}
                                {param.required && <span className="text-red-500 ml-1">*</span>}
                                <p className="mt-1 text-xs text-gray-500">
                                  {formatParameterType(param)}
                                </p>
                              </label>
                              <div className="mt-1 sm:mt-0 sm:col-span-2">
                                {renderParameterInput(param)}
                                
                                {param.description && (
                                  <p className="mt-1 text-xs text-gray-500">
                                    {param.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            
                            <div className="mt-3 ml-3 pl-3 border-l-2 border-gray-200">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleSection('schema');
                                }}
                                className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center"
                              >
                                <FontAwesomeIcon 
                                  icon={expandedSection.schema ? faChevronUp : faChevronDown} 
                                  className="mr-1 text-xs"
                                />
                                {expandedSection.schema ? 'Hide Schema' : 'Show Schema'}
                              </button>
                              
                              <AnimatePresence>
                                {expandedSection.schema && param.schema && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="mt-2 bg-gray-50 p-3 rounded border border-gray-200 text-xs font-mono overflow-auto"
                                  >
                                    <pre>{JSON.stringify(param.schema, null, 2)}</pre>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-yellow-50 p-4 rounded-md border border-yellow-100 text-sm text-yellow-700 flex items-center">
                  <FontAwesomeIcon icon={faInfoCircle} className="mr-2 text-yellow-500" />
                  <p>No parameters required for this endpoint.</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-6 mb-6">
        <div 
          className="flex justify-between items-center cursor-pointer border-b border-gray-200 pb-2 hover:text-indigo-600 transition-colors" 
          onClick={() => toggleSection('responses')}
        >
          <h2 className="text-md font-semibold text-gray-800 flex items-center">
            <FontAwesomeIcon icon={faLink} className="mr-2 text-green-500" />
            Responses
          </h2>
          <FontAwesomeIcon 
            icon={expandedSection.responses ? faChevronUp : faChevronDown} 
            className="text-gray-500"
          />
        </div>
        
        <AnimatePresence>
          {expandedSection.responses && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="py-3"
            >
              <div className="overflow-hidden shadow-sm ring-1 ring-black ring-opacity-5 rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="py-2.5 pl-4 pr-3 text-left text-xs font-semibold text-gray-900 sm:pl-6">Code</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-900">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {Object.entries(responses).length > 0 ? (
                      Object.entries(responses).map(([code, response], index) => (
                        <tr key={code} className={index % 2 === 0 ? undefined : 'bg-gray-50'}>
                          <td className="whitespace-nowrap py-2.5 pl-4 pr-3 text-sm sm:pl-6">
                            <StatusCode code={code} />
                          </td>
                          <td className="px-3 py-2.5 text-xs text-gray-500">
                            {response.description || '-'}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={2} className="px-3 py-2.5 text-xs text-gray-500 text-center">
                          No response information available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between">
        <button
          onClick={handleTryItOut}
          className="w-full sm:w-auto mb-3 sm:mb-0 inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
        >
          <FontAwesomeIcon icon={faPlay} className="mr-2" />
          Try It
        </button>
        
        <div className="text-sm text-gray-500 flex items-center">
          {parameters.some(p => p.required) && (
            <div className="flex items-center bg-yellow-50 px-3 py-1 rounded border border-yellow-100">
              <FontAwesomeIcon icon={faExclamationCircle} className="mr-2 text-yellow-500" />
              <span className="text-yellow-800">Required fields must be completed</span>
            </div>
          )}
        </div>
      </div>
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

export default ApiEndpoint; 