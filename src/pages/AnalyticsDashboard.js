import Navigation from "../components/Navigation";
import { 
  LineChart, 
  BarChart, 
  PieChart, 
  Line, 
  Bar, 
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Area,
  AreaChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { Spinner, Button, Dropdown } from "flowbite-react";
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { 
  faRocket, 
  faChartLine, 
  faClock,
  faDownload,
  faSync,
  faFilter,
  faCalendarAlt,
  faChevronDown,
  faSearch,
  faExclamationTriangle,
  faArrowUp,
  faArrowDown,
  faBolt,
  faUsers,
  faPalette
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { scaleOrdinal } from 'd3-scale';
import { interpolateRainbow, interpolateBlues } from 'd3-scale-chromatic';
import DatePicker from "react-datepicker";
import { format, parse, isValid, isSameDay, isWithinInterval } from 'date-fns';
import "react-datepicker/dist/react-datepicker.css";
import '../styles/AnalyticsDashboard.css';

// Theme colors
const THEMES = {
  default: {
    primary: '#3B82F6',
    secondary: '#3B82F6', 
    accent: '#8B5CF6',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#06B6D4',
    success: '#22C55E',
    background: 'from-rose-100 to-teal-100',
    darkBackground: 'from-slate-900 dark:to-slate-800'
  },
  ocean: {
    primary: '#0EA5E9',
    secondary: '#0891B2',
    accent: '#6366F1',
    error: '#F43F5E',
    warning: '#FB923C',
    info: '#38BDF8',
    success: '#10B981',
    background: 'from-cyan-100 to-blue-100',
    darkBackground: 'from-blue-900 to-cyan-900'
  },
  sunset: {
    primary: '#F97316',
    secondary: '#fa7028',
    accent: '#EC4899',
    error: '#DC2626',
    warning: '#FBBF24',
    info: '#38BDF8',
    success: '#16A34A',
    background: 'from-orange-100 to-rose-100',
    darkBackground: 'from-orange-900 to-rose-900'
  },
  forest: {
    primary: '#16A34A',
    secondary: '#1cb053',
    accent: '#4ADE80',
    error: '#DC2626',
    warning: '#F59E0B',
    info: '#0EA5E9',
    success: '#22C55E',
    background: 'from-emerald-100 to-lime-100',
    darkBackground: 'from-emerald-900 to-lime-900'
  }
};

const CalendarIcon = () => (
  <svg 
    className="w-5 h-5 text-gray-500 dark:text-gray-400 transition-colors"
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5"
    strokeLinecap="round"
  >
    <path d="M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zM16 2v4M8 2v4M3 10h18"/>
  </svg>
);

const MotionDiv = motion.div;
const colorScale = scaleOrdinal().range(Array.from({ length: 10 }, (_, i) => interpolateRainbow(i / 10)));
const blueScale = scaleOrdinal().range(Array.from({ length: 10 }, (_, i) => interpolateBlues(0.3 + (i * 0.07))));

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    let formattedTime = label;
    
    // For 24h view, the format is already "HH:MM"
    if (label && label.includes(':')) {
      // Convert 24-hour format to 12-hour format with AM/PM
      const [hours, minutes] = label.split(':');
      const hour = parseInt(hours, 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const hour12 = hour % 12 || 12;
      formattedTime = `${hour12}:${minutes} ${ampm}`;
    } 
    // For date formats like "Mon, 21 Mar" or "21 Mar", keep as is
    else if (label && (label.includes(',') || label.includes(' '))) {
      formattedTime = label;
    } 
    // Fallback for any other format - try to parse as date
    else if (label) {
      try {
        const date = new Date(label);
        if (!isNaN(date)) {
          formattedTime = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear().toString().slice(-2)}`;
        }
      } catch (e) {
        // If parsing fails, use the original label
        formattedTime = label;
      }
    }
    
    return (
      <div className="bg-white dark:bg-slate-700 rounded-lg shadow-xl p-4 border border-gray-100 dark:border-slate-600 backdrop-blur-sm">
        <p className="font-semibold text-gray-800 dark:text-gray-100 mb-2">
          {payload[0].payload.isLive ? 
            <span className="flex items-center gap-2">
              {formattedTime} 
              <span className="inline-block h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-green-500 font-semibold">LIVE</span>
            </span> : 
            formattedTime
          }
        </p>
        <div className="space-y-2">
          {payload.map((entry, index) => (
            entry.value !== null && (
              <div 
                key={`tooltip-${index}`}
                className="flex items-center gap-2 text-sm"
                style={{ color: entry.color }}
              >
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-gray-600 dark:text-gray-300">
                  {entry.name}:
                </span>
                <span className="font-medium text-gray-800 dark:text-gray-100">
                  {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
                </span>
              </div>
            )
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const detectAnomalies = (data, threshold = 1.5) => {
  if (!data || data.length < 3) return [];
  
  // Calculate mean and standard deviation for requests
  const values = data.map(d => d.requests);
  const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
  const stdDev = Math.sqrt(values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length);
  
  // Find anomalies
  return data.map((item, index) => {
    const zScore = Math.abs((item.requests - mean) / stdDev);
    return {
      ...item,
      isAnomaly: zScore > threshold
    };
  });
};

const generateAnalyticsData = (start, end, includeAnomalies = false) => {
  const hoursDiff = Math.ceil((end - start) / (1000 * 60 * 60));
  const is24hView = hoursDiff <= 24;
  
  // Function to format date without further timezone adjustment
  const formatDateTime = (date) => {
    if (is24hView) {
      // For 24h view, format as 'HH:MM'
      return date.getHours().toString().padStart(2, '0') + ':' + 
             date.getMinutes().toString().padStart(2, '0');
    } else {
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      
      if (days <= 7) {
        // For 7 days or less, show day of week and date: 'Mon, 21 Mar'
        const options = { weekday: 'short', day: 'numeric', month: 'short' };
        return date.toLocaleDateString('en-IN', options);
      } else if (days <= 31) {
        // For 8-31 days, show date only: '21 Mar'
        const options = { day: 'numeric', month: 'short' };
        return date.toLocaleDateString('en-IN', options);
      } else {
        // For more than 31 days, show date and month: '21 Mar'
        const options = { day: 'numeric', month: 'short' };
        return date.toLocaleDateString('en-IN', options);
      }
    }
  };
  
  let usageData;
  
  if (is24hView) {
    // For 24h view, we want data from (current time - 24h) to current time
    const now = new Date(); // Current time
    
    // Generate 24 hourly data points ending at current time
    usageData = Array.from({ length: 24 }, (_, i) => {
      // Start from (now - 24h) and add i hours
      const hourOffset = i - 23; // Goes from -23 to 0
      const hour = new Date(now.getTime() + (hourOffset * 3600000));
      
      // Business hour check (assuming date is already in local time)
      const isBusinessHour = hour.getHours() >= 9 && hour.getHours() <= 18;
      
      // Check if this hour is in the future (shouldn't happen, but just in case)
      const isInFuture = hour > now;
      
      const baseRequests = isInFuture 
        ? null 
        : (isBusinessHour 
            ? Math.floor(Math.random() * 80) + 40
            : Math.floor(Math.random() * 30) + 10);
      
      return {
        date: formatDateTime(hour),
        timestamp: hour.getTime(), // Add timestamp for sorting
        requests: baseRequests,
        errors: isInFuture ? null : Math.floor(Math.random() * (baseRequests ? baseRequests * 0.05 : 0)),
        latency: isInFuture ? null : Math.floor(Math.random() * 300) + 50,
        isLive: i === 23 // Mark the last (current) hour as live
      };
    });
  } else {
    // For longer periods, calculate the number of days
    const daysDiff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    
    usageData = Array.from({ length: daysDiff }, (_, i) => {
      // Start from start date and add i days
      const date = new Date(start.getTime() + (i * 86400000));
      
      // Weekend check
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      
      const baseRequests = isWeekend 
        ? Math.floor(Math.random() * 300) + 100
        : Math.floor(Math.random() * 500) + 200;
      
      return {
        date: formatDateTime(date),
        timestamp: date.getTime(), // Add timestamp for sorting
        requests: baseRequests,
        errors: Math.floor(Math.random() * 20),
        latency: Math.floor(Math.random() * 300) + 50
      };
    });
  }
  
  // Add anomaly detection (assuming this function exists elsewhere)
  const processedData = typeof detectAnomalies === 'function' 
    ? detectAnomalies(usageData) 
    : usageData;
  
  // Generate previous period data for comparison
  let prevPeriodData;
  
  if (is24hView) {
    const now = new Date();
    
    // Generate previous 24h data
    prevPeriodData = Array.from({ length: 24 }, (_, i) => {
      // Start from (now - 48h) and add i hours to get yesterday's equivalent hours
      const hourOffset = i - 47; // Goes from -47 to -24
      const hour = new Date(now.getTime() + (hourOffset * 3600000));
      
      // Business hour check
      const isBusinessHour = hour.getHours() >= 9 && hour.getHours() <= 18;
      
      return {
        date: formatDateTime(hour),
        timestamp: hour.getTime(),
        requests: isBusinessHour 
          ? Math.floor(Math.random() * 75) + 35
          : Math.floor(Math.random() * 25) + 8,
        errors: Math.floor(Math.random() * 8),
        latency: Math.floor(Math.random() * 320) + 45
      };
    });
  } else {
    // Calculate previous period based on the selected date range
    const periodLength = end.getTime() - start.getTime();
    const prevStart = new Date(start.getTime() - periodLength);
    const prevEnd = new Date(end.getTime() - periodLength);
    const prevDaysDiff = Math.ceil((prevEnd - prevStart) / (1000 * 60 * 60 * 24));
    
    prevPeriodData = Array.from({ length: prevDaysDiff }, (_, i) => {
      const date = new Date(prevStart.getTime() + (i * 86400000));
      
      // Weekend check
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      
      return {
        date: formatDateTime(date),
        timestamp: date.getTime(),
        requests: isWeekend 
          ? Math.floor(Math.random() * 280) + 90
          : Math.floor(Math.random() * 480) + 180,
        errors: Math.floor(Math.random() * 18),
        latency: Math.floor(Math.random() * 320) + 45
      };
    });
  }
  
  // Add anomalies if requested
  if (includeAnomalies) {
    // Add anomalies to current period
    const validDataPoints = usageData.filter(d => d.requests !== null);
    if (validDataPoints.length > 0) {
      const spikeIndex = Math.floor(Math.random() * validDataPoints.length);
      const spikePoint = usageData.indexOf(validDataPoints[spikeIndex]);
      usageData[spikePoint].requests = Math.floor(usageData[spikePoint].requests * 2.5);
      
      const errorIndex = Math.floor(Math.random() * validDataPoints.length);
      const errorPoint = usageData.indexOf(validDataPoints[errorIndex]);
      usageData[errorPoint].errors = Math.floor(usageData[errorPoint].errors * 5);
    }
  }

  return {
    usage: processedData,
    prevPeriodUsage: prevPeriodData,
    endpoints: [
      { endpoint: 'recipe', count: 2450, avgLatency: 142, trend: 5.2 },
      { endpoint: 'flavor', count: 1890, avgLatency: 178, trend: -2.1 },
      { endpoint: 'sustainability', count: 1560, avgLatency: 210, trend: 12.8 },
      { endpoint: 'dietrx', count: 1250, avgLatency: 165, trend: 3.7 },
      { endpoint: 'recipe2.0', count: 980, avgLatency: 132, trend: 1.2 },
      { endpoint: 'flavor2.0', count: 580, avgLatency: 112, trend: 1.0 },
    ],
    errors: [
      { code: '400', count: 45, description: 'Bad Request' },
      { code: '401', count: 28, description: 'Unauthorized' },
      { code: '404', count: 62, description: 'Not Found' },
      { code: '500', count: 15, description: 'Server Error' },
    ],
    latency: [
      { endpoint: 'recipe', minLatency: 120, maxLatency: 300, avgLatency: 180 },
      { endpoint: 'flavor', minLatency: 80, maxLatency: 220, avgLatency: 125 },
      { endpoint: 'sustain', minLatency: 150, maxLatency: 450, avgLatency: 240 },
      { endpoint: 'dietrx', minLatency: 110, maxLatency: 280, avgLatency: 165 },
      { endpoint: 'recipe2', minLatency: 90, maxLatency: 320, avgLatency: 185 },
      { endpoint: 'flavor2', minLatency: 200, maxLatency: 400, avgLatency: 300 }
    ],
    performanceMetrics: [
      { metric: 'Response Time', value: 187, maxValue: 500 },
      { metric: 'Success Rate', value: 98.7, maxValue: 100 },
      { metric: 'CPU Usage', value: 42, maxValue: 100 },
      { metric: 'Memory Usage', value: 68, maxValue: 100 },
      { metric: 'Cache Hit Rate', value: 76, maxValue: 100 },
    ]
  };
};

export default function AnalyticsDashboard() {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [timeRange, setTimeRange] = useState('7d');
  const [data, setData] = useState(null);
  const [startDate, setStartDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() - 7);
    return date;
  });
  const [endDate, setEndDate] = useState(new Date());
  const [showComparison, setShowComparison] = useState(false);
  const [selectedTheme, setSelectedTheme] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEndpoints, setFilterEndpoints] = useState([]);
  const [visibleCharts, setVisibleCharts] = useState({
    usage: true,
    endpoints: true,
    errors: true,
    latency: true,
    performance: true
  });
  const [includeAnomalies, setIncludeAnomalies] = useState(true);

  const themeColors = THEMES[selectedTheme];

  useEffect(() => {
    const now = new Date();
    switch(timeRange) {
      case '24h':
        setStartDate(new Date(now.getTime() - 86400000));
        setEndDate(now);
        break;
      case '7d':
        setStartDate(new Date(now.getTime() - 7 * 86400000));
        setEndDate(now);
        break;
      case '30d':
        setStartDate(new Date(now.getTime() - 30 * 86400000));
        setEndDate(now);
        break;
      // 'custom' case handled by date pickers
    }
  }, [timeRange]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1200));
      const newData = generateAnalyticsData(startDate, endDate, includeAnomalies);
      setData(newData);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [startDate, endDate, includeAnomalies]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const refreshData = async () => {
    setRefreshing(true);
    await loadData();
  };

  const handleExportData = () => {
    if (!data) return;
    
    // Convert data to CSV
    const csvContent = [
      'date,requests,errors,latency',
      ...data.usage.map(day => `${day.date},${day.requests},${day.errors},${day.latency}`)
    ].join('\n');
    
    // Create a download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `api-analytics-${startDate.toISOString().split('T')[0]}-to-${endDate.toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const parseCustomDate = (input) => {
    try {
      const parsed = parse(input, 'dd/MM/yy', new Date());
      return isValid(parsed) ? parsed : new Date();
    } catch {
      return new Date();
    }
  };

  // Calculate metrics
  const totalRequests = data?.usage.reduce((sum, day) => sum + day.requests, 0) || 0;
  const errorRate = data?.usage 
    ? (data.usage.reduce((sum, day) => sum + day.errors, 0) / totalRequests * 100).toFixed(1)
    : 0;
  const avgLatency = data?.usage 
    ? (data.usage.reduce((sum, day) => sum + day.latency, 0) / data.usage.length).toFixed(0)
    : 0;
    
  // Calculate previous period metrics for comparison
  const prevTotalRequests = data?.prevPeriodUsage?.reduce((sum, day) => sum + day.requests, 0) || 0;
  const requestsChange = totalRequests && prevTotalRequests 
    ? ((totalRequests - prevTotalRequests) / prevTotalRequests * 100).toFixed(1)
    : 0;

  // Filter endpoints based on search term
  const filteredEndpoints = data?.endpoints
    ? data.endpoints.filter(ep => 
        searchTerm ? ep.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) : true)
    : [];
    
  // Filter Latencies based on search term
  const filteredLatencies = data?.latency
    ? data.latency.filter(c => 
        searchTerm ? c.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) : true)
    : [];

  const toggleChart = (chartName) => {
    setVisibleCharts(prev => ({
      ...prev,
      [chartName]: !prev[chartName]
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className={`analytics-dashboard flex flex-col w-full h-full min-h-screen dark:bg-gray-900 bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] ${themeColors.background} dark:${themeColors.darkBackground}`}>
      <Navigation stay={true} />
      <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm pl-0 xl:pl-8 xl:pr-8 mx-4 lg:mx-20 my-24 lg:my-32 rounded-xl shadow-lg">
        <div className="container px-4 lg:px-6 py-8 lg:py-12 mx-auto">
        <MotionDiv initial="hidden" animate="visible" variants={containerVariants}>
            {/* Header Section */}
            <MotionDiv variants={itemVariants} className="mb-8">
              <div className="w-full">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
                  API Analytics Dashboard
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                  Insights into your API usage and performance metrics
                </p>
              </div>
            </MotionDiv>
            
            {/* Controls Section */}
            <MotionDiv variants={itemVariants} className="mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                  <Button 
                    color="light" 
                    size="sm"
                    className="bg-white dark:bg-gray-800 shadow-sm"
                    onClick={refreshData}
                    disabled={refreshing}
                  >
                    <FontAwesomeIcon icon={faSync} className={`mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                  
                  <Button 
                    color="light" 
                    size="sm"
                    className="bg-white dark:bg-gray-800 shadow-sm"
                    onClick={handleExportData}
                  >
                    <FontAwesomeIcon icon={faDownload} className="mr-2" />
                    Export
                  </Button>
                  
                  <Dropdown 
                    label={
                      <div className="flex items-center gap-2">
                        <FontAwesomeIcon icon={faPalette} />
                        <span className="hidden md:inline">Theme</span>
                      </div>
                    }
                    color="light"
                    size="sm"
                    className="bg-white dark:bg-gray-800 shadow-sm"
                  >
                    <Dropdown.Item onClick={() => setSelectedTheme('default')}>
                      Default
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setSelectedTheme('ocean')}>
                      Ocean
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setSelectedTheme('sunset')}>
                      Sunset
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setSelectedTheme('forest')}>
                      Forest
                    </Dropdown.Item>
                  </Dropdown>
                </div>
                
                {/* Time Controls - Both time range selector and date picker */}
                <div className="flex flex-col lg:flex-row justify-end items-end gap-4">
                  {/* Date Range Picker - Only when custom is selected */}
                  {timeRange === 'custom' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full lg:w-auto">
                      <div className="flex items-center gap-2 w-full relative group">
                        <div className="absolute left-3 z-30">
                          <CalendarIcon />
                        </div>
                        <DatePicker
                          selected={startDate}
                          onChange={(date) => {
                            const validDate = isValid(date) ? date : new Date();
                            setStartDate(validDate);
                            if (validDate > endDate) setEndDate(validDate);
                          }}
                          onChangeRaw={(e) => {
                            const parsed = parseCustomDate(e.target.value);
                            setStartDate(parsed);
                            if (parsed > endDate) setEndDate(parsed);
                          }}
                          dateFormat="dd/MM/yyyy"
                          selectsStart
                          startDate={startDate}
                          endDate={endDate}
                          maxDate={endDate}
                          className="w-full h-10 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm rounded-lg pl-10 pr-3 focus:ring-2 focus:ring-blue-300/50 dark:focus:ring-blue-600/30 border border-gray-200/80 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-md"
                          popperPlacement="bottom-start"
                          popperClassName="react-datepicker-popper animate-pop-in"
                          calendarClassName="shadow-2xl rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white dark:bg-gray-800 backdrop-blur-lg"
                          dayClassName={(date) => {
                            // Exact match check (same day, month, and year)
                            const isExactlySelected = isSameDay(date, startDate);
                            
                            // Check if date is in the currently displayed month on the calendar
                            const isDisplayedMonth = date.getMonth() === date.getMonth();
                            
                            // Precise in-range check (must be exact same day, month, and year)
                            const isInRange = (
                              isWithinInterval(date, { start: startDate, end: endDate }) && 
                              (
                                // Either exactly matches start date (same day, month, year)
                                (date.getDate() === startDate.getDate() && 
                                date.getMonth() === startDate.getMonth() && 
                                date.getFullYear() === startDate.getFullYear()) ||
                                // Or exactly matches end date (same day, month, year)
                                (date.getDate() === endDate.getDate() && 
                                date.getMonth() === endDate.getMonth() && 
                                date.getFullYear() === endDate.getFullYear()) ||
                                // Or is a day between start and end date in exact same month
                                (date.getMonth() === startDate.getMonth() && 
                                date.getFullYear() === startDate.getFullYear() && 
                                date > startDate && date < endDate) ||
                                (date.getMonth() === endDate.getMonth() && 
                                date.getFullYear() === endDate.getFullYear() && 
                                date > startDate && date < endDate)
                              )
                            );
                            
                            if (isExactlySelected) {
                              return "bg-blue-500 text-white hover:bg-blue-600 rounded-md";
                            } else if (isInRange) {
                              return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-md";
                            } else if (!isDisplayedMonth) {
                              return "text-gray-400 dark:text-gray-600";
                            }
                            return "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md";
                          }}
                          placeholderText="Start Date"
                          // Custom styles for calendar elements
                          calendarContainer={({ className, children }) => (
                            <div className={`${className} dark:text-white`}>{children}</div>
                          )}
                          weekDayClassName={() => "text-gray-500 dark:text-gray-400 font-medium"} 
                          monthClassName={() => "font-bold text-gray-800 dark:text-white"}
                          renderCustomHeader={({
                            date,
                            changeYear,
                            changeMonth,
                            decreaseMonth,
                            increaseMonth,
                            prevMonthButtonDisabled,
                            nextMonthButtonDisabled
                          }) => (
                            <div className="flex items-center justify-between px-2 py-2">
                              <button
                                onClick={decreaseMonth}
                                disabled={prevMonthButtonDisabled}
                                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50"
                                type="button"
                              >
                                <span className="sr-only">Previous Month</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                              </button>
                              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                                {format(date, "MMMM yyyy")}
                              </div>
                              <button
                                onClick={increaseMonth}
                                disabled={nextMonthButtonDisabled}
                                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50"
                                type="button"
                              >
                                <span className="sr-only">Next Month</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          )}
                        />
                      </div>
                      
                      <div className="flex items-center gap-2 w-full relative group">
                        <div className="absolute left-3 z-30">
                          <CalendarIcon />
                        </div>
                        <DatePicker
                          selected={endDate}
                          onChange={(date) => {
                            const validDate = isValid(date) ? date : new Date();
                            setEndDate(validDate);
                            if (validDate < startDate) setStartDate(validDate);
                          }}
                          onChangeRaw={(e) => {
                            const parsed = parseCustomDate(e.target.value);
                            setEndDate(parsed);
                            if (parsed < startDate) setStartDate(parsed);
                          }}
                          dateFormat="dd/MM/yyyy"
                          selectsEnd
                          startDate={startDate}
                          endDate={endDate}
                          minDate={startDate}
                          maxDate={new Date()}
                          className="w-full h-10 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm rounded-lg pl-10 pr-3 focus:ring-2 focus:ring-blue-300/50 dark:focus:ring-blue-600/30 border border-gray-200/80 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-md"
                          popperPlacement="bottom-start"
                          popperClassName="react-datepicker-popper animate-pop-in"
                          calendarClassName="shadow-2xl rounded-xl border border-gray-200/50 dark:border-gray-700/50 bg-white dark:bg-gray-800 backdrop-blur-lg"
                          dayClassName={(date) => {
                            // Exact match check (same day, month, and year)
                            const isExactlySelected = isSameDay(date, endDate);
                            
                            // Check if date is in the currently displayed month on the calendar
                            const isDisplayedMonth = date.getMonth() === date.getMonth();
                            
                            // Precise in-range check (must be exact same day, month, and year)
                            const isInRange = (
                              isWithinInterval(date, { start: startDate, end: endDate }) && 
                              (
                                // Either exactly matches start date (same day, month, year)
                                (date.getDate() === startDate.getDate() && 
                                date.getMonth() === startDate.getMonth() && 
                                date.getFullYear() === startDate.getFullYear()) ||
                                // Or exactly matches end date (same day, month, year)
                                (date.getDate() === endDate.getDate() && 
                                date.getMonth() === endDate.getMonth() && 
                                date.getFullYear() === endDate.getFullYear()) ||
                                // Or is a day between start and end date in exact same month
                                (date.getMonth() === startDate.getMonth() && 
                                date.getFullYear() === startDate.getFullYear() && 
                                date > startDate && date < endDate) ||
                                (date.getMonth() === endDate.getMonth() && 
                                date.getFullYear() === endDate.getFullYear() && 
                                date > startDate && date < endDate)
                              )
                            );
                            
                            // Future date check (disable future dates)
                            const isFuture = date > new Date();
                            
                            if (isExactlySelected) {
                              return "bg-blue-500 text-white hover:bg-blue-600 rounded-md";
                            } else if (isInRange) {
                              return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-md";
                            } else if (isFuture) {
                              return "text-gray-300 dark:text-gray-600 cursor-not-allowed";
                            } else if (!isDisplayedMonth) {
                              return "text-gray-400 dark:text-gray-600";
                            }
                            return "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md";
                          }}
                          placeholderText="End Date"
                          // Custom styles for calendar elements
                          calendarContainer={({ className, children }) => (
                            <div className={`${className} dark:text-white`}>{children}</div>
                          )}
                          weekDayClassName={() => "text-gray-500 dark:text-gray-400 font-medium"} 
                          monthClassName={() => "font-bold text-gray-800 dark:text-white"}
                          renderCustomHeader={({
                            date,
                            changeYear,
                            changeMonth,
                            decreaseMonth,
                            increaseMonth,
                            prevMonthButtonDisabled,
                            nextMonthButtonDisabled
                          }) => (
                            <div className="flex items-center justify-between px-2 py-2">
                              <button
                                onClick={decreaseMonth}
                                disabled={prevMonthButtonDisabled}
                                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50"
                                type="button"
                              >
                                <span className="sr-only">Previous Month</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                              </button>
                              <div className="text-lg font-semibold text-gray-900 dark:text-white">
                                {format(date, "MMMM yyyy")}
                              </div>
                              <button
                                onClick={increaseMonth}
                                disabled={nextMonthButtonDisabled}
                                className="p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50"
                                type="button"
                              >
                                <span className="sr-only">Next Month</span>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          )}
                        />
                      </div>
                    </div>
                  )}
                  
                  {/* Time Range Selector */}
                  <div className="w-full md:w-40">
                    <select
                      value={timeRange}
                      onChange={(e) => setTimeRange(e.target.value)}
                      className="w-full h-10 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-2 focus:ring-blue-300/50 dark:focus:ring-blue-600/30 pl-4 pr-8 py-2 border border-gray-200/80 dark:border-gray-700 transition-all duration-300 hover:border-blue-300 dark:hover:border-blue-600 shadow-sm hover:shadow-md appearance-none"
                    >
                      <option value="24h">Last 24h</option>
                      <option value="7d">Last 7d</option>
                      <option value="30d">Last 30d</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                </div>
              </div>
            </MotionDiv>

            {/* Chart Toggle Options */}
            <MotionDiv variants={itemVariants} className="mb-6">
              <div className="flex flex-wrap gap-3">
                <Button.Group>
                  {Object.entries(visibleCharts).map(([chart, isVisible]) => (
                    <Button 
                    key={chart}
                    color={isVisible ? "light" : "gray"} 
                    size="xs"
                    onClick={() => toggleChart(chart)}
                    className={`
                      ${isVisible 
                        ? "bg-blue-50 text-blue-600 border border-blue-200 font-medium dark:bg-gray-700 dark:text-white dark:border-gray-600" 
                        : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"}
                    `}
                  >
                    {chart.charAt(0).toUpperCase() + chart.slice(1)}
                  </Button>
                  ))}
                </Button.Group>
                
                <Button
                  color="light"
                  size="xs"
                  onClick={() => setShowComparison(!showComparison)}
                  className={showComparison ? "bg-white dark:bg-gray-700" : ""}
                >
                  {showComparison ? "Hide Comparison" : "Show Comparison"}
                </Button>
                
                <Button
                  color="light"
                  size="xs"
                  onClick={() => setIncludeAnomalies(!includeAnomalies)}
                  className={includeAnomalies ? "bg-white dark:bg-gray-700" : ""}
                >
                  {includeAnomalies ? "Normal View" : "Highlight Anomalies"}
                </Button>
              </div>
            </MotionDiv>

            {loading ? (
              <div className="h-96 flex items-center justify-center">
                <div className="text-center">
                  <Spinner aria-label="Loading analytics..." size="xl" />
                  <p className="mt-4 text-gray-500 dark:text-gray-400">Loading your analytics data...</p>
                </div>
              </div>
            ) : (
              <MotionDiv variants={containerVariants} className="space-y-8">
                <AnimatePresence mode="wait">
                  <MotionDiv 
                    variants={itemVariants} 
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    key="metrics"
                  >
                    <MetricCard
                      icon={faRocket}
                      title="Total Requests"
                      value={totalRequests.toLocaleString()}
                      trend={parseFloat(requestsChange)}
                      color={themeColors.primary}
                      previousValue={showComparison ? prevTotalRequests.toLocaleString() : null}
                    />
                    <MetricCard
                      icon={faChartLine}
                      title="Success Rate"
                      value={`${(100 - errorRate)}%`}
                      trend={2.1}
                      color={themeColors.secondary}
                      previousValue={showComparison ? "96.8%" : null}
                    />
                    <MetricCard
                      icon={faClock}
                      title="Avg. Latency"
                      value={`${avgLatency}ms`}
                      trend={-5.7}
                      color={themeColors.warning}
                      previousValue={showComparison ? "198ms" : null}
                    />
                  </MotionDiv>
                </AnimatePresence>

                {visibleCharts.usage && (
                  <AnimatePresence mode="wait">
                    <MotionDiv 
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      key="usage-chart"
                      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 md:p-6"
                    >
                      <div className="mb-4 flex flex-col md:flex-row justify-between items-start md:items-center">
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 md:mb-0">
                          API Usage Over Time
                        </h2>
                        {data?.usage.some(day => day.isAnomaly) && includeAnomalies && (
                          <div className="flex items-center text-amber-600 dark:text-amber-500 text-sm font-medium">
                            <FontAwesomeIcon icon={faExclamationTriangle} className="mr-2" />
                            Anomalies detected
                          </div>
                        )}
                      </div>
                        
                      <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart
                            data={data?.usage}
                            margin={{ top: 10, right: 30, left: 10, bottom: 0 }}
                          >
                            <defs>
                              <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={themeColors.primary} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={themeColors.primary} stopOpacity={0.1}/>
                              </linearGradient>
                              <linearGradient id="colorErrors" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={themeColors.error} stopOpacity={0.8}/>
                                <stop offset="95%" stopColor={themeColors.error} stopOpacity={0.1}/>
                              </linearGradient>
                              <radialGradient 
                                id="liveGlowGradient" 
                                cx="50%" 
                                cy="50%" 
                                r="50%" 
                                fx="50%" 
                                fy="50%"
                              >
                                <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.9" />
                                <stop offset="45%" stopColor="#FF3B30" stopOpacity="0.6" />
                                <stop offset="100%" stopColor="#FF3B30" stopOpacity="0" />
                              </radialGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" opacity={0.3} />
                            <XAxis 
                              dataKey="date" 
                              stroke="#94a3b8" 
                              tick={{ fill: '#94a3b8', fontSize: 12 }}
                              tickFormatter={(tick) => {
                                // For 24h view, the format is already "HH:MM"
                                if (tick.includes(':')) {
                                  // Convert 24-hour format to 12-hour format with AM/PM
                                  const [hours, minutes] = tick.split(':');
                                  const hour = parseInt(hours, 10);
                                  const ampm = hour >= 12 ? 'PM' : 'AM';
                                  const hour12 = hour % 12 || 12;
                                  return `${hour12}:${minutes} ${ampm}`;
                                } 
                                // For date formats like "Mon, 21 Mar" or "21 Mar", keep as is
                                else if (tick.includes(',') || tick.includes(' ')) {
                                  return tick;
                                } 
                                // Fallback for any other format - try to parse as date
                                else {
                                  try {
                                    const date = new Date(tick);
                                    if (!isNaN(date)) {
                                      return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear().toString().slice(-2)}`;
                                    }
                                  } catch (e) {
                                    // If parsing fails, return the original tick
                                  }
                                  return tick;
                                }
                              }} 
                            />
                            <YAxis 
                              stroke="#94a3b8" 
                              tick={{ fill: '#94a3b8', fontSize: 12 }}
                            />
                            <Tooltip content={<CustomTooltip />} />
                            <Area 
                              type="monotone" 
                              dataKey="requests" 
                              stroke={themeColors.primary} 
                              fillOpacity={1}
                              fill="url(#colorRequests)"
                              // Handle interactive dots when hovering
                              activeDot={({ cx, cy, payload }) => {
                                // Live point indicator (takes priority)
                                if (payload.isLive) {
                                  return (
                                    <g>
                                      <circle cx={cx} cy={cy} r={5} fill="#FF3B30" />
                                      <circle 
                                        cx={cx} 
                                        cy={cy} 
                                        r={9} 
                                        fill="transparent" 
                                        stroke="#FF3B30" 
                                        strokeWidth={2}
                                      />
                                      {/* Add subtle glow behind active dot */}
                                      <circle 
                                        cx={cx} 
                                        cy={cy} 
                                        r={7} 
                                        className="active-glow"
                                        fill="url(#liveGlowGradient)" 
                                      />
                                    </g>
                                  );
                                } 
                                // Anomaly indicator
                                else if (payload.isAnomaly && includeAnomalies) {
                                  return (
                                    <g>
                                      <circle cx={cx} cy={cy} r={5} fill={themeColors.primary} />
                                      <circle cx={cx} cy={cy} r={9} fill="transparent" stroke={themeColors.warning} strokeWidth={2} />
                                    </g>
                                  );
                                } 
                                // Standard dot
                                else {
                                  return <circle cx={cx} cy={cy} r={5} fill={themeColors.primary} />;
                                }
                              }}
                              // Static dots shown without interaction
                              dot={({ cx, cy, payload, index }) => {
                                // Only show the live indicator at the most recent valid data point in 24h view
                                const isLastValidPoint = timeRange === '24h' && 
                                                        payload.requests !== null && 
                                                        index === data.usage.findLastIndex(item => item.requests !== null);
                                
                                if (isLastValidPoint) {
                                  return (
                                    <g className="live-indicator">
                                      {/* Glow effect underneath */}
                                      <circle 
                                        cx={cx} 
                                        cy={cy} 
                                        r={6} 
                                        className="glow-effect"
                                        fill="url(#liveGlowGradient)" 
                                      />
                                      
                                      {/* Center dot */}
                                      <circle cx={cx} cy={cy} r={4} fill="#FF3B30" />
                                      
                                      {/* Pulse ring */}
                                      <circle 
                                        cx={cx} 
                                        cy={cy} 
                                        r={8} 
                                        fill="transparent" 
                                        stroke="#FF3B30" 
                                        strokeWidth={1.5}
                                        className="live-pulse"
                                      />
                                      
                                      {/* Outer ping ring */}
                                      <circle 
                                        cx={cx} 
                                        cy={cy} 
                                        r={12} 
                                        fill="transparent" 
                                        stroke="rgba(255, 59, 48, 0.8)"
                                        strokeWidth={1}
                                        strokeDasharray="2 2"
                                        className="live-ping"
                                      />
                                      
                                      {/* Extra outer ring for enhanced effect */}
                                      <circle 
                                        cx={cx} 
                                        cy={cy} 
                                        r={16} 
                                        fill="transparent" 
                                        stroke="rgba(255, 59, 48, 0.4)"
                                        strokeWidth={0.5}
                                        className="live-ping-outer"
                                      />
                                    </g>
                                  );
                                }
                                
                                // Don't show dots for other points
                                return null;
                              }}
                            />
                            <Area 
                              type="monotone" 
                              dataKey="errors" 
                              stroke={themeColors.error} 
                              fillOpacity={1}
                              fill="url(#colorErrors)" 
                            />
                            {showComparison && (
                              <Line
                                type="monotone"
                                data={data?.prevPeriodUsage}
                                dataKey="requests"
                                name="Previous Period"
                                stroke={themeColors.accent}
                                strokeDasharray="5 5"
                                dot={false}
                              />
                            )}
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </MotionDiv>
                  </AnimatePresence>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {visibleCharts.endpoints && (
                    <AnimatePresence mode="wait">
                      <MotionDiv 
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        key="endpoints-chart"
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 md:p-6"
                      >
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                          Top Endpoints
                        </h2>
                        <div className="h-72">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={filteredEndpoints}
                              layout="vertical"
                              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" opacity={0.3} />
                              <XAxis 
                                type="number" 
                                stroke="#94a3b8" 
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                              />
                              <YAxis 
                                dataKey="endpoint" 
                                type="category" 
                                width={80}
                                stroke="#94a3b8"
                                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                              />
                              <Tooltip 
                                content={<CustomTooltip />} 
                                cursor={{ fill: "var(--tooltip-cursor-light)" }}
                              />
                              <Bar 
                                dataKey="count" 
                                name="Requests" 
                                fill={themeColors.secondary} 
                                radius={[0, 4, 4, 0]} 
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </MotionDiv>
                    </AnimatePresence>
                  )}

                  {visibleCharts.errors && (
                    <AnimatePresence mode="wait">
                      <MotionDiv 
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        key="errors-chart"
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 md:p-6"
                      >
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
                          Error Distribution
                        </h2>
                        <div className="h-48 relative">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={data?.errors}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={80}
                                innerRadius={40}
                                dataKey="count"
                                nameKey="code"
                                label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
                                stroke="transparent"
                                 className="[&_.recharts-sector]:stroke-white dark:[&_.recharts-sector]:stroke-gray-800"
                              >
                                {data?.errors.map((entry, index) => (
                                  <Cell 
                                    key={`cell-${index}`} 
                                    fill={index === 0 ? themeColors.warning : colorScale(index / 5)}
                                    className="transition-transform duration-300 hover:scale-105 origin-center"
                                    strokeWidth={2}
                                    stroke={themeColors.primary}
                                    style={{
                                      transition: 'transform 0.3s, filter 0.3s',
                                      filter: 'none'
                                    }}
                                    onMouseEnter={(e) => {
                                      e.target.style.filter = 'brightness(1.1)';
                                      e.target.style.transform = 'scale(1.05)';
                                    }}
                                    onMouseLeave={(e) => {
                                      e.target.style.filter = 'none';
                                      e.target.style.transform = 'scale(1)';
                                    }}
                                  />
                                ))}
                              </Pie>
                              <Tooltip 
                                content={({ active, payload }) => {
                                  if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                      <div className="backdrop-blur-md bg-white/90 dark:bg-gray-700/95 p-3 rounded-lg shadow-xl border border-gray-200 dark:border-gray-600 transform transition-all">
                                        <div className="w-full h-1 rounded-full mb-2" style={{ 
                                          backgroundColor: payload[0].color,
                                          boxShadow: `0 0 8px ${payload[0].color}33`
                                        }}></div>
                                        <div className="space-y-2">
                                          <p className="font-bold text-gray-800 dark:text-gray-100">
                                            Error {data.code}
                                            <span className="font-normal text-gray-600 dark:text-gray-300">
                                              {' '}({data.description})
                                            </span>
                                          </p>
                                          <div className="pt-2 border-t border-gray-200/50 dark:border-gray-600">
                                            <p className="text-lg font-bold text-gray-800 dark:text-gray-100">
                                              {data.count}
                                              <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                                                {' '}occurrences
                                              </span>
                                            </p>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  }
                                  return null;
                                }} 
                              />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                        
                        {/* Enhanced legend with hover states */}
                        <div className="mt-5 grid grid-cols-2 gap-2">
                          {data?.errors.map((error, index) => (
                            <motion.div 
                              key={`legend-${index}`} 
                              className="flex items-center p-2 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all cursor-pointer"
                              whileHover={{ scale: 1.02 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div 
                                className="w-3 h-3 rounded-full mr-2 flex-shrink-0 shadow-sm" 
                                style={{ 
                                  backgroundColor: index === 0 ? themeColors.warning : colorScale(index / 5),
                                  boxShadow: `0 0 8px ${(index === 0 ? themeColors.warning : colorScale(index / 5))}40`
                                }}
                              />
                              <span className="text-sm text-gray-700 dark:text-gray-300 truncate">
                                {error.description}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </MotionDiv>
                    </AnimatePresence>
                  )}

                  {visibleCharts.latency && (
                    <AnimatePresence mode="wait">
                      <MotionDiv 
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        key="latency-chart"
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 md:p-6"
                      >
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                          APIs Latency
                        </h2>
                        <div className="h-72">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={filteredLatencies}
                              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" opacity={0.3} />
                              <XAxis 
                                dataKey="endpoint" 
                                stroke="#94a3b8" 
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                              />
                              <YAxis 
                                stroke="#94a3b8" 
                                tick={{ fill: '#94a3b8', fontSize: 12 }}
                                tickFormatter={(value) => `${value}ms`}
                                domain={[0, 500]}
                              />
                              <Tooltip 
                                content={({ active, payload }) => {
                                  if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                      <div className="bg-white dark:bg-slate-700 rounded-lg shadow-xl p-4 border border-gray-100 dark:border-slate-600">
                                        <p className="font-semibold text-gray-800 dark:text-gray-100 mb-2">
                                          {data.endpoint}
                                        </p>
                                        <div className="space-y-2">
                                          <div className="flex items-center gap-2 text-sm">
                                            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: themeColors.primary }} />
                                            <span className="text-gray-600 dark:text-gray-300">Minimum:</span>
                                            <span className="font-medium text-gray-800 dark:text-gray-100">
                                              {data.minLatency}ms
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-2 text-sm">
                                            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: themeColors.accent }} />
                                            <span className="text-gray-600 dark:text-gray-300">Maximum:</span>
                                            <span className="font-medium text-gray-800 dark:text-gray-100">
                                              {data.maxLatency}ms
                                            </span>
                                          </div>
                                          <div className="flex items-center gap-2 text-sm">
                                            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor:"#F59E0B" }} />
                                            <span className="text-gray-600 dark:text-gray-300">Average:</span>
                                            <span className="font-medium text-gray-800 dark:text-gray-100">
                                              {data.avgLatency}ms
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    );
                                  }
                                  return null;
                                }}
                                cursor={{ fill: "var(--tooltip-cursor-light)" }}
                              />
                              <Bar 
                                dataKey="minLatency" 
                                name="Minimum Latency"
                                fill={themeColors.primary}
                                radius={[4, 4, 0, 0]}
                              />
                              <Bar 
                                dataKey="maxLatency" 
                                name="Maximum Latency"
                                fill={themeColors.accent}
                                radius={[4, 4, 0, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                        
                        <div className="mt-2 flex items-center justify-center gap-4 text-sm">
                          <div className="flex items-center">
                          <span 
                              className="w-3 h-3 rounded-sm mr-2"
                              style={{ backgroundColor: themeColors.primary }}
                            ></span>
                          <span className="text-sm text-gray-700 dark:text-gray-300 truncate">Minimum Latency</span>
                          </div>
                          <div className="flex items-center">
                          <span 
                              className="w-3 h-3 rounded-sm mr-2"
                              style={{ backgroundColor: themeColors.accent }}
                            ></span>
                          <span className="text-sm text-gray-700 dark:text-gray-300 truncate">Maximum Latency</span>
                          </div>
                        </div>
                      </MotionDiv>
                    </AnimatePresence>
                  )}

                  {visibleCharts.performance && (
                    <AnimatePresence mode="wait">
                      <MotionDiv 
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        key="performance-chart"
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 md:p-6"
                      >
                        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-6">
                          Performance Metrics
                        </h2>
                        <div className="h-72">
                          <ResponsiveContainer width="100%" height="100%">
                            <RadarChart outerRadius={90} data={data?.performanceMetrics}>
                              <PolarGrid 
                                stroke="#e2e8f0" 
                                strokeOpacity={0.5}
                                className="dark:stroke-gray-600"
                              />
                              <PolarAngleAxis 
                                dataKey="metric" 
                                tick={{
                                  fill: '#7f8a99',
                                  fontSize: 12,
                                  className: 'dark:fill-gray-300'
                                }}
                              />
                              <PolarRadiusAxis 
                                angle={30} 
                                domain={[0, 'auto']}
                                tick={{
                                  fill: '#475569',
                                  fontSize: 10,
                                  className: 'dark:fill-gray-300'
                                }}
                                className="stroke-slate-300 dark:stroke-gray-500"
                              />
                              <Radar
                                name="Current"
                                dataKey="value"
                                stroke={themeColors.primary}
                                fill={themeColors.primary}
                                fillOpacity={0.3}
                                className="dark:fill-opacity-60"
                              />
                              <Tooltip 
                                content={({ active, payload }) => {
                                  if (active && payload && payload.length) {
                                    return (
                                      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
                                        <p className="font-semibold text-gray-800 dark:text-gray-200">
                                          {payload[0].payload.metric}
                                        </p>
                                        <div className="mt-2 text-sm">
                                          <p className="text-gray-600 dark:text-gray-300">
                                            Value: {payload[0].value}
                                          </p>
                                          <p className="text-gray-600 dark:text-gray-300">
                                            Max: {payload[0].payload.maxValue}
                                          </p>
                                        </div>
                                      </div>
                                    );
                                  }
                                  return null;
                                }}
                              />
                            </RadarChart>
                          </ResponsiveContainer>
                        </div>
                      </MotionDiv>
                    </AnimatePresence>
                  )}
                </div>
              </MotionDiv>
            )}
          </MotionDiv>
        </div>
      </div>
    </div>
  );
}

// Helper component for metric cards
function MetricCard({ icon, title, value, trend, color, previousValue }) {
  const trendColor = trend >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400';
  const trendIcon = trend >= 0 ? faArrowUp : faArrowDown;
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 md:p-6 transition-all duration-300 hover:shadow-xl relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="flex-grow">
          <div className="flex items-center gap-2 mb-2">
            <div 
              className="w-10 h-10 rounded-md flex items-center justify-center" 
              style={{ backgroundColor: `${color}20` }}
            >
              <FontAwesomeIcon icon={icon} style={{ color }} size="lg" />
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h3>
          </div>
          
          <div className="flex items-end gap-3">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            {trend !== 0 && (
              <div className={`flex items-center ${trendColor} text-sm font-medium`}>
                <FontAwesomeIcon icon={trendIcon} className="mr-1" />
                {Math.abs(trend)}%
              </div>
            )}
          </div>
          
          {previousValue && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Previous: {previousValue}
            </p>
          )}
        </div>
      </div>
      
      <div 
        className="absolute bottom-0 left-0 w-full h-1"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}