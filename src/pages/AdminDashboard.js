import React, { useContext, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navigation from '../components/Navigation';
import AdminSidebar from '../components/AdminSidebar';
import UsersList from '../components/UsersList';
import ApiUsersList from '../components/ApiUsersList';
import axios from '../api/axios';
import { useNavigate } from "react-router-dom";
import ApiCatalog from '../components/ApiCatalog';
// import DUMMY_API_DATA from '../json/DUMMY_API_DATA.json';

const AdminDashboard = () => {
  // showType - what to show on the right panel
  // 0 -> list of users (UsersList)
  // 1 -> list of users of a particular api (ApiUsersList)
  // 2 -> list of apis (ApiCatalog)
  const [showType, setShowType] = useState(0);

  // state variables
  const [users, setUsers] = useState([])                // list of users
  const [apisList, setApisList] = useState([]);         // list of apis
  const [apiInfo, setApiInfo] = useState({})            // selected api info (selcted from sidebar)
  const [apiUsersData, setApiUserData] = useState([])   // list of users of selected api

  // misc
  const { getToken, getProfile, logout } = useAuth();
  const navigate = useNavigate();
  const userInfo = getProfile();

  const fetchApiList = async () => {
    const result = await axios.get('/apis');
    setApisList(result.data.apis);
  }

  const fetchUsers = async () => {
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

  const fetchApiUserData = async (api) => {
    const token = getToken();
    const result = await axios.get(`/users?apiName=${api.name}`, 
      {
        headers: {
        // add the authorization 
        'Authorization': `Bearer ${token}` 
        }
      }
    ).catch(async error => 
      {
        if (error.response.status === 401) {
          logout();
        }
      }  
    );
    setApiUserData(result.data.users);
    // console.log(apisListVal.name, result.data.users);
  };

  useEffect(() => {
    // fetch the list of API's
    // store the response in array and pass to AdminSidebar
    try {
      // check if person is an admin/moderator or not
      // don't let access page otherwise

      if (!userInfo.isModerator) {
        navigate('/user')
      }
      fetchApiList();
      fetchUsers();
    }
    catch {
      console.log("ERROR: While fetching API list")
    }
    return () => {
      return void setApisList([])
    }
  }, [])

  
  const handleShowType = (val) => {
    setShowType(val);
  }

  const handleFetchApiUsers = (value) => {
    if (value) {
      try {
        fetchApiUserData(value);
      }
      catch {
        console.log("ERROR: While fetching ApiUsersList from server")
      }
    }

    setApiInfo(value);
  }

  const handleUpdates = async () => {
    // do a one time update of users and api users by fetching
    console.log('Updates are triggered');
    await fetchUsers();
    await fetchApiUserData(apiInfo);
    await fetchApiList();
  }


  return (
    <div className="flex flex-col h-full">
      <Navigation/>
      <div className="flex grow overflow-hidden ">
        <AdminSidebar 
          apisList={apisList} 
          handleFetchApiUsers={handleFetchApiUsers} 
          handleShowType={handleShowType}
        />
        <div className='p-6 w-full h-full overflow-y-scroll'>
          {
            (() => {
              switch(showType) {
              case 0:
                return <UsersList 
                          users={users} 
                          apisList={apisList} 
                          handleUpdates={handleUpdates}
                        />
              case 1:
                return <ApiUsersList 
                          apiName={apiInfo.name} 
                          apiUsersData={apiUsersData} 
                          apiID={apiInfo._id} 
                          handleUpdates={handleUpdates}
                        />
              case 2:
                return <ApiCatalog 
                          apisList={apisList} 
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