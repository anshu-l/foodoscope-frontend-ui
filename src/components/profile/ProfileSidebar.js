import React, { useState } from "react";
import { Avatar } from "flowbite-react";
import { 
  HiOutlineUser, 
  HiOutlineKey, 
  HiOutlineCash, 
  HiOutlineCreditCard, 
  HiOutlineLogout,
  HiOutlineBell,
  HiOutlineCog
} from "react-icons/hi";
import { FaPencilAlt } from "react-icons/fa";
import AvatarSelectorModal from "../../modals/AvatarSelectorModal";
import { setProfileImage, removeProfileImage } from "../../api/profileService";
import { toast } from 'react-toastify';

const ProfileSidebar = ({ 
  userInfo, 
  activeTab, 
  handleTabChange, 
  handleLogout,
  notifications 
}) => {
  const [selectedAvatar, setSelectedAvatar] = useState(
    userInfo?.imageUrl || "https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_960_720.png"
  );
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleAvatarChange = async (avatarUrl) => {
    try {
      setIsLoading(true);
      // Call the API to update the profile image
      await setProfileImage(avatarUrl);
      
      // Update UI with the new avatar
      setSelectedAvatar(avatarUrl);
      
      // Close the modal and show success message
      setShowModal(false);
      toast.success("Avatar updated successfully");
      
      // Dispatch event to update profile in other components
      const event = new CustomEvent("profile_update");
      window.dispatchEvent(event);
    } catch (error) {
      toast.error("Failed to update avatar. Please try again.");
      console.error("Avatar update error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRemoveAvatar = async () => {
    try {
      setIsLoading(true);
      // Call the API to remove the profile image
      await removeProfileImage();
      
      // Reset to default avatar
      setSelectedAvatar("https://cdn.pixabay.com/photo/2016/08/08/09/17/avatar-1577909_960_720.png");
      
      // Close the modal and show success message
      setShowModal(false);
      toast.success("Avatar removed successfully");
      
      // Dispatch event to update profile in other components
      const event = new CustomEvent("profile_update");
      window.dispatchEvent(event);
    } catch (error) {
      toast.error("Failed to remove avatar. Please try again.");
      console.error("Avatar removal error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full lg:w-64 border-r border-gray-200 dark:border-gray-700">
      <div className="flex flex-col items-center p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="relative">
          <Avatar
            size="xl"
            rounded
            img={selectedAvatar}
            className="mb-3"
          />
          <FaPencilAlt
            onClick={() => setShowModal(true)}
            className="absolute bottom-0 right-0 bg-white dark:bg-gray-800 rounded-full p-1 text-gray-600 dark:text-white cursor-pointer text-2xl"
            title="Change Avatar"
          />
          {userInfo && (userInfo.accessLevel !== undefined && userInfo.accessLevel < 4) && (
            <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-medium ${
              userInfo.accessLevel === 0 ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-500 dark:text-yellow-200" :
              userInfo.accessLevel === 1 ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300" :
              userInfo.accessLevel === 2 ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" :
              userInfo.accessLevel === 3 ? "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300" :
              "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
            }`}>
              {(() => {
                if (userInfo.accessLevel === 0) return "SuperAdmin";
                if (userInfo.accessLevel === 1) return "CRMAdmin";
                if (userInfo.accessLevel === 2) return "APIManager";
                if (userInfo.accessLevel === 3) return "Support";
                return "User";
              })()}
            </div>
          )}
        </div>
        <h5 className="text-xl font-medium text-gray-900 dark:text-white">
          {userInfo?.name || "User"}
        </h5>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {userInfo?.email || ""}
        </span>
      </div>

      {showModal && (
        <AvatarSelectorModal
          onClose={() => setShowModal(false)}
          onSelect={handleAvatarChange}
          onRemove={handleRemoveAvatar}
          currentAvatar={selectedAvatar}
          isLoading={isLoading}
        />
      )}
      
      <nav className="space-y-1 p-3">
        {[
          { key: "personal-info", label: "Personal Info", icon: <HiOutlineUser className="mr-3 h-5 w-5" /> },
          { key: "api-key", label: "API Key", icon: <HiOutlineKey className="mr-3 h-5 w-5" /> },
          { key: "tokens", label: "Tokens", icon: <HiOutlineCash className="mr-3 h-5 w-5" /> },
          { key: "transactions", label: "Payment History", icon: <HiOutlineCreditCard className="mr-3 h-5 w-5" /> },
          {
            key: "notifications",
            label: "Notifications",
            icon: <HiOutlineBell className="mr-3 h-5 w-5" />,
            notificationCount: notifications.filter(n => !n.read).length
          },
          { key: "settings", label: "Settings", icon: <HiOutlineCog className="mr-3 h-5 w-5" /> },
        ].map(({ key, label, icon, notificationCount }) => (
          <button
            key={key}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors duration-200 ${
              activeTab === key
                ? "bg-blue-50 text-blue-700 dark:bg-gray-700 dark:text-blue-400"
                : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
            }`}
            onClick={() => handleTabChange(key)}
          >
            {icon}
            <span className="flex-1 text-left">{label}</span>
            {notificationCount > 0 && (
              <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-semibold rounded-full bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100">
                {notificationCount}
              </span>
            )}
          </button>
        ))}

        <button
          className="w-full flex items-center px-4 py-3 rounded-lg text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-gray-700 transition-colors duration-200"
          onClick={handleLogout}
        >
          <HiOutlineLogout className="mr-3 h-5 w-5" />
          <span>Logout</span>
        </button>
      </nav>
    </div>
  );
};

export default ProfileSidebar;