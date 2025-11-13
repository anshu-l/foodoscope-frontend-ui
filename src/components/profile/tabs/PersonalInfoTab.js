import React, { useState, useEffect } from "react";
import { countryCodes } from "../common/constants";
import PhoneNumberInput from "../common/PhoneNumberInput";
import { isPossiblePhoneNumber } from 'react-phone-number-input';
import { updateUserName } from "../../../api/profileService";
import { useAuth } from "../../../context/AuthContext";

const PersonalInfoTab = ({ userInfo }) => {
  const { fetchProfile } = useAuth();
  const splitName = (fullName) => {
    if (!fullName) return { firstName: "", lastName: "" };
    const parts = fullName.trim().split(" ");
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ") || "";
    return { firstName, lastName };
  };

  const { firstName, lastName } = splitName(userInfo?.name);
  const [phoneNumber, setPhoneNumber] = useState(userInfo?.phone || "");
  const [formData, setFormData] = useState({
    firstName: firstName,
    lastName: lastName,
    phone: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Update formData if userInfo changes
  useEffect(() => {
    const { firstName, lastName } = splitName(userInfo?.name);
    setFormData(prev => ({
      ...prev,
      firstName: firstName,
      lastName: lastName
    }));
  }, [userInfo]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validation function for name fields - only allows single letters
  const validateNameInput = (value) => {
    // Only allow letters (removed dots)
    return /^[A-Za-z]+$/.test(value);
  };

  const handleNameInputChange = (e) => {
    const { name, value } = e.target;
    
    // Validate input
    if (value === '' || validateNameInput(value)) {
      setFormData({
        ...formData,
        [name]: value
      });
      
      // Clear error if it exists
      if (formErrors[name]) {
        setFormErrors({
          ...formErrors,
          [name]: null
        });
      }
    } else {
      // Set error message
      setFormErrors({
        ...formErrors,
        [name]: "Only letters are allowed (no dots, spaces or special characters)"
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);
    
    // Get actual values (either from form or from existing data)
    const firstNameValue = formData.firstName;
    const lastNameValue = formData.lastName;
    
    console.log("Submitting profile update:", { firstName: firstNameValue, lastName: lastNameValue });
    
    // Validate form
    const errors = {};
    if (!firstNameValue.trim()) {
      errors.firstName = "First name is required";
    } else if (!validateNameInput(firstNameValue)) {
      errors.firstName = "Only letters are allowed (no dots, spaces or special characters)";
    }
    
    if (lastNameValue.trim() && !validateNameInput(lastNameValue)) {
      errors.lastName = "Only letters are allowed (no dots, spaces or special characters)";
    }
    
    /* Phone validation temporarily commented out as it's not used
    if (!phoneNumber) {
      errors.phone = "Phone number is required";
    } else if (!isPossiblePhoneNumber(phoneNumber)) {
      errors.phone = "Please enter a valid phone number";
    }
    */
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setIsSubmitting(false);
      return;
    }
    
    try {
      // Call the real API with the correct parameter names
      await updateUserName(firstNameValue, lastNameValue);
      
      // Immediately fetch the updated profile to update UI
      await fetchProfile();
      
      setSubmitSuccess(true);
      setFormErrors({});
    } catch (error) {
      console.error("Error updating profile:", error);
      if (error.response && error.response.data && error.response.data.message) {
        setFormErrors({ 
          submit: error.response.data.message 
        });
      } else {
        setFormErrors({ 
          submit: "Failed to update profile. Please try again." 
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="animate-fadeIn">
      <h2 
        className="text-xl font-semibold text-white mb-6"
        style={{ fontFamily: 'Sometype Mono, monospace' }}
      >
        Personal Information
      </h2>
      
      {submitSuccess && (
        <div 
          className="border px-4 py-3 rounded relative mb-4"
          style={{ 
            backgroundColor: 'rgba(189, 233, 88, 0.2)', 
            borderColor: '#BDE958',
            color: '#BDE958'
          }}
        >
          <span className="block sm:inline">Profile updated successfully!</span>
        </div>
      )}
      
      {formErrors.submit && (
        <div 
          className="border px-4 py-3 rounded relative mb-4"
          style={{ 
            backgroundColor: 'rgba(255, 68, 68, 0.2)', 
            borderColor: '#ff4444',
            color: '#ff4444'
          }}
        >
          <span className="block sm:inline">{formErrors.submit}</span>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label 
              className="block text-sm font-medium text-gray-300 mb-1"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              First Name
            </label>
            <input
              type="text"
              name="firstName"
              className={`w-full px-4 py-3 rounded-lg border text-white focus:outline-none focus:ring-2`}
              style={{
                borderColor: formErrors.firstName ? '#ff4444' : '#3a3a3a',
                backgroundColor: '#3a3a3a',
                fontFamily: 'DM Sans, sans-serif'
              }}
              placeholder="Your first name"
              value={formData.firstName}
              onChange={handleNameInputChange}
            />
            {formErrors.firstName && (
              <p 
                className="text-xs mt-1"
                style={{ color: '#ff4444', fontFamily: 'DM Sans, sans-serif' }}
              >
                {formErrors.firstName}
              </p>
            )}
          </div>
          <div>
            <label 
              className="block text-sm font-medium text-gray-300 mb-1"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Last Name
            </label>
            <input
              type="text"
              name="lastName"
              className={`w-full px-4 py-3 rounded-lg border text-white focus:outline-none focus:ring-2`}
              style={{
                borderColor: formErrors.lastName ? '#ff4444' : '#3a3a3a',
                backgroundColor: '#3a3a3a',
                fontFamily: 'DM Sans, sans-serif'
              }}
              placeholder="Your last name"
              value={formData.lastName}
              onChange={handleNameInputChange}
            />
            {formErrors.lastName && (
              <p 
                className="text-xs mt-1"
                style={{ color: '#ff4444', fontFamily: 'DM Sans, sans-serif' }}
              >
                {formErrors.lastName}
              </p>
            )}
          </div>
          <div>
            <label 
              className="block text-sm font-medium text-gray-300 mb-1"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-lg border text-gray-500"
              style={{
                borderColor: '#3a3a3a',
                backgroundColor: '#1D1D1D',
                fontFamily: 'DM Sans, sans-serif'
              }}
              value={userInfo?.email || ""}
              readOnly
            />
            <span 
              className="text-xs mt-1 inline-block"
              style={{ color: '#888', fontFamily: 'DM Sans, sans-serif' }}
            >
              Email cannot be changed
            </span>
          </div>
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Mobile Number</label>
            <PhoneNumberInput 
              value={phoneNumber}
              onChange={setPhoneNumber}
              defaultCountry="IN"
              placeholder="Your mobile number"
            />
            {formErrors.phone && <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>}
          </div> */}
          <div className="md:col-span-2 flex justify-end">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 mt-2 text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              style={{ 
                backgroundColor: '#BDE958',
                fontFamily: 'DM Sans, sans-serif'
              }}
              onMouseEnter={(e) => !isSubmitting && (e.target.style.opacity = '0.8')}
              onMouseLeave={(e) => !isSubmitting && (e.target.style.opacity = '1')}
            >
              {isSubmitting ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PersonalInfoTab; 