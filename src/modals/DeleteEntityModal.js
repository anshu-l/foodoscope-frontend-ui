import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import Modal from 'react-modal';
import { Modal as ModalUI, Button, Alert } from 'flowbite-react';
import axios from '../api/axios';

// entity is a string
export default function DeleteEntityModal({ entity, apiID, planName='', updateApiList='', updateUserList=''}) {
	const [showModal, setShowModal] = useState(false);
	const { getToken, getProfile, logout } = useAuth();
	const [error, showError] = useState(false);

	const deleteAPI = async (entity, apiID) => {
		try {
			const response = await axios.get(`/apis/${apiID}`, 
				{
					headers: {
					'Authorization': `Bearer ${getToken()}`
					},
				}
			).catch(async error => 
				{
					if (error.response.status === 401) {
						logout();
					}
					else {
						// show error in case there is
						showError(true);
					}
				}  
			);
			
			// on sucessful submission, close modal
			if (response.status == 200) {
				// resetValues();
				setShowModal(false);
			}
		}
		catch {
			console.log(`ERROR: While deleting ${entity}`)
		}
	}

	
	const deletePlan = async(entity, apiID, planName) => {
		// console.log(`apis/${apiID}/plans`);
		try {
			const response = await axios.delete(`apis/${apiID}/plans`,
				{
					headers: {
					'Authorization': `Bearer ${getToken()}`
					},
					data : {
						planName
					}
				}
			).catch(async error => 
				{
					if (error.response.status === 401) {
						logout();
					}
					else {
						// show error in case there is
						showError(true);
					}
				}  
			);
			
			// on sucessful submission, close modal
			if (response.status == 200) {
				// resetValues();
				setShowModal(false);
			}
		}
		catch {
			console.log(`ERROR: While deleting ${entity}`)
		}
	}


	const handleDeletion = async (entity, apiID, planName) => {
			// console.log(apiID, planName);
			if (planName) deletePlan(entity, apiID, planName);
			else deleteAPI(entity, apiID);
			
			// make updates
	}

	return (
		<>
			<Button 
				size="sm" color="light" 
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
						onClose={() => setShowModal(false)}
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
										onClick={() => handleDeletion(entity, apiID, planName)}
									>
										Yes, delete this {entity}
									</Button>
									<Button
										color="gray"
										onClick={() => setShowModal(false)}
									>
										No, cancel
									</Button>
								</div>
							</div>

							{ error &&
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