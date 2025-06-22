import React, { useState, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCopy, faCheck, faCode, faTerminal, faSyncAlt, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import TryItPanel from './TryItPanel';

const CodeExamples = ({ path, method, parameters, requiresAuth, apiKey, spec, isLoading, apiResponse }) => {
  const [selectedLanguage, setSelectedLanguage] = useState('curl');
  const [copySuccess, setCopySuccess] = useState(false);
  const langTabsRef = useRef(null);
  
  const languages = {
    curl: { 
      name: 'cURL', 
      logo: 'https://curl.se/logo/curl-symbol.png'
    },
    javascript: { 
      name: 'JavaScript', 
      logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png'
    },
    python: { 
      name: 'Python', 
      logo: 'https://www.python.org/static/community_logos/python-logo-generic.svg'
    },
    ruby: { 
      name: 'Ruby', 
      logo: 'https://www.ruby-lang.org/images/header-ruby-logo.png'
    },
    php: { 
      name: 'PHP', 
      logo: 'https://www.php.net/images/logos/new-php-logo.svg'
    },
    java: { 
      name: 'Java', 
      logo: 'https://dev.java/assets/images/java-logo-vert-blk.png'
    },
    go: { 
      name: 'Go', 
      logo: 'https://go.dev/blog/go-brand/Go-Logo/SVG/Go-Logo_Blue.svg'
    },
  };

  const scrollTabs = (direction) => {
    if (langTabsRef.current) {
      const scrollAmount = direction === 'left' ? -200 : 200;
      langTabsRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const generateCodeExample = (language) => {
    const baseUrl = spec ? spec.host : 'https://api.example.com';
    const basePath = spec ? spec.basePath || '' : '';
    let paramPath = path;
    const queryParams = [];
    let hasBody = false;
    let bodyParams = {};

    // Replace path parameters and collect query parameters
    if (parameters) {
      const pathParams = parameters.filter(p => p.in === 'path');
      const queryParamsArray = parameters.filter(p => p.in === 'query');
      const bodyParamsArray = parameters.filter(p => p.in === 'body');
      
      // Replace path parameters
      pathParams.forEach(param => {
        if (param.value) {
          paramPath = paramPath.replace(`{${param.name}}`, encodeURIComponent(param.value));
        }
      });
      
      // Collect query parameters
      queryParamsArray.forEach(param => {
        if (param.value !== undefined && param.value !== '') {
          queryParams.push(`${encodeURIComponent(param.name)}=${encodeURIComponent(param.value)}`);
        }
      });
      
      // Collect body parameters
      if (bodyParamsArray.length > 0) {
        hasBody = true;
        try {
          bodyParams = JSON.parse(bodyParamsArray[0].value || '{}');
        } catch (e) {
          bodyParams = {};
        }
      }
    }
    
    const url = `${baseUrl}${basePath}${paramPath}${queryParams.length ? `?${queryParams.join('&')}` : ''}`;
    
    switch (language) {
      case 'curl':
        let curlCommand = `curl -X ${method.toUpperCase()} "${url}"`;
        
        if (requiresAuth && apiKey) {
          curlCommand += ` -H "Authorization: Bearer ${apiKey}"`;
        }
        
        curlCommand += ` -H "Content-Type: application/json"`;
        
        if (hasBody) {
          curlCommand += ` -d '${JSON.stringify(bodyParams, null, 2)}'`;
        }
        
        return curlCommand;
        
      case 'javascript':
        let jsCode = `const options = {\n`;
        jsCode += `  method: "${method.toUpperCase()}",\n`;
        jsCode += `  headers: {\n`;
        jsCode += `    "Content-Type": "application/json"`;
        
        if (requiresAuth && apiKey) {
          jsCode += `,\n    "Authorization": "Bearer ${apiKey}"`;
        }
        
        jsCode += `\n  }`;
        
        if (hasBody) {
          jsCode += `,\n  body: JSON.stringify(${JSON.stringify(bodyParams, null, 2)})`;
        }
        
        jsCode += `\n};\n\n`;
        jsCode += `fetch("${url}", options)\n`;
        jsCode += `  .then(response => response.json())\n`;
        jsCode += `  .then(data => console.log(data))\n`;
        jsCode += `  .catch(error => console.error('Error:', error));`;
        
        return jsCode;
        
      case 'python':
        let pyCode = `import requests\n\n`;
        pyCode += `url = "${url}"\n`;
        
        if (hasBody) {
          pyCode += `payload = ${JSON.stringify(bodyParams, null, 2).replace(/"/g, "'")}\n`;
        } else {
          pyCode += `payload = {}\n`;
        }
        
        pyCode += `headers = {\n`;
        pyCode += `    "Content-Type": "application/json"`;
        
        if (requiresAuth && apiKey) {
          pyCode += `,\n    "Authorization": "Bearer ${apiKey}"`;
        }
        
        pyCode += `\n}\n\n`;
        pyCode += `response = requests.${method.toLowerCase()}(url, json=payload, headers=headers)\n`;
        pyCode += `print(response.json())`;
        
        return pyCode;
        
      // Add other languages as needed
      
      default:
        return `// Code example for ${language} not implemented yet`;
    }
  };

  const codeExample = generateCodeExample(selectedLanguage);
  
  const handleCopyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="p-2 border-b border-gray-700 flex-shrink-0">
        <div className="flex items-center">
          <FontAwesomeIcon icon={faCode} className="mr-2 text-indigo-400" />
          <h3 className="text-xs font-medium text-gray-200">Code Examples</h3>
        </div>
      </div>
      
      <div className="flex items-center px-1 pt-2 border-b border-gray-700 flex-shrink-0">
        <button 
          onClick={() => scrollTabs('left')}
          className="text-gray-400 hover:text-white px-1 flex-shrink-0"
        >
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        
        <div ref={langTabsRef} className="flex overflow-x-auto hide-scrollbar flex-1">
          {Object.entries(languages).map(([key, lang]) => (
            <button
              key={key}
              className={`px-2 py-1 mx-1 text-xs font-medium rounded-t-md transition-colors ${
                selectedLanguage === key
                  ? 'bg-gray-700 text-white border-b-2 border-indigo-400'
                  : 'text-gray-400 hover:bg-gray-700 hover:text-gray-200'
              }`}
              onClick={() => setSelectedLanguage(key)}
            >
              <span className="flex items-center">
                <span className="w-4 h-4 flex items-center justify-center bg-gray-800 rounded mr-1 overflow-hidden">
                  <img 
                    src={lang.logo} 
                    alt={`${lang.name} logo`} 
                    className="w-full h-full object-contain p-0.5"
                  />
                </span>
                <span className="text-xs">{lang.name}</span>
              </span>
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => scrollTabs('right')}
          className="text-gray-400 hover:text-white px-1 flex-shrink-0"
        >
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
      
      <div className="flex-grow overflow-hidden flex flex-col">
        <div className="relative overflow-hidden" style={{ maxHeight: '45%' }}>
          <pre className="p-3 overflow-x-auto overflow-y-auto text-xs text-gray-300 font-mono whitespace-pre" style={{ height: '100%' }}>
            <code>{codeExample}</code>
          </pre>
          
          <button
            onClick={handleCopyCode}
            className="absolute top-2 right-2 p-1 bg-gray-700 rounded hover:bg-gray-600 transition-colors"
            aria-label="Copy code"
          >
            <FontAwesomeIcon 
              icon={copySuccess ? faCheck : faCopy} 
              className={copySuccess ? 'text-green-400' : 'text-gray-400'} 
              size="sm"
            />
          </button>
          
          {copySuccess && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-8 right-2 bg-gray-700 text-gray-200 text-xs py-1 px-2 rounded"
            >
              Copied!
            </motion.div>
          )}
        </div>
        
        <div className="p-1 border-t border-gray-700 bg-gray-800 flex-shrink-0">
          <div className="flex justify-center flex-wrap">
            {Object.entries(languages).map(([key, lang]) => (
              <button
                key={key}
                className={`p-1 m-1 rounded-md transition-colors ${
                  selectedLanguage === key
                    ? 'bg-indigo-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                onClick={() => setSelectedLanguage(key)}
                title={lang.name}
              >
                <span className="w-4 h-4 flex items-center justify-center overflow-hidden">
                  <img 
                    src={lang.logo} 
                    alt={`${lang.name} logo`} 
                    className="w-full h-full object-contain p-0.5"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-700 flex-grow flex flex-col overflow-hidden">
          <div className="p-1 bg-gray-900 flex-shrink-0">
            <h3 className="text-xs font-medium text-gray-300 flex items-center">
              <FontAwesomeIcon icon={faTerminal} className="mr-1" />
              Response
              {isLoading && (
                <FontAwesomeIcon icon={faSyncAlt} className="ml-2 animate-spin text-indigo-400" />
              )}
            </h3>
          </div>
          
          <div className="p-2 flex-grow overflow-auto">
            <TryItPanel 
              response={apiResponse}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeExamples; 