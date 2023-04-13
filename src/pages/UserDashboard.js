import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navigation from '../components/Navigation';
import { useNavigate } from "react-router-dom";

const UserDashboard = () => {
  const { getProfile } = useAuth();
  const userInfo = getProfile();
  const navigate = useNavigate();
  var totalTokens = 30;
  var usedTokens = 9;
  var usedTokensPercent = Math.floor((usedTokens*100)/totalTokens);

  useEffect(() => {
    if (userInfo.isModerator) {
      navigate('/admin');
    }  
  }, []);

  return (
    <>
      <Navigation/>
      <div className='flex flex-col mt-10 mx-10 space-y-2 bg-gray-100'>
        <div className="flex">
          <span className="text-base font-medium">You have used {usedTokensPercent}% tokens till now</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-blue-600 h-3.5 rounded-full" style={{width: usedTokensPercent+"%"}}></div>
        </div>
        <div className="flex justify-between">
          <span className="text-base font-medium text-blue-700 dark:text-white">Want to buy more tokens? please do. Or just jinga lala hu hu</span>
          <button type="button" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 focus:outline-none">Get more tokens</button>
        </div>
      </div>
    </>
  );
}

export default UserDashboard;