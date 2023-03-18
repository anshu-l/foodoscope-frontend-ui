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
  const [showType, setShowType] = useState(0);
  const [apiInfo, setApiInfo] = useState({})
  const [apiUserData, setApiUserData] = useState([])
  const [apisList, setApisList] = useState([]);
  const { getToken, getProfile, logout, fetchProfile } = useAuth();
  const navigate = useNavigate();
  const userInfo = getProfile();


  useEffect(() => {
    // fetch the list of API's
    // store the response in array and pass to AdminSidebar
    try {
      // check if person is an admin/moderator or not
      // don't let access page otherwise

      if (!userInfo.isModerator) {
        navigate('/user')
      }

      const fetchApi = async () => {
        const result = await axios.get('/apis');
        setApisList(result.data.apis);
      }
      fetchApi();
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
        const fetchApiUserData = async () => {
          const token = getToken()
          const result = await axios.get(`/users?apiName=${value.name}`, 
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
        setApiUserData([]);
        fetchApiUserData();
      }
      catch {
        console.log("ERROR: While fetching ApiUsersList from server")
      }
    }

    setApiInfo(value);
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
                return <UsersList />
              case 1:
                return <ApiUsersList apiName={apiInfo.name} apiUserData={apiUserData} apiID={apiInfo._id} />
              case 2:
                return <ApiCatalog apisList={apisList} />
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