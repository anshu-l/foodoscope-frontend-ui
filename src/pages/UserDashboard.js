import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navigation from '../components/Navigation';
import { useNavigate } from "react-router-dom";
import { Alert, Button, TextInput } from 'flowbite-react';
import axios from '../api/axios';

const UserDashboard = () => {
  const { getProfile, getToken, logout } = useAuth();
  const [ requestedTokens, setRequestedTokens ] = useState();
  const [ error, showError ] = useState(false);
  const userInfo = getProfile();
  const navigate = useNavigate();

	const handleSubmission = async () => {
		if (!requestedTokens) showError(true);
		else {
			const token = await getToken();
			try {
				const response = await axios.put(`/profile/requests`, 
						{
							'tokens': requestedTokens
						}, {
							headers: {
								'Authorization': `Bearer ${token}`
							}
					}
				).catch(async error => 
					{
						console.log(error);
						if (error.response.status === 401) {
							logout();
						}
						else {
							// show error in case there is
							showError(true);
						}
					}  
				);

				// on sucessful submission, close modal, update userList
				if (response.status == 200) {
					setRequestedTokens('')
				}
			}
			catch {
				console.log("ERROR: While creating subscription")
			}
		}
	} 

  useEffect(() => {
    if (userInfo.isModerator) {
      navigate('/admin');
    }  
  }, []);

  return (
    <div className="flex flex-col w-full h-screen">
      <Navigation/>
      <div className="flex w-full h-full items-center justify-center grow">
        <div className='flex flex-col gap-6 md:w-3/5'>
					<div className='flex flex-col w-full gap-4 py-8 px-10 rounded-md border'>
						{ !userInfo.APIKey ? 
							<div className='flex items-center justify-between'>
								<p className='text-gray-600 w-3/4'>You have a pre-existing API key. You can revoke your API key if you have lost your existing API key or want to generate a new one</p>
								<Button color='failure'>
									Revoke API Key
								</Button>
							</div>
							:
							<div className='flex items-center justify-between'>
								<p className='text-gray-600 w-3/4'>You don't have any API key as of now</p>
								<Button color='success'>
									Generate API Key
								</Button>
							</div>
						}
					</div>

					<div className="flex md:flex-row gap-8 h-64 w-full">
						
						<div className="flex flex-col gap-4 py-8 px-10 rounded-md border">
							<p className="text-2xl">Total tokens remaining</p>
							<p className="text-6xl font-extrabold">{userInfo.tokens}</p>
						</div>

						<div className='flex items-center gap-8 grow py-8 px-10 rounded-md border'>
							<div className='w-2/3'>
								<p className="text-lg font-medium text-blue-700 dark:text-white">Want to get more tokens?</p>
								<p className='text-gray-600'>Your request will be approved within two working days by moderators. For more support, contact us on mail</p>
								{ error &&
										<Alert
											color="failure"
											className='mt-4'
										>
											<span>
												<span className="font-medium">
													Error!
												</span>
												{' '}While requesting tokens
											</span>
										</Alert>
									}
							</div>
							<div className='flex flex-col gap-4 items-end'>
								<TextInput
									id="tokens"
									type="text"
									placeholder='Enter the token number'
									required={true}
									onChange={(event) => setRequestedTokens(event.target.value)}
								/>
								<Button onClick={handleSubmission}>
									Request Tokens
								</Button>
							</div>
						</div>
					
					</div>
				</div>

      </div>
    </div>
  );
}

export default UserDashboard;