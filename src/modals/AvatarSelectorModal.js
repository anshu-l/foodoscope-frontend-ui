import React from 'react';

const placeholderAvatars = [
    'https://api.dicebear.com/7.x/adventurer/svg?seed=Ava1',
    'https://api.dicebear.com/7.x/adventurer/svg?seed=Ava2',
    'https://api.dicebear.com/7.x/adventurer/svg?seed=Ava3',
    'https://api.dicebear.com/7.x/adventurer/svg?seed=Ava4'
  ]; // Replace these with your actual avatar paths later
const AvatarSelectorModal = ({ onClose, onSelect }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-80">
        <h3 className="text-lg font-semibold text-center text-gray-800 dark:text-white mb-4">
          Choose an Avatar
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {placeholderAvatars.map((avatar, idx) => (
            <img
              key={idx}
              src={avatar}
              alt={`Avatar ${idx}`}
              className="w-20 h-20 rounded-full border-2 border-transparent cursor-pointer hover:border-blue-500"
              onClick={() => onSelect(avatar)}
            />
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full py-2 text-white bg-gray-700 rounded hover:bg-gray-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default AvatarSelectorModal;