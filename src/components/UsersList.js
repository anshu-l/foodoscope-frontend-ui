import React, { useState, useEffect } from "react";
import { Spinner, Modal, Button, Tooltip } from "flowbite-react";
import { useAuth } from "../context/AuthContext";
import axios from "../api/axios";
import { 
  HiSearch, 
  HiOutlineFilter, 
  HiOutlineRefresh, 
  HiOutlinePencil, 
  HiOutlineTrash, 
  HiOutlineBan,
  HiX, 
  HiCheck,
  HiOutlineDotsVertical,
  HiMail,
  HiPhone,
  HiCalendar,
  HiIdentification,
  HiLocationMarker,
  HiOutlineExclamation,
  HiAcademicCap,
  HiShieldCheck
} from "react-icons/hi";

const UsersList = ({ usersList, currentPage, setCurrentPage, handleUpdates, highlightedUser }) => {
  const { getToken } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState("desc");
  const [showFilters, setShowFilters] = useState(false);
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Filter and sort users
  const filteredUsers = usersList.filter((user) => {
    // Search filter
    const matchesSearch = 
      !searchTerm ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Role filter
    const matchesRole = 
      roleFilter === "all" || 
      (roleFilter === "admin" && user.isAdmin) ||
      (roleFilter === "moderator" && user.isModerator) ||
      (roleFilter === "user" && !user.isAdmin && !user.isModerator);
    
    // Plan filter
    const matchesPlan = 
      statusFilter === "all" || 
      (statusFilter === "trial" && user.plan === "trial") ||
      (statusFilter === "developer" && user.plan === "developer") ||
      (statusFilter === "enterprise" && user.plan === "enterprise") ||
      (statusFilter === "educational" && (user.educationalAccount || user.plan === "educational"));
    
    return matchesSearch && matchesRole && matchesPlan;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let valA, valB;

    // Handle name sorting specifically
    if (sortField === "name") {
      // For name sorting, prioritize the name field but fallback to email
      valA = a.name ? a.name.toLowerCase() : (a.email ? a.email.split('@')[0].toLowerCase() : '');
      valB = b.name ? b.name.toLowerCase() : (b.email ? b.email.split('@')[0].toLowerCase() : '');
    }
    // Handle email sorting with case insensitivity
    else if (sortField === "email") {
      valA = (a.email || "").toLowerCase();
      valB = (b.email || "").toLowerCase();
    }
    // Handle tokens sorting as numbers
    else if (sortField === "tokens") {
      valA = Number(a.tokens || 0);
      valB = Number(b.tokens || 0);
    }
    // Handle role sorting with case insensitivity
    else if (sortField === "role") {
      const getRoleValue = (user) => {
        if (user.isAdmin) return "admin";
        if (user.isModerator) return "moderator";
        return "user";
      };
      valA = getRoleValue(a);
      valB = getRoleValue(b);
    }
    // Default case: use the field directly
    else {
      valA = a[sortField];
      valB = b[sortField];
      // Convert string values to lowercase for case-insensitive comparison
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
    }

    // Handle null/undefined values
    if (valA === undefined || valA === null) valA = '';
    if (valB === undefined || valB === null) valB = '';

    if (valA < valB) return sortDirection === "asc" ? -1 : 1;
    if (valA > valB) return sortDirection === "asc" ? 1 : -1;
    return 0;
  });

  // Handle sort change
  const handleSort = (field) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Pagination
  const itemsPerPage = 10; // Increased from 8 to 10 for the table view
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  
  // If current page is greater than total pages, reset to page 1 or last page
  useEffect(() => {
    if (filteredUsers.length > 0 && currentPage > Math.max(1, totalPages)) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [filteredUsers.length, totalPages, currentPage, setCurrentPage]);
  
  const paginatedUsers = sortedUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Effect to scroll to highlighted user
  useEffect(() => {
    if (highlightedUser) {
      // Find if the highlighted user is in the current page
      const userIndex = paginatedUsers.findIndex(user => user._id === highlightedUser._id);
      
      if (userIndex === -1) {
        // User not found on this page, find what page they should be on
        const allUserIndex = sortedUsers.findIndex(user => user._id === highlightedUser._id);
        if (allUserIndex !== -1) {
          const targetPage = Math.floor(allUserIndex / itemsPerPage) + 1;
          setCurrentPage(targetPage);
          
          // Also set search term if available
          if (highlightedUser.name || highlightedUser.email) {
            setSearchTerm(highlightedUser.name || highlightedUser.email);
          }
        }
      }
    }
  }, [highlightedUser, paginatedUsers, sortedUsers, itemsPerPage, setCurrentPage]);

  // Open user detail modal
  const openUserModal = (user) => {
    setSelectedUser(user);
    setIsUserModalOpen(true);
  };

  // Open delete confirmation modal
  const openDeleteModal = (user, e) => {
    e.stopPropagation(); // Prevent opening the user modal
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  // Handle user deletion
  const handleDeleteUser = async () => {
    if (!selectedUser) return;
    
    setIsLoading(true);
    try {
        const token = await getToken();
      await axios.delete(`/users/${selectedUser._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setToastMessage("User deleted successfully");
      setShowToast(true);
      setIsDeleteModalOpen(false);
      handleUpdates();
    } catch (error) {
      console.error("Failed to delete user:", error);
      setToastMessage("Failed to delete user");
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle user active status
  const toggleUserStatus = async (userId, isVerified, e) => {
    e.stopPropagation(); // Prevent opening the user modal
    
    try {
      const token = await getToken();
      await axios.put(
        `/users/${userId}`,
        { verified: !isVerified },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setToastMessage(`User ${isVerified ? "disabled" : "enabled"} successfully`);
      setShowToast(true);
      handleUpdates();
    } catch (error) {
      console.error("Failed to update user status:", error);
      setToastMessage("Failed to update user status");
      setShowToast(true);
    }
  };

  // Utility function to update user role
  const updateUserRole = async (userId, role) => {
    try {
      const token = await getToken();
      const roleUpdate = {};
      
      if (role === "admin") {
        roleUpdate.isAdmin = true;
        roleUpdate.isModerator = false;
      } else if (role === "moderator") {
        roleUpdate.isAdmin = false;
        roleUpdate.isModerator = true;
      } else {
        roleUpdate.isAdmin = false;
        roleUpdate.isModerator = false;
      }
      
      await axios.put(
        `/users/${userId}`,
        roleUpdate,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setToastMessage(`User role updated to ${role} successfully`);
      setShowToast(true);
      setIsUserModalOpen(false);
      handleUpdates();
    } catch (error) {
      console.error("Failed to update user role:", error);
      setToastMessage("Failed to update user role");
      setShowToast(true);
    }
  };

  // Get user role badge color
  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "admin": return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300";
      case "moderator": return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300";
      case "educational": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-700/30 dark:text-gray-300";
    }
  };

  // Get user plan badge color
  const getPlanBadgeColor = (plan) => {
    switch (plan) {
      case "Enterprise": return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300";
      case "Pro": return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300";
      case "Educational": return "bg-amber-100 text-amber-800 dark:bg-amber-900/20 dark:text-amber-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-700/30 dark:text-gray-300";
    }
  };

  // Get verification badge
  const getVerificationBadge = (user) => {
    if (user.verified) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
          <HiShieldCheck className="w-3 h-3 mr-1" /> Verified
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300">
        Pending
      </span>
    );
  };

  // Get user plan (updated to use the API's plan field)
  const getUserPlan = (user) => {
    if (user.educationalAccount) return "Educational";
    return user.plan ? (user.plan === "trial" ? "Trial" : user.plan.charAt(0).toUpperCase() + user.plan.slice(1)) : "Free";
  };

  // Get user tokens (using the API's tokens field)
  const getUserTokens = (user) => {
    return user.tokens || 0;
  };
  
  // Get user display name and initial
  const getUserInitial = (user) => {
    if (user.name) {
      return user.name.charAt(0);
    }
    return user.email?.charAt(0) || '?';
  };
  
  const getUserDisplayName = (user) => {
    return user.name || user.email?.split('@')[0] || 'Unknown';
  };

  return (
    <div className="space-y-5">
      {/* Header section */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">Users Management</h1>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              setSearchTerm("");
              setRoleFilter("all");
              setStatusFilter("all");
              setSortField("createdAt");
              setSortDirection("desc");
              setCurrentPage(1);
              handleUpdates();
            }}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-[#161616] dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-all cursor-pointer"
            title="Refresh user list"
          >
            <HiOutlineRefresh className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`p-2 rounded-lg transition-all ${showFilters ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400' : 'bg-gray-100 hover:bg-gray-200 dark:bg-[#161616] dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300'}`}
            title="Show filters"
          >
            <HiOutlineFilter className="w-5 h-5" />
          </button>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <HiSearch className="h-5 w-5 text-gray-400" style={{ zIndex: 5 }} />
            </div>
            <input
              type="text"
              placeholder="Search users..."
              className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161616] text-gray-800 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute inset-y-0 right-0 flex items-center pr-3"
                title="Clear search"
              >
                <HiX className="h-4 w-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white dark:bg-[#28292B] rounded-lg shadow-sm p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161616] text-gray-800 dark:text-white py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="all">All Roles</option>
              <option value="user">User</option>
              <option value="moderator">Moderator</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Plan</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161616] text-gray-800 dark:text-white py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="all">All Plans</option>
              <option value="trial">Trial</option>
              <option value="developer">Developer</option>
              <option value="enterprise">Enterprise</option>
              <option value="educational">Educational</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sort By</label>
            <select
              value={sortField}
              onChange={(e) => handleSort(e.target.value)}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161616] text-gray-800 dark:text-white py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="createdAt">Date Created</option>
              <option value="name">Name</option>
              <option value="email">Email</option>
              <option value="tokens">Tokens</option>
              <option value="role">Role</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Order</label>
            <select
              value={sortDirection}
              onChange={(e) => setSortDirection(e.target.value)}
              className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#161616] text-gray-800 dark:text-white py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-white dark:bg-[#28292B] rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 dark:bg-[#1E1F21] border-b border-gray-200 dark:border-gray-700 text-left">
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Verification</th>
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Plan</th>
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tokens</th>
                <th className="px-4 py-3 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredUsers.length > 0 ? (
                paginatedUsers.length > 0 ? (
                  paginatedUsers.map((user) => (
                    <tr 
                      key={user._id} 
                      className={`hover:bg-gray-50 dark:hover:bg-[#212224] cursor-pointer transition-colors ${
                        highlightedUser && highlightedUser._id === user._id ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 dark:border-blue-500' : ''
                      }`}
                      onClick={() => openUserModal(user)}
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                            {user.imageUrl ? (
                              <img
                                src={user.imageUrl}
                                alt={getUserDisplayName(user)}
                                className="h-8 w-8 rounded-full object-cover"
                              />
                            ) : (
                              getUserInitial(user).toUpperCase()
                            )}
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {getUserDisplayName(user)}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(user.isAdmin ? "admin" : user.isModerator ? "moderator" : "user")}`}>
                          {user.isAdmin ? "Admin" : user.isModerator ? "Moderator" : "User"}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {getVerificationBadge(user)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPlanBadgeColor(getUserPlan(user))}`}>
                          {getUserPlan(user)}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300">
                        {user.email}
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-300 font-medium">
                        {getUserTokens(user)}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={(e) => openUserModal(user)}
                            className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-[#1E1F21] dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
                            title="Edit user"
                          >
                            <HiOutlinePencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => openDeleteModal(user, e)}
                            className="p-1.5 rounded-lg bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                            title="Delete user"
                          >
                            <HiOutlineTrash className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="px-4 py-8 text-center">
                      <div className="flex flex-col items-center justify-center">
                        <HiOutlineExclamation className="w-10 h-10 text-gray-400 mb-2" />
                        <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">No users on this page</p>
                        <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">Try going to a previous page</p>
                      </div>
                    </td>
                  </tr>
                )
              ) : (
                <tr>
                  <td colSpan="7" className="px-4 py-8 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <HiOutlineExclamation className="w-10 h-10 text-gray-400 mb-2" />
                      <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">No users found</p>
                      <p className="text-gray-500 dark:text-gray-500 text-sm mt-1">Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredUsers.length > 0 && (
          <div className="flex justify-between items-center bg-white dark:bg-[#28292B] border-t border-gray-200 dark:border-gray-700 p-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length} users
            </span>
            <div className="flex space-x-1">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#161616] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#212224] disabled:opacity-50 transition-colors"
              >
                Previous
              </button>
              
              {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = idx + 1;
                } else if (currentPage <= 3) {
                  pageNum = idx + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + idx;
                } else {
                  pageNum = currentPage - 2 + idx;
                }
                
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1.5 rounded-lg transition-colors ${
                      pageNum === currentPage
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-[#161616] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#212224]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#161616] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#212224] disabled:opacity-50 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <Modal
          show={isUserModalOpen}
          onClose={() => setIsUserModalOpen(false)}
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
              inner: "relative rounded-xl bg-white shadow-2xl dark:bg-[#28292B] flex flex-col max-h-[85vh] max-w-7xl mx-auto"
            }
          }}
        >
          <Modal.Header className="px-6 pt-4 pb-3 border-b dark:border-gray-700 flex justify-between items-center" theme={{ close: { base: "ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white" } }}>
            <div className="flex items-center">
              <span className="text-xl font-semibold text-gray-900 dark:text-white">User Profile Details</span>
            </div>
          </Modal.Header>
          <Modal.Body className="p-0 overflow-y-auto">
            <div className="grid grid-cols-12 h-full">
              {/* Left sidebar with user profile */}
              <div className="col-span-3 bg-gray-100 dark:bg-[#1E1F21] py-8 px-6">
                <div className="flex flex-col items-center">
                  <div className="mb-4">
                    <div className="h-24 w-24 rounded-full overflow-hidden flex items-center justify-center bg-blue-500 text-white text-3xl font-bold">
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
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white text-center">
                    {getUserDisplayName(selectedUser)}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mt-1 text-center">
                    {selectedUser.email}
                  </p>
                  
                  {/* <div className="mt-4 flex justify-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                      Active Account
                    </span>
                  </div>
                  <div className="mt-2 flex justify-center">
                    {getVerificationBadge(selectedUser)}
                  </div>
                  <div className="mt-2 flex justify-center">
                    <span className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium ${getPlanBadgeColor(getUserPlan(selectedUser))}`}>
                      {getUserPlan(selectedUser)} Plan
                    </span>
                  </div> */}

                  {/* Token & Joined information */}
                  {/* <div className="w-full mt-8 grid grid-cols-2 gap-3">
                    <div className="bg-white dark:bg-[#161616] rounded-md p-3 text-center shadow-sm">
                      <div className="font-bold text-gray-800 dark:text-white text-lg">
                        {getUserTokens(selectedUser).toLocaleString()}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Tokens</p>
                    </div>
                    <div className="bg-white dark:bg-[#161616] rounded-md p-3 text-center shadow-sm">
                      <div className="text-gray-800 dark:text-white text-sm">
                        {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString() : "Unknown"}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Joined</p>
                    </div>
                  </div> */}
                </div>
              </div>

              {/* Right side content */}
              <div className="col-span-9 py-4 px-5 overflow-y-auto max-h-[60vh]">
                <div className="grid grid-cols-2 gap-4">
                  {/* Left column */}
                  <div className="space-y-4">
                    {/* Account Information */}
                    <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                      <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">ACCOUNT INFORMATION</h4>
                      <div className="space-y-4">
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
                        
                        {/* <div className="flex items-start">
                          <div className="flex-shrink-0 text-green-600 dark:text-green-400 mt-0.5">
                            <HiShieldCheck className="h-5 w-5" />
                          </div>
                          <div className="ml-3">
                            <p className="text-sm text-gray-500 dark:text-gray-400">Verification Status</p>
                            <p className="text-sm text-gray-800 dark:text-white">
                              {selectedUser.verified ? "Verified" : "Pending Verification"}
                            </p>
                          </div>
                        </div> */}
                        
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
                              {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString() : "Not available"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Right column */}
                  <div className="space-y-4">
                    {/* Contact Information */}
                    <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                      <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-3">CONTACT</h4>
                      <div className="space-y-4">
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
                </div>

                {/* Management Actions & Activity sections */}
                <div className="grid grid-cols-1 gap-4 mt-4">
                  {/* User Management Actions */}
                  <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                    <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">USER MANAGEMENT ACTIONS</h4>
                    <div className="flex flex-wrap gap-3">
                      <Button 
                        color="purple"
                        size="sm"
                        pill
                        className="bg-purple-600 hover:bg-purple-700 border-none text-white"
                        onClick={() => updateUserRole(selectedUser._id, "educational")}
                      >
                        <span className="flex items-center">
                          Make Educational
                        </span>
                      </Button>
                      
                      <Button 
                        color="blue"
                        size="sm"
                        pill
                        className="bg-blue-600 hover:bg-blue-700 border-none text-white"
                        onClick={() => updateUserRole(selectedUser._id, "moderator")}
                      >
                        <span className="flex items-center">
                          Make Moderator
                        </span>
                      </Button>
                      
                      <Button 
                        color={selectedUser.verified ? "dark" : "success"}
                        size="sm"
                        pill
                        className={`${selectedUser.verified ? 'bg-gray-700 hover:bg-gray-800' : 'bg-green-600 hover:bg-green-700'} border-none text-white`}
                        onClick={() => toggleUserStatus(selectedUser._id, selectedUser.verified, {stopPropagation: () => {}})}
                      >
                        <span className="flex items-center">
                          {selectedUser.verified ? "Disable" : "Enable"}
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
                          Delete
                        </span>
                      </Button>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-white dark:bg-[#1E1F21] rounded-lg p-5 shadow-sm">
                    <h4 className="uppercase text-gray-600 dark:text-gray-400 text-sm font-medium mb-4">RECENT ACTIVITY</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-gray-100 dark:bg-[#161616] rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-gray-800 dark:text-white">
                          {getUserTokens(selectedUser).toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Remaining Tokens
                        </div>
                      </div>
                      <div className="bg-gray-100 dark:bg-[#161616] rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-gray-800 dark:text-white">
                          -
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Last Active
                        </div>
                      </div>
                      <div className="bg-gray-100 dark:bg-[#161616] rounded-lg p-4 text-center">
                        <div className="text-2xl font-bold text-gray-800 dark:text-white">
                          -
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          API Calls Today
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Modal.Body>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        show={isDeleteModalOpen}
        size="md"
        popup
        onClose={() => setIsDeleteModalOpen(false)}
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
            inner: "relative rounded-xl bg-white shadow-2xl dark:bg-[#2a2d36] flex flex-col max-h-[90vh] w-full max-w-md mx-auto"
          }
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-red-600"></div>
        <Modal.Header className="px-6 pt-5 pb-0 border-none" theme={{ close: { base: "ml-auto inline-flex items-center rounded-lg bg-transparent p-1.5 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white" } }}>
        </Modal.Header>
        <Modal.Body className="px-6 py-5">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-600/20 mb-4">
              <HiOutlineExclamation className="h-10 w-10 text-red-500" />
            </div>
            <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
              Confirm User Deletion
            </h3>
            <p className="mb-5 text-gray-600 dark:text-gray-400 text-sm max-w-md mx-auto">
              Are you sure you want to delete{" "}
              {selectedUser && (
                <span className="font-semibold text-gray-900 dark:text-white">
                  {getUserDisplayName(selectedUser)}
                </span>
              )}
              's account? This action cannot be undone.
            </p>
            <div className="flex justify-center gap-3">
              <Button
                color="failure"
                size="sm"
                pill
                className="bg-red-600 hover:bg-red-700 border-none"
                onClick={handleDeleteUser}
                disabled={isLoading}
              >
                {isLoading ? <Spinner size="sm" className="mr-2" /> : null}
                <span>Yes, delete account</span>
              </Button>
              <Button
                color="gray"
                size="sm"
                pill
                className="bg-gray-600 hover:bg-gray-700 border-none"
                onClick={() => setIsDeleteModalOpen(false)}
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {/* Toast notification */}
      {showToast && (
        <div className="fixed bottom-5 right-5 z-50">
          <div className="bg-white dark:bg-[#28292B] rounded-lg shadow-lg p-4 flex items-center space-x-3">
            <div className="flex-shrink-0">
              <HiCheck className="h-5 w-5 text-green-500" />
            </div>
            <div className="flex-1 mr-5">
              <p className="text-sm text-gray-900 dark:text-white font-medium">{toastMessage}</p>
            </div>
            <button 
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              onClick={() => setShowToast(false)}
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersList;
