import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import Modal from 'react-modal';
import { Modal as ModalUI, Button, Alert } from 'flowbite-react';
import axios from '../api/axios';

// entity is a string
export default function DeleteEntityModal({ entity, handleUpdates, userID='',}) {
	const [showModal, setShowModal] = useState(false);
	const { getToken, logout } = useAuth();
	const [showError, setShowError] = useState(false);

	const deleteUser = async (userID) => {
		try { 
			const deleteUsr = async () => {
				const token = await getToken()
				const result = await axios.delete(`/users/${userID}`, 
					{
						headers: {
						'Authorization': `Bearer ${token}`
						},
					}
				).catch(async error => 
          {
            if (error.response.status === 401) {
							logout();
            }
						else {
							console.log(error);
							showError(true);
						}
          }  
        );

				if (result.status == 200) {
					setShowError(false);
					showModal(false);
				}
			};
			deleteUsr();
		}
		catch {
			console.log("ERROR: While deleting user")
		}
	}

	const deleteRequest = async (userID) => {
		// Deletes user request for tokens
		
		try {
      const delReq = async () => {
        const token = getToken()
        const result = await axios.put(`/users/${userID}`, 
					{
						'status': 'false'
					},
					{
						headers: {
						// add the authorization 
						'Authorization': `Bearer ${token}` 
						}
					}
        ).catch(async error => 
          {
            if (error.response.status === 401) {
              // Unauthorized, token invalid
							logout();
            }
						else {
							setShowError(true);
							console.log(error);
						}
          }  
        );

				if (result.status == 200) {
					setShowError(false);
					setShowModal(false);
				}
      };
      delReq();
    }
    catch {
      console.log("ERROR: While deleting user's request for tokens from server")
    }
	}

	const deleteAPIKey = async () => {
		// Deletes user request for tokens
		
		try {
      const delAPI = async () => {
        const token = getToken()
        const result = await axios.put(`/profile/key`, 
          {
            headers: {
            // add the authorization 
            'Authorization': `Bearer ${token}` 
            }
          }
        ).catch(async error => 
          {
            if (error.response.status == 401) {
              // Unauthorized, token invalid
							logout();
            }
						else {
							console.log(error);
							setShowError(true);
						}
          }  
        );
      };
      delAPI();
    }
    catch {
      console.log("ERROR: While deleting API key from the server")
    }
	}


	const handleDeletion = async (entity, userID, handleUpdates) => {
			switch (entity) {
				case 'user':
					await deleteUser(userID);
					break;
				case 'request':
					await deleteRequest(userID);
					break;
				case 'key':
					await deleteAPIKey(userID);
					break;
				default:
					console.log("ERROR: in handleDeletion");
			}
			await handleUpdates();
			setShowModal(false);
	}

	return (
		<>
			<Button 
				size="sm" color="failure" 
				className="border-2 border-red-700 text-red-700 hover:text-white hover:bg-red-700"
				onClick={() => {setShowModal(true)}} 
			>
				Delete {entity}
			</Button>
			
			{	showModal && 
				<Modal
					isOpen={showModal}
					contentLabel="Delete "
					className="border-none"
					ariaHideApp={false}
				>
					<ModalUI
						show={showModal}
						size="md"
						popup={true}
						onClose={() => {
							setShowError(false);
							setShowModal(false);
						}}
					>
						<ModalUI.Header />
						<ModalUI.Body>
							<div className="text-center">
								<h3 className="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
									Are you sure you want to delete this {entity}
								</h3>
								<div className="flex justify-center gap-4">
									<Button
										color="failure"
										onClick={() => handleDeletion(entity, userID, handleUpdates)}
									>
										Yes, delete this {entity}
									</Button>
									<Button
										color="gray"
										onClick={() => {
											setShowError(false);
											setShowModal(false);
										}}
									>
										No, cancel
									</Button>
								</div>
							</div>

							{ showError &&
								<Alert
									color="failure"
									className='mt-12'
								>
									<span>
										<span className="font-medium">
											Error!
										</span>
										{' '}While deleting {entity}
									</span>
								</Alert>
							}

						</ModalUI.Body>
					</ModalUI>
				</Modal>
			}
		</>

	)
}