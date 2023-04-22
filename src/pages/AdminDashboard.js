import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import Navigation from '../components/Navigation';
import AdminSidebar from '../components/AdminSidebar';
import UsersList from '../components/UsersList';
import PendingList from '../components/PendingList';
import axios from '../api/axios';

const AdminDashboard = () => {
  // showType - what to show on the right panel
  // 0 -> list of users who have request to buy (or get) X amount of tokens (PendingList)
  // 1 -> list of users (UsersList)
  const [showType, setShowType] = useState(1);

  // STATE VARIABLES
  const [pendingTokenRequests, setPendingTokenRequests] = useState([])          // list of users with pending token requests
  const [users, setUsers] = useState([])                                        // list of users

  // MISC
  const { getToken, getProfile, logout } = useAuth();
  const navigate = useNavigate();
  const userInfo = getProfile();

  // REDIRECTION
  // Redirect without Authorization
  if (!userInfo.isModerator) {
    navigate('/user')
  }

  // FETCHING FUNCTIONS
  // these funcitons fetch the information for state variables above

  const fetchUsers = async () => {
    // fetches the list of users that have registered on the platform
		const token = await getToken()
		const result = await axios.get('/users', 
			{
				headers: {
				'Authorization': `Bearer ${token}`
				}
			}
		).catch(async error => 
			{
				if (error.response.status === 401) {
					logout();
				}
        else {
          console.log('there is an error');
        }
			}  
		);

		// filter that removes the current user and admin 
		// from the list of users to be displayed
		let returnedUserData = result.data.users;
		returnedUserData = returnedUserData.filter(obj => !('isAdmin' in obj) && obj._id != userInfo._id)
    setUsers(returnedUserData);
	};

  const fetchPendingTokenRequests = async () => {
    // fetches the list of users that have requested for tokens
		const token = await getToken()
		const result = await axios.get('/users?requests=true', 
			{
				headers: {
				'Authorization': `Bearer ${token}`
				}
			}
		).catch(async error => 
			{
				if (error.response.status === 401) {
					logout();
				}
        else {
          console.log('there is an error');
        }
			}  
		);
    
    // filter that removes the all users who don't have request tokens
		// from the list of users to be displayed
		let returnedUserData = result.data.users;
		returnedUserData = returnedUserData.filter(obj => ('requestTokens' in obj))
    setPendingTokenRequests(returnedUserData);
	};

  useEffect(() => {
    // calls fetchPendingTokenRequests and fetchUsers function
    try {
      fetchPendingTokenRequests();
      fetchUsers();
    }
    catch {
      console.log("ERROR: While fetching API list")
    }
  }, [])

  
  const handleShowType = (val) => {
    // sets the show type
    // show type has been defined at the start of the file
    setShowType(val);
  }


  const handleUpdates = async () => {
    // does a one time update of useState variables
    fetchUsers();
    fetchPendingTokenRequests();
  }


  return (
    <div className="flex flex-col h-screen">
      <Navigation stay={true}/>
      <div className='w-full h-14'></div>
      <div className="flex grow overflow-hidden ">
        <AdminSidebar  
          handleShowType={handleShowType}
        />
        <div className='p-6 w-full h-full overflow-y-scroll bg-white dark:bg-slate-800'>
          {
            (() => {
              switch(showType) {
              case 0:
                return <PendingList
                          pendingTokenRequests={pendingTokenRequests}
                          handleUpdates={handleUpdates}
                        />
              case 1:
                return <UsersList 
                          users={users} 
                          handleUpdates={handleUpdates}
                        />
              default:
                return <UsersList />
              }
            })()
          }
        </div>
      </div>
    </div>
  );
}


export default AdminDashboard;