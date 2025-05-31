import React, { useState, useEffect } from "react";
import recipeDB_logo from "../assets/recipeDB_logo-removebg-preview.png";
import flavorDB_logo from "../assets/flavorDB_logo-removebg-preview.png";
import sustainableDB_logo from "../assets/sustainableDB_logo.png";
import dietRx_logo from "../assets/dietRx_logo.png";



const ApiCatalog = ({ apis, metricsStatus }) => {
    const [selectedApi, setSelectedApi] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [sortField, setSortField] = useState("usage");
    const [sortOrder, setSortOrder] = useState("desc");
    const [usageFilter, setUsageFilter] = useState("all");
    const [enrichedApis, setEnrichedApis] = useState([]);

    useEffect(() => {
    if (!apis || !metricsStatus) return;

    const targetUsageMap = {};
    (metricsStatus.proxy?.allTargets || []).forEach(({ target, count }) => {
        targetUsageMap[target] = count;
    });

    const endpointList = metricsStatus.allEndpoints || [];

    const getApiTypeFromEndpoint = (endpoint) => {
        if (endpoint.includes("/recipe2-api")) return "RecipeDB";
        if (endpoint.includes("/api/")) return "FlavorDB";
        return null;
    };

    const groupedSubApis = {};
    endpointList.forEach(({ endpoint, count, avgResponseTime, errorCount }) => {
        const apiType = getApiTypeFromEndpoint(endpoint);
        if (!apiType) return;

        if (!groupedSubApis[apiType]) groupedSubApis[apiType] = [];

        groupedSubApis[apiType].push({
            _id: endpoint,
            name: endpoint.split(" ").pop(),
            url: endpoint,
            usage: count,
            avgResponseTime,
            errorCount
        });
    });

    const enriched = apis.map((api) => {
        const name = api.name;
        const target =
            name === "RecipeDB" ? "recipe2-api"
            : name === "FlavorDB" ? "api"
            : null;

        return {
            ...api,
            usage: targetUsageMap[target] || 0,
            subapis: groupedSubApis[name] || []
        };
    });

    setEnrichedApis(enriched);
}, [apis, metricsStatus]);


    const apiLogos = {
        RecipeDB: recipeDB_logo,
        FlavorDB: flavorDB_logo,
        SustainableFoodDB: sustainableDB_logo,
        dietRx : dietRx_logo
    };

    const handleApiClick = (api) => setSelectedApi(api);
    const handleBack = () => {
        setSelectedApi(null);
        setSearchTerm("");
        setSortField("usage");
        setSortOrder("desc");
        setUsageFilter("all");
    };

    const getSortValue = (item, field) => {
        if (field === "name") return item.name?.toLowerCase() || "";
        if (field === "usage") return Number(item.usage || 0);
        return item[field];
    };

    
    const filterAndSort = (items) => {
        return items
            .filter((item) => {
                const matchesSearch =
                    !searchTerm ||
                    item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    item.description?.toLowerCase()?.includes(searchTerm.toLowerCase()) ||
                    item.url?.toLowerCase()?.includes(searchTerm.toLowerCase());
                const usage = item.usage || 0;
                const matchesUsage =
                    usageFilter === "all" ||
                    (usageFilter === "high" && usage >= 1000) ||
                    (usageFilter === "medium" && usage < 1000 && usage >= 100) ||
                    (usageFilter === "low" && usage < 100);
                return matchesSearch && matchesUsage;
            })
            .sort((a, b) => {
                let valA = getSortValue(a, sortField);
                let valB = getSortValue(b, sortField);

                if (valA === undefined || valA === null) valA = "";
                if (valB === undefined || valB === null) valB = "";

                if (sortField === "usage") {
                    return sortOrder === "asc" ? valA - valB : valB - valA;
                }
                if (typeof valA === "string" && typeof valB === "string") {
                    return sortOrder === "asc"
                        ? valA.localeCompare(valB)
                        : valB.localeCompare(valA);
                }
                return 0;
            });
    };



    const renderSubApisTable = () => {
        if (!selectedApi || !selectedApi.subapis) return null;

        const filteredSubApis = filterAndSort(selectedApi.subapis);

        return (
            <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">
                        Sub-APIs for {selectedApi.name}
                    </h3>
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-1 px-4 py-2 rounded-md bg-blue-500 hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold shadow transition-colors"
                    >
                        <span aria-hidden="true" className="mr-1">←</span>
                        <span>Back to all APIs</span>
                    </button>
                </div>

                <div className="flex flex-wrap items-center gap-4 mb-4">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search sub-APIs..."
                        className="px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1E1F21] text-gray-800 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                    />
                    {/* <select
                        value={usageFilter}
                        onChange={(e) => setUsageFilter(e.target.value)}
                        className="px-7 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1E1F21] text-gray-800 dark:text-white"
                    >
                        <option value="all">All Usage</option>
                        <option value="high">High Usage (&ge; 1000)</option>
                        <option value="medium">Medium Usage (100-999)</option>
                        <option value="low">Low Usage (&lt; 100)</option>
                    </select> */}
                    <select
                        value={sortField}
                        onChange={(e) => setSortField(e.target.value)}
                        className="px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1E1F21] text-gray-800 dark:text-white"
                    >
                        <option value="usage">Sort by Usage</option>
                        <option value="name">Sort by Name</option>
                    </select>
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="px-7 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1E1F21] text-gray-800 dark:text-white"
                    >
                        <option value="desc">Descending</option>
                        <option value="asc">Ascending</option>
                    </select>
                </div>

                <div className="bg-white dark:bg-[#28292B] rounded-lg shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 dark:bg-[#1E1F21] border-b border-gray-200 dark:border-gray-700 text-left">
                                    {["name", "url", "usage"].map((field) => (
                                        <th
                                            key={field}
                                            onClick={() => {
                                                if (sortField === field) {
                                                    setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                                                } else {
                                                    setSortField(field);
                                                    setSortOrder("asc");
                                                }
                                            }}
                                            className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider cursor-pointer hover:underline"
                                        >
                                            {field === "name"
                                                ? "Name"
                                                : field === "url"
                                                    ? "Endpoint"
                                                    : "Usage"}{" "}
                                            {sortField === field ? (sortOrder === "asc" ? "↑" : "↓") : ""}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                {filteredSubApis.length > 0 ? (
                                    filteredSubApis.map((subapi) => (
                                        <tr
                                            key={subapi._id}
                                            className="hover:bg-gray-50 dark:hover:bg-[#212224] transition-colors"
                                        >
                                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                                                {subapi.name}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                                                {subapi.url}
                                            </td>
                                            <td className="px-4 py-3 text-sm text-blue-500 font-semibold">
                                                {subapi.usage} calls
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="3" className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                                            No sub-APIs found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };


    // const filteredApis = filterAndSort((apis || []).filter(api => api.name !== "RecipeDB1"));
    const filteredApis = filterAndSort(
    (enrichedApis || [])
        .filter(api => api.name === "RecipeDB" || api.name === "FlavorDB")
        .sort((a, b) => {
            const order = ["RecipeDB", "FlavorDB"];
            return order.indexOf(a.name) - order.indexOf(b.name);
        })
);
    

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-6">API Catalog</h2>
            {!selectedApi ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 lg:mt-12">
                    {filteredApis.map((api) => (
                        <div
                            key={api._id}
                            className="flex flex-col items-center rounded-2xl shadow hover:shadow-lg border border-gray-200 dark:border-gray-700 p-4 max-w-xs w-full mx-auto transition duration-300 ease-in-out"
                            onClick={() => handleApiClick(api)}
                            style={{ backgroundColor: "#161616", cursor: "pointer" }}
                        >
                            <div className="w-24 h-24 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-xl mb-4 overflow-hidden">
                                <img
                                    src={apiLogos[api.name]}
                                    alt={api.name}
                                    className="max-h-20 max-w-20 object-contain"
                                />

                            </div>
                            <h3 className="text-base font-semibold text-gray-900 dark:text-white text-center">{api.name}</h3>
                            <p className="text-blue-500 dark:text-blue-400 text-xs mt-3 font-semibold text-center">
                                Usage: {api.usage} calls
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                renderSubApisTable()
            )}
        </div>
    );
};

export default ApiCatalog;
