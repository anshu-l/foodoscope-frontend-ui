import React, { useState } from "react";
import { Button } from "flowbite-react";
import ChangePasswordModal from "../../../modals/ChangePasswordModal";
import DeleteAccountModal from "../../../modals/DeleteAccountModal";

const SettingsTab = ({
  isPasswordModalOpen,
  setIsPasswordModalOpen,
  isDeleteAccountModalOpen,
  setIsDeleteAccountModalOpen,
  handlePasswordChange,
  handleAccountDeletion,
}) => {
  const [activeSettingsTab, setActiveSettingsTab] = useState("security");

  return (
    <div className="animate-fadeIn">
      {/* Tabs Navigation */}
      <div className="flex border-b mb-8" style={{ borderColor: "#3a3a3a" }}>
        <button
          onClick={() => setActiveSettingsTab("security")}
          className={`px-6 py-3 font-medium text-sm transition-all`}
          style={{
            color: activeSettingsTab === "security" ? "#BDE958" : "#888",
            borderBottom:
              activeSettingsTab === "security"
                ? "2px solid #BDE958"
                : "2px solid transparent",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          Security
        </button>
        <button
          onClick={() => setActiveSettingsTab("preferences")}
          className={`px-6 py-3 font-medium text-sm transition-all`}
          style={{
            color: activeSettingsTab === "preferences" ? "#BDE958" : "#888",
            borderBottom:
              activeSettingsTab === "preferences"
                ? "2px solid #BDE958"
                : "2px solid transparent",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          Preferences
        </button>
        <button
          onClick={() => setActiveSettingsTab("account-deletion")}
          className={`px-6 py-3 font-medium text-sm transition-all`}
          style={{
            color:
              activeSettingsTab === "account-deletion" ? "#BDE958" : "#888",
            borderBottom:
              activeSettingsTab === "account-deletion"
                ? "2px solid #BDE958"
                : "2px solid transparent",
            fontFamily: "DM Sans, sans-serif",
          }}
        >
          Account Deletion
        </button>
      </div>

      {/* Security Tab */}
      {activeSettingsTab === "security" && (
        <div className="space-y-6">
          <div className="space-y-3">
            <label
              className="block text-sm font-normal"
              style={{ color: "#b8b8b8", fontFamily: "DM Sans, sans-serif" }}
            >
              New Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                  className="w-5 h-5"
                  style={{ color: "#666" }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <input
                type="password"
                placeholder="••••••"
                className="w-full pl-12 pr-12 py-3 rounded-lg focus:outline-none focus:ring-1"
                style={{
                  backgroundColor: "#3a3a3a",
                  borderColor: "#4a4a4a",
                  border: "1px solid #4a4a4a",
                  color: "#ffffff",
                  fontFamily: "DM Sans, sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#BDE958")}
                onBlur={(e) => (e.target.style.borderColor = "#4a4a4a")}
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                <button style={{ color: "#666" }}>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label
              className="block text-sm font-normal"
              style={{ color: "#b8b8b8", fontFamily: "DM Sans, sans-serif" }}
            >
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg
                  className="w-5 h-5"
                  style={{ color: "#666" }}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <input
                type="password"
                placeholder="••••••"
                className="w-full pl-12 pr-12 py-3 rounded-lg focus:outline-none focus:ring-1"
                style={{
                  backgroundColor: "#3a3a3a",
                  borderColor: "#4a4a4a",
                  border: "1px solid #4a4a4a",
                  color: "#ffffff",
                  fontFamily: "DM Sans, sans-serif",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#BDE958")}
                onBlur={(e) => (e.target.style.borderColor = "#4a4a4a")}
              />
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                <button style={{ color: "#666" }}>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <button
              className="px-8 py-2.5 rounded-md font-medium transition-colors"
              style={{
                backgroundColor: "#BDE958",
                color: "#1D1D1D",
                fontFamily: "DM Sans, sans-serif",
                fontSize: "14px",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#a8d144")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#BDE958")}
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* Preferences Tab */}
      {activeSettingsTab === "preferences" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium text-gray-200">Account Updates</p>
              <p className="text-sm text-gray-400 mt-1">
                Get notified when there are changes to your account
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                value=""
                className="sr-only peer"
                defaultChecked
              />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-lime-400/20 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-400"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium text-gray-200">Token usage alerts</p>
              <p className="text-sm text-gray-400 mt-1">
                Receive alerts when your token usage is high
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" value="" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-lime-400/20 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-400"></div>
            </label>
          </div>

          <div className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium text-gray-200">Marketing emails</p>
              <p className="text-sm text-gray-400 mt-1">
                Receive information about new features and offers
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                value=""
                className="sr-only peer"
                defaultChecked
              />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-lime-400/20 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-lime-400"></div>
            </label>
          </div>

          <div className="pt-2">
            <button className="px-8 py-3 bg-lime-400 text-gray-900 rounded-lg font-medium hover:bg-lime-500 transition-colors">
              Save
            </button>
          </div>
        </div>
      )}

      {/* Account Deletion Tab */}
      {activeSettingsTab === "account-deletion" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-200 mb-2">
              Account Deletion
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              Permanently delete your account and all it's data
            </p>

            <button
              onClick={() => setIsDeleteAccountModalOpen(true)}
              className="px-8 py-3 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Delete Account
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <ChangePasswordModal
        isOpen={isPasswordModalOpen}
        onClose={() => setIsPasswordModalOpen(false)}
        onPasswordChange={handlePasswordChange}
      />

      <DeleteAccountModal
        isOpen={isDeleteAccountModalOpen}
        onClose={() => setIsDeleteAccountModalOpen(false)}
        onDeleteAccount={handleAccountDeletion}
      />
    </div>
  );
};

export default SettingsTab;
