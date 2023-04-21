import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navigation from '../components/Navigation';
import { useNavigate } from "react-router-dom";
import { Alert, Badge, Button, TextInput } from 'flowbite-react';
import axios from '../api/axios';
import DeleteEntityModal from '../modals/DeleteEntityModal';
import GenerateAPIModal from '../modals/GenerateAPIKeyModal';

const UserDashboard = () => {
  const { fetchProfile, getProfile, getToken, logout } = useAuth();
  const [ showError, setShowError ] = useState(false);
	const [loading, setLoading] = useState(false);
  const [ userInfo, setUserInfo ] = useState(getProfile());
  const [ requestedTokens, setRequestedTokens ] = useState(('requestTokens' in userInfo) ? userInfo.requestTokens: '');
  const navigate = useNavigate();
	console.log(userInfo);
	console.log(requestedTokens);

	const handleSubmission = async () => {
		if (!requestedTokens) setShowError(true);
		else {
			setLoading(true);
			console.log('is token request working?');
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
							console.log(error);
							setShowError(true);
						}
					}  
				);

				// on sucessful submission, close modal, update userList
				console.log(response);
				if (response.status == 200) {
					console.log('working');
					handleUpdates();
				}

				setLoading(false);
			}
			catch {
				console.log("ERROR: While creating subscription")
			}
		}
	} 


	const handleUpdates = async () => {
    // if the user key is successfully generated/deleted
		// update the profile
    await fetchProfile();
		const updatedUserInfo = getProfile();
		setUserInfo(updatedUserInfo);
  }
	

  useEffect( async () => {
    if (userInfo.isModerator) {
      navigate('/admin');
    }  
		await fetchProfile();
		const updatedUserInfo = getProfile();
		setUserInfo(updatedUserInfo);
		setRequestedTokens(('requestTokens' in updatedUserInfo) ? updatedUserInfo.requestTokens: '')
  }, []);

  return (
    <div className="flex flex-col w-full h-screen">
      <Navigation/>
      <div className="flex w-full h-full items-center justify-center grow">
        <div className='flex flex-col gap-6 md:w-3/5'>
					<div className='flex flex-col w-full gap-4 py-8 px-10 rounded-md border'>
						{ ('apiKey' in userInfo) ? 
							<div className='flex items-center justify-between'>
								<p className='text-gray-600 w-3/4'>You have a pre-existing API key. You can revoke your API key if you have lost your existing API key or want to generate a new one</p>
								<DeleteEntityModal entity='key' handleUpdates={handleUpdates}/>
							</div>
							:
							<div className='flex items-center justify-between'>
								<p className='text-gray-600 w-3/4'>You don't have any API key as of now</p>
								<GenerateAPIModal handleUpdates={handleUpdates}/>
							</div>
						}
					</div>

					<div className="flex md:flex-row gap-8 h-64 w-full">
						
						<div className="flex flex-col gap-4 py-8 px-10 rounded-md border">
							<p className="text-2xl">Total tokens remaining</p>
							<p className="text-6xl font-extrabold">{userInfo.tokens}</p>
							{ requestedTokens && 
								<Badge 
									color='warning'
									size='sm'
									className='mt-4'
								>
									Pending request of {requestedTokens} tokens
								</Badge>
							}
						</div>

						<div className='flex items-center gap-12 grow py-8 px-10 rounded-md border'>
							<div className='flex flex-col w-7/12 gap-2'>
								{ !requestedTokens ? 
									<>
										<p className="text-lg font-medium text-blue-700 dark:text-white">Want to get more tokens?</p>
										<p className='text-gray-600'>Your request will be approved within two working days by moderators. For more support, contact us on mail</p>
									</>
									:
									<>
										<p className="text-lg font-medium text-blue-700 dark:text-white">You have a pending token request</p>
										<p className='text-gray-600'>If you want to edit your request for tokens, kindly edit the value in input</p>
									</>
								}

								{ showError &&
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
									placeholder={requestedTokens ? requestedTokens : 'Enter the token number'}
									required={true}
									onChange={(event) => setRequestedTokens(event.target.value)}
								/>
								<Button 
									onClick={handleSubmission} 
									disable={loading}
								>
									{loading ? 'Sending' : requestedTokens ? 'Update Request' : 'Request Tokens'}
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