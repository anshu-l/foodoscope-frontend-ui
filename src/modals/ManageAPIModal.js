import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import Modal from 'react-modal';
import { Modal as ModalUI, Button, Alert, Label, TextInput } from 'flowbite-react';
import axios from '../api/axios';

// entity is a string
export default function ManageAPIModal({ action, apiID='', handleUpdates}) {
	const [showModal, setShowModal] = useState(false);
	const [name, setName] = useState('');
	const [url, setUrl] = useState('');
	const { getToken, getProfile, logout } = useAuth();
	const [error, showError] = useState(false);

	const resetValues = () => {
		setName('');
		setUrl('');
	}

	const handleSelection = (event, setFunction) => {
		showError(false);
		const value = event.target.value;
		// if we have selected the api
		// enable the remaining two options
		// console.log(value);
		setFunction(value);
	}


	const handleSubmission = async (action, apiID) => {
		if (action == 'Create') {
			try {
				const data = {
					name,
					url
				}
				const response = await axios.post('/apis/', data,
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
				
				// on sucessful submission
				// close modal
				// carry out updates
				if (response.status == 200) {
					resetValues();
					setShowModal(false);
					handleUpdates();
				}
			}
			catch {
				console.log("ERROR: While creating API")
			}	
		}
		else if (action == 'Edit') {
			try {
				const data = {
					name,
					url
				}
				// console.log(data);
				// console.log(apiID);
				const response = await axios.patch(`/apis/${apiID}`, data,
					{
						headers: {
						'Authorization': `Bearer ${getToken()}`
					}
				}).catch(async error => 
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
				
				// on sucessful submission
				// close modal
				// carry out updates
				if (response.status == 200) {
					resetValues();
					setShowModal(false);
					handleUpdates();
				}
			}
			catch {
				console.log("ERROR: While editing API")
			}
		}
	}

	// add this useEffect 
	// when backend team tells you how to 
	// fetch the current endpoint url
	// useEffect(() => {
	// 	if (action == 'Create') {

	// 	}
	// }, [action])

	return (
		<>
			{	action == 'Create' ?
				<Button onClick={() => {setShowModal(true)}}>
					Create API
				</Button> 
				:
				<Button 
					size="sm" color="light" 
					className='border-2 border-yellow-700 text-yellow-700 hover:text-white hover:bg-yellow-700'
					onClick={() => {setShowModal(true)}} 
				>
					Edit API
				</Button>
			}
			{	showModal && 
				<Modal
					isOpen={showModal}
					contentLabel="Delete "
					className="border-none"
					ariaHideApp={false}
				>
					<ModalUI
						dismissible={true}
						show={showModal}
						onClose={() => {
							resetValues();
							setShowModal(false);
						}}
					>
						<ModalUI.Header>
							{action} API
						</ModalUI.Header>
						<ModalUI.Body>
							<div className='flex flex-col gap-4'>
								
								<div>
									<Label
										htmlFor="name"
										value="API Name"
										className="mb-2"
									/>
				          <TextInput
										id="name"
										value={name}
										required={true}
										onChange={(event) => handleSelection(event, setName)}
									/>
								</div>
								
								<div>
									<Label
										htmlFor="url"
										value="Endpoint URL"
										className="mb-2"
									/>
				          <TextInput
										id="url"
										value={url}
										required={true}
										onChange={(event) => handleSelection(event, setUrl)}
									/>
								</div>
								
								{ error &&
									<Alert
										color="failure"
									>
										<span>
											<span className="font-medium">
												Error!
											</span>
											{' '}While submission
										</span>
									</Alert>
								}

							</div>
						</ModalUI.Body>
						<ModalUI.Footer>
							<Button onClick={() => handleSubmission(action, apiID)}>
								{action}
							</Button>
						</ModalUI.Footer>
					</ModalUI>
				</Modal>
			}
		</>
	);
}