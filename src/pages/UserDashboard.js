import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navigation from '../components/Navigation';
import { useNavigate } from "react-router-dom";
import { Alert, Badge, Button, TextInput, Spinner } from 'flowbite-react';
import axios from '../api/axios';
import DeleteEntityModal from '../modals/DeleteEntityModal';
import GenerateAPIModal from '../modals/GenerateAPIKeyModal';

const UserDashboard = () => {
  const { fetchProfile, getProfile, getToken, logout } = useAuth();
  const [ showError, setShowError ] = useState(false);
	const [ loading, setLoading ] = useState(false);
	const [ fetchSuccess, setFetchSuccess ] = useState(false);
  const [ userInfo, setUserInfo ] = useState(getProfile());
  const [ requestedTokens, setRequestedTokens ] = useState((userInfo && 'requestTokens' in userInfo) ? userInfo.requestTokens: '');
  const navigate = useNavigate();

	const handleSubmission = async () => {
		if (!requestedTokens || parseInt(requestedTokens) == 0) setShowError(true);
		else {
			setLoading(true);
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
				if (response.status == 200) {
					handleUpdates();
				}

				setLoading(false);
			}
			catch {
				console.log("ERROR: While creating subscription")
			}
		}
	} 


	const handleDeleteRequest = async () => {
		setLoading(true);
		const token = await getToken();
		try {
			const response = await axios.put(`/profile/requests`, 
					{
						'tokens': 0
					}, {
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
						// show error in case there is
						console.log(error);
						setShowError(true);
					}
				}  
			);

			// on sucessful submission, close modal, update userList
			if (response.status == 200) {
				handleUpdates();
			}

			setLoading(false);
		}
		catch {
			console.log("ERROR: While creating subscription")
		}
	}

	const handleUpdates = async () => {
    // if the user key is successfully generated/deleted
		// update the profile
    await fetchProfile();
		const updatedUserInfo = getProfile();
		setUserInfo(updatedUserInfo);
		setRequestedTokens('');
		setShowError(false);
  }
	

  useEffect(() => {
		(async () => {
			if (!userInfo) {
				navigate('/login');
			}
			else if (userInfo.isModerator) {
				navigate('/admin');
			}  
			else {
				await fetchProfile();
				const updatedUserInfo = getProfile();
				setUserInfo(updatedUserInfo);
				setRequestedTokens(('requestTokens' in updatedUserInfo) ? updatedUserInfo.requestTokens: '')
				setFetchSuccess(true);
			}
		})()
  }, []);

  return (
		<>
		{ !fetchSuccess ?
			<div className='flex items-center justify-center w-full h-screen'>
				<Spinner aria-label="Left-aligned spinner example" size='lg'/>
			</div>
			:
			<div className="flex flex-col w-full h-screen dark:bg-slate-900">
				<Navigation stay={true}/>
				<div className='w-full h-14'></div>
				<div className="flex w-full h-full items-center justify-center grow">
					<div className='flex flex-col gap-6 md:w-3/5'>
						<div className='flex flex-col w-full gap-4 py-8 px-10 rounded-md border dark:border-slate-500'>
							{ (userInfo && 'apiKey' in userInfo) ? 
								<div className='flex items-center justify-between'>
									<p className='text-gray-600 dark:text-gray-200 w-3/4'>You have a pre-existing API key. You can revoke your API key if you have lost your existing API key or want to generate a new one</p>
									<DeleteEntityModal entity='key' handleUpdates={handleUpdates}/>
								</div>
								:
								<div className='flex items-center justify-between'>
									<p className='text-gray-600 dark:text-gray-200 w-3/4'>You don't have any API key as of now</p>
									<GenerateAPIModal handleUpdates={handleUpdates}/>
								</div>
							}
						</div>

						<div className="flex md:flex-row gap-8 h-64 w-full">
							
							<div className="flex flex-col gap-4 py-8 px-10 rounded-md border dark:border-slate-500 dark:text-white">
								<p className="text-2xl">Total tokens remaining</p>
								<p className="text-6xl font-extrabold">{userInfo.tokens}</p>
								{ ('requestTokens' in userInfo) && 
									<Badge 
										color='warning'
										size='md'
										className='mt-4 w-fit'
									>
										Requested {userInfo.requestTokens} tokens
									</Badge>
								}
							</div>

							<div className='flex items-center gap-12 grow py-8 px-10 rounded-md border dark:border-slate-500'>
								<div className='flex flex-col w-7/12 gap-2'>
									{ !('requestTokens' in userInfo) ? 
										<>
											<p className="text-lg font-medium text-blue-700 dark:text-white">Want to get more tokens?</p>
											<p className='text-gray-600 dark:text-gray-200'>Your request will be approved within two working days by moderators. For more support, contact us on mail</p>
										</>
										:
										<>
											<p className="text-lg font-medium text-blue-700 dark:text-white">You have a pending token request</p>
											<p className='text-gray-600 dark:text-gray-200'>If you want to edit your request for tokens, kindly edit the value in input</p>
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
													{' '}While requesting tokens.
												</span>
											</Alert>
										}
								</div>
								<div className='flex flex-col gap-4 items-end'>
									<TextInput
										id="tokens"
										type="text"
										placeholder='Enter the token number'
										className='w-full'
										value={requestedTokens}
										required={true}
										onChange={(event) => setRequestedTokens(event.target.value)}
									/>

									<div className='flex flex-row gap-4'>
										<Button 
											onClick={handleSubmission} 
											disabled={loading}
										>
											{loading ? 
												<><Spinner aria-label="Left-aligned spinner example" size='xs'/><span className='pl-3'>Sending</span></>
												: ('requestTokens' in userInfo) ? 'Update' : 'Request'
											}
										</Button>
										{ ('requestTokens' in userInfo) &&
											<Button 
												onClick={handleDeleteRequest} 
												disabled={loading}
												color='failure'
											>
												{loading ? 
													<><Spinner aria-label="Left-aligned spinner example" size='xs'/><span className='pl-3'>Sending</span></>
													: 'Delete Request'
												}
											</Button>
										}
									</div>

								</div>
							</div>
						
						</div>
					</div>

				</div>
			</div>
		}
		</>
  );
}

export default UserDashboard;