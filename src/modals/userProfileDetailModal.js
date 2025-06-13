import React, { useState } from "react";
import { Modal, Button, TextInput } from "flowbite-react";
import { 
  HiMail, 
  HiPhone, 
  HiCalendar, 
  HiIdentification, 
  HiLocationMarker, 
  HiAcademicCap,
  HiUserCircle,
  HiCog,
  HiExclamationCircle,
  HiPencilAlt,
  HiShieldCheck,
  HiLockClosed,
  HiExclamation
} from "react-icons/hi";

const UserProfileDetailModal = ({ 
  isOpen, 
  onClose, 
  selectedUser, 
  updateUserRole, 
  toggleUserStatus, 
  setIsDeleteModalOpen, 
  setIsUserModalOpen,
  getUserDisplayName,
  getUserInitial,
  getUserPlan,
  getUserTokens
}) => {
  const [activeSection, setActiveSection] = useState("userInfo");
  const [isEditingTokens, setIsEditingTokens] = useState(false);
  const [tokenValue, setTokenValue] = useState("");
  
  if (!selectedUser) return null;
  
  // Get role badge color with enhanced visual hierarchy
  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "SuperAdmin": return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"; // Golden for highest authority
      case "CRMAdmin": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"; // Elegant purple for high status
      case "APIManager": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"; // Clean professional blue
      case "SupportCoordinator": return "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300"; // Distinct professional teal
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-700/30 dark:text-gray-300";
    }
  };

  // Get user role from accessLevel
  const getUserRole = (user) => {
    if (user.accessLevel === 0) return "SuperAdmin";
    if (user.accessLevel === 1) return "CRMAdmin";
    if (user.accessLevel === 2) return "APIManager";
    if (user.accessLevel === 3) return "SupportCoordinator";
    return "User";
  };

  const handleTokenEditSave = () => {
    // Here you would implement the logic to save the token value
    console.log("Saving token value:", tokenValue);
    setIsEditingTokens(false);
  };

  const handleTokenEditStart = () => {
    setTokenValue(getUserTokens(selectedUser).toString());
    setIsEditingTokens(true);
  };
  
  return (
    <Modal
      show={isOpen}
      onClose={onClose}
      size="5xl"
      position="center"
      popup
      theme={{
        root: {
          base: "fixed top-0 right-0 left-0 z-50 h-modal h-screen overflow-y-auto overflow-x-hidden md:inset-0 md:h-full",
          show: {
            on: "flex bg-gray-900 bg-opacity-80 dark:bg-opacity-90 backdrop-blur-sm",
            off: "hidden"
          }
        },
        content: {
          base: "relative h-full w-full p-4 md:h-auto",
          inner: "relative rounded-xl bg-white shadow-2xl dark:bg-[#28292B] flex flex-col h-[600px] w-[1000px] max-w-7xl mx-auto"
        }
      }}
    >
      <Modal.Header className="px-6 pt-4 pb-3 border-b dark:border-gray-700 flex justify-between items-center" theme={{ close: { base: "ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white" } }}>
        <div className="flex items-center">
          <span className="text-xl font-semibold text-gray-900 dark:text-white">User Profile Details</span>
        </div>
      </Modal.Header>
      <Modal.Body className="p-0 overflow-hidden flex">
        <div className="flex h-full w-full">
          {/* Left sidebar */}
          <div className="w-72 bg-gray-100 dark:bg-[#1E1F21] overflow-y-auto border-r dark:border-gray-700">
            {/* Profile section */}
            <div className="flex flex-col items-center py-6 px-4 border-b dark:border-gray-700 relative">
              <div className="mb-3 relative">
                <div className="h-20 w-20 rounded-full overflow-hidden flex items-center justify-center bg-blue-500 text-white text-3xl font-bold">
                  {selectedUser.imageUrl ? (
                    <img
                      src={selectedUser.imageUrl}
                      alt={getUserDisplayName(selectedUser)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    getUserInitial(selectedUser).toUpperCase()
                  )}
                </div>
                
                {/* Badge for users with accessLevel < 4 with updated colors */}
                {selectedUser.accessLevel < 4 && (
                  <div className={`absolute bottom-0 right-0 h-6 w-6 rounded-full border-2 border-gray-100 dark:border-[#1E1F21] flex items-center justify-center ${
                    selectedUser.accessLevel === 0 ? "bg-amber-500" : // Golden for Super Admin
                    selectedUser.accessLevel === 1 ? "bg-purple-500" : // Purple for CRM Admin
                    selectedUser.accessLevel === 2 ? "bg-blue-500" : // Blue for API Manager
                    selectedUser.accessLevel === 3 ? "bg-teal-500" : "" // Teal for Support Coordinator
                  }`}>
                    <HiShieldCheck className="h-3.5 w-3.5 text-white" />
                  </div>
                )}
              </div>
              <h3 className="text-lg font-bold text-gray-800 dark:text-white text-center">
                {getUserDisplayName(selectedUser)}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center truncate max-w-full">
                {selectedUser.email}
              </p>
              
              {/* Role badge with updated color scheme */}
              <div className="mt-2">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(getUserRole(selectedUser))}`}>
                  {getUserRole(selectedUser)}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="py-4">
              <ul>
                <li>
                  <button
                    onClick={() => setActiveSection("userInfo")}
                    className={`flex items-center w-full px-4 py-3 text-left ${
                      activeSection === "userInfo"
                        ? "bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                    }`}
                  >
                    <HiUserCircle className="w-5 h-5 mr-3" />
                    <span className="font-medium">User Information</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveSection("management")}
                    className={`flex items-center w-full px-4 py-3 text-left ${
                      activeSection === "management"
                        ? "bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                    }`}
                  >
                    <HiCog className="w-5 h-5 mr-3" />
                    <span className="font-medium">Account Management</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveSection("accountAction")}
                    className={`flex items-center w-full px-4 py-3 text-left ${
                      activeSection === "accountAction"
                        ? "bg-blue-50 dark:bg-gray-800 text-blue-600 dark:text-blue-400"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-800"
                    }`}
                  >
                    <HiExclamation className="w-5 h-5 mr-3" />
                    <span className="font-medium">Account Actions</span>
                  </button>
                </li>
              </ul>
            </nav>

            {/* Activity Summary */}
            <div className="px-4 py-5 border-t dark:border-gray-700">
              <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-3">
                Activity Summary
              </h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Tokens</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-white">
                    {getUserTokens(selectedUser).toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Last Active</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-white">
                    {selectedUser.lastActive ? new Date(selectedUser.lastActive).toLocaleDateString() : "-"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Total API Calls</span>
                  <span className="text-sm font-medium text-gray-800 dark:text-white">
                    {selectedUser.apiCallCount || "-"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {/* User Information Section */}
            {activeSection === "userInfo" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">User Information</h2>
                
                {/* Account Information */}
                <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                  <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">ACCOUNT INFORMATION</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-blue-600 dark:text-blue-400 mt-0.5">
                        <HiIdentification className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">User ID</p>
                        <p className="text-sm text-gray-800 dark:text-white break-words max-w-full pr-4">
                          {selectedUser._id ? selectedUser._id : "N/A"}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-purple-600 dark:text-purple-400 mt-0.5">
                        <HiAcademicCap className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Subscription Plan</p>
                        <p className="text-sm text-gray-800 dark:text-white">
                          {getUserPlan(selectedUser)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5">
                        <HiCalendar className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Joined Date</p>
                        <p className="text-sm text-gray-800 dark:text-white">
                          {selectedUser.joiningDate ? new Date(selectedUser.joiningDate).toLocaleDateString() : "Not available"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-green-600 dark:text-green-400 mt-0.5">
                        <HiExclamationCircle className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                        <p className="text-sm text-gray-800 dark:text-white">
                          {selectedUser.verified ? "Verified" : "Not Verified"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                  <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">CONTACT</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-blue-600 dark:text-blue-400 mt-0.5">
                        <HiMail className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Email Address</p>
                        <p className="text-sm text-gray-800 dark:text-white">{selectedUser.email || "Not provided"}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-indigo-600 dark:text-indigo-400 mt-0.5">
                        <HiPhone className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                        <p className="text-sm text-gray-800 dark:text-white">
                          {selectedUser.phone || "Not provided"}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 text-red-600 dark:text-red-400 mt-0.5">
                        <HiLocationMarker className="h-5 w-5" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                        <p className="text-sm text-gray-800 dark:text-white">
                          {selectedUser.location || "Not provided"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Management Section */}
            {activeSection === "management" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Account Management</h2>
                
                {/* User Role Management with updated colors - SuperAdmin removed */}
                <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                  <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">USER ROLE</h4>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {/* CRM Admin */}
                    <div 
                      onClick={() => updateUserRole(selectedUser._id, "crm")}
                      className={`rounded-lg border p-3 cursor-pointer transition-all ${
                        selectedUser.accessLevel === 1 
                          ? 'bg-purple-100 dark:bg-purple-900/40 border-purple-300 dark:border-purple-700 ring-2 ring-purple-400 dark:ring-purple-600' 
                          : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-gray-700 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 ${
                          selectedUser.accessLevel === 1 
                            ? 'bg-purple-200 dark:bg-purple-900/60 text-purple-600 dark:text-purple-400' 
                            : 'bg-purple-50 dark:bg-purple-900/20 text-purple-500 dark:text-purple-400'
                        }`}>
                          <HiShieldCheck className="h-5 w-5" />
                        </div>
                        <span className={`text-sm font-medium ${
                          selectedUser.accessLevel === 1 
                            ? 'text-purple-800 dark:text-purple-300' 
                            : 'text-gray-800 dark:text-gray-200'
                        }`}>CRM Admin</span>
                      </div>
                    </div>
                    
                    {/* API Manager */}
                    <div 
                      onClick={() => updateUserRole(selectedUser._id, "api")}
                      className={`rounded-lg border p-3 cursor-pointer transition-all ${
                        selectedUser.accessLevel === 2 
                          ? 'bg-blue-100 dark:bg-blue-900/40 border-blue-300 dark:border-blue-700 ring-2 ring-blue-400 dark:ring-blue-600' 
                          : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20'
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 ${
                          selectedUser.accessLevel === 2 
                            ? 'bg-blue-200 dark:bg-blue-900/60 text-blue-600 dark:text-blue-400' 
                            : 'bg-blue-50 dark:bg-blue-900/20 text-blue-500 dark:text-blue-400'
                        }`}>
                          <HiShieldCheck className="h-5 w-5" />
                        </div>
                        <span className={`text-sm font-medium ${
                          selectedUser.accessLevel === 2 
                            ? 'text-blue-800 dark:text-blue-300' 
                            : 'text-gray-800 dark:text-gray-200'
                        }`}>API Manager</span>
                      </div>
                    </div>
                    
                    {/* Support Coordinator */}
                    <div 
                      onClick={() => updateUserRole(selectedUser._id, "moderator")}
                      className={`rounded-lg border p-3 cursor-pointer transition-all ${
                        selectedUser.accessLevel === 3 
                          ? 'bg-teal-100 dark:bg-teal-900/40 border-teal-300 dark:border-teal-700 ring-2 ring-teal-400 dark:ring-teal-600' 
                          : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-gray-700 hover:bg-teal-50 dark:hover:bg-teal-900/20'
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 ${
                          selectedUser.accessLevel === 3 
                            ? 'bg-teal-200 dark:bg-teal-900/60 text-teal-600 dark:text-teal-400' 
                            : 'bg-teal-50 dark:bg-teal-900/20 text-teal-500 dark:text-teal-400'
                        }`}>
                          <HiShieldCheck className="h-5 w-5" />
                        </div>
                        <span className={`text-sm font-medium ${
                          selectedUser.accessLevel === 3 
                            ? 'text-teal-800 dark:text-teal-300' 
                            : 'text-gray-800 dark:text-gray-200'
                        }`}>Support Coordinator</span>
                      </div>
                    </div>
                    
                    {/* Regular User */}
                    <div 
                      onClick={() => updateUserRole(selectedUser._id, "user")}
                      className={`rounded-lg border p-3 cursor-pointer transition-all ${
                        selectedUser.accessLevel === 4 || selectedUser.accessLevel === undefined 
                          ? 'bg-gray-100 dark:bg-gray-800/60 border-gray-300 dark:border-gray-600 ring-2 ring-gray-400 dark:ring-gray-500' 
                          : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 ${
                          selectedUser.accessLevel === 4 || selectedUser.accessLevel === undefined 
                            ? 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400' 
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                        }`}>
                          <HiUserCircle className="h-5 w-5" />
                        </div>
                        <span className={`text-sm font-medium ${
                          selectedUser.accessLevel === 4 || selectedUser.accessLevel === undefined 
                            ? 'text-gray-800 dark:text-gray-200' 
                            : 'text-gray-600 dark:text-gray-400'
                        }`}>Regular User</span>
                      </div>
                    </div>
                    
                    {/* Educational Account */}
                    <div 
                      onClick={() => updateUserRole(selectedUser._id, "educational")}
                      className={`rounded-lg border p-3 cursor-pointer transition-all ${
                        selectedUser.educationalAccount 
                          ? 'bg-indigo-100 dark:bg-indigo-900/40 border-indigo-300 dark:border-indigo-700 ring-2 ring-indigo-400 dark:ring-indigo-600' 
                          : 'bg-white dark:bg-[#161616] border-gray-200 dark:border-gray-700 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center mb-2 ${
                          selectedUser.educationalAccount 
                            ? 'bg-indigo-200 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400' 
                            : 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-500 dark:text-indigo-400'
                        }`}>
                          <HiAcademicCap className="h-5 w-5" />
                        </div>
                        <span className={`text-sm font-medium ${
                          selectedUser.educationalAccount 
                            ? 'text-indigo-800 dark:text-indigo-300' 
                            : 'text-gray-800 dark:text-gray-200'
                        }`}>Educational</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Token Management */}
                <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                  <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">TOKEN MANAGEMENT</h4>
                  <div className="flex flex-col space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 dark:text-gray-300">Current Token Balance:</p>
                      
                      {isEditingTokens ? (
                        <div className="flex items-center gap-2">
                          <TextInput 
                            type="number" 
                            value={tokenValue}
                            onChange={(e) => setTokenValue(e.target.value)}
                            className="w-32"
                          />
                          <Button 
                            color="success"
                            size="xs"
                            onClick={handleTokenEditSave}
                            className="bg-green-600 hover:bg-green-700 text-white"
                          >
                            Save
                          </Button>
                          <Button 
                            color="failure"
                            size="xs"
                            onClick={() => setIsEditingTokens(false)}
                            className="bg-red-600 hover:bg-red-700 text-white"
                          >
                            Cancel
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-gray-800 dark:text-white">
                            {getUserTokens(selectedUser).toLocaleString()}
                          </span>
                          <button
                            onClick={handleTokenEditStart}
                            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                          >
                            <HiPencilAlt className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Account Action Section - Moved from Management section */}
            {activeSection === "accountAction" && (
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Account Actions</h2>
                
                {/* Account Actions */}
                <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                  <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">ACCOUNT STATUS ACTIONS</h4>
                  <div className="flex flex-wrap gap-3">
                    {!selectedUser.verified && (
                      <Button 
                        color="green"
                        size="sm"
                        pill
                        className="bg-green-600 hover:bg-green-700 border-none text-white"
                        onClick={() => toggleUserStatus(selectedUser._id, selectedUser.verified, {stopPropagation: () => {}})}
                      >
                        <span className="flex items-center">
                          Verify User
                        </span>
                      </Button>
                    )}
                    
                    <Button 
                      color={selectedUser.verified ? "dark" : "success"}
                      size="sm"
                      pill
                      className={`${selectedUser.verified ? 'bg-gray-700 hover:bg-gray-800' : 'bg-green-600 hover:bg-green-700'} border-none text-white`}
                      onClick={() => toggleUserStatus(selectedUser._id, selectedUser.verified, {stopPropagation: () => {}})}
                    >
                      <span className="flex items-center">
                        {selectedUser.verified ? "Disable" : "Enable"} Account
                      </span>
                    </Button>
                    
                    <Button 
                      color="yellow"
                      size="sm"
                      pill
                      className="bg-yellow-600 hover:bg-yellow-700 border-none text-white"
                    >
                      <span className="flex items-center">
                        Block Account
                      </span>
                    </Button>
                    
                    <Button 
                      color="failure"
                      size="sm"
                      pill
                      className="bg-red-600 hover:bg-red-700 border-none text-white"
                      onClick={() => {
                        setIsUserModalOpen(false);
                        setIsDeleteModalOpen(true);
                      }}
                    >
                      <span className="flex items-center">
                        Delete Account
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default UserProfileDetailModal; 