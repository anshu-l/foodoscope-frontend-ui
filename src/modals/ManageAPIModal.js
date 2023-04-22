import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import Modal from 'react-modal';
import { Modal as ModalUI, Button, Alert, Label, TextInput } from 'flowbite-react';
import axios from '../api/axios';

// entity is a string
export default function ManageAPIModal({ action, apiID='', handleUpdates}) {

	// STATE VARIABLES
	const [showModal, setShowModal] 				= useState(false);
	const [name, setName] 									= useState(null);
	const [description, setDescription] 		= useState(null);
	const [imageUrl, setImageUrl] 					= useState(null);
	const [endpointUrl, setEndpointUrl] 		= useState(null);
	const [pricePerToken, setPricePerToken] = useState(null);

	// MISC
	const { getToken, getProfile, logout } = useAuth();
	const [showError, setShowError] = useState(false);
	const headerObj = {
		headers: {
			'Authorization': `Bearer ${getToken()}`
		}
	}


	// MAPPING
	// create a mapping of name of state and corresponding set functions
	// note that keys string values of state
	const stateMap = {
		'name': {
			'state'					: name,
			'setState'			: setName,
			'label'					: 'API name'
		},
		'description': {
			'state'					: description,
			'setState'			: setDescription,
			'label'					: 'Description'
		},
		'imageUrl': {
			'state'					: imageUrl,
			'setState'			: setImageUrl,
			'label'					: 'Image URL'
		},
		'link': {
			'state'					: endpointUrl,
			'setState'			: setEndpointUrl,
			'label'					: 'Link URL'
		},
		'pricePerToken': {
			'state'					: pricePerToken,
			'setState'			: setPricePerToken,
			'label'					: 'Price per Token'
		}
	};


	// FUNCTIONS
	const resetValues = () => {
		// reset all values on submission
		Object.keys(stateMap).forEach(state => stateMap[state]['setState'](null))
	}

	const catchFunction = async (error) => {
		if (error.response.status === 401) {
			logout();
		} else {
			setShowError(true);
			console.log(error);
		}
	} 


	// HANDLER FUNCTIONS

	const handleSelection = (event, setFunction) => {
		// remove error, if any
		// update event target value
		setShowError(false);
		setFunction(event.target.value);
	}


	const handleSubmission = async (action, catchFunction, apiID='') => {
		const data = Object.fromEntries(
			Object.entries(stateMap).filter(([state, obj]) => obj['state']).map(([state, obj]) => [state, obj['state']])
		);
		console.log(data)
		

		try {
			let response
			if (action == 'Create') {
				response = await axios.post('/apis/', data, headerObj).catch(catchFunction);
			} else if (action == 'Edit') {
				response = await axios.patch(`/apis/${apiID}`, data, headerObj).catch(catchFunction);
			} else {
				throw 'Invalid input in Manage API Modal'
			}
			
			// on sucessful submission, close modal, carry out updates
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

	// USE EFFECT
	useEffect(() => {
		if (action == 'Edit') {
			const response = axios.get(`/apis/${apiID}`, headerObj).catch(catchFunction);
			Object.keys(stateMap).forEach(state => stateMap[state]['setState'](response[state]) )
		}
	}, [])

	return (
		<>
			<Button 
				onClick={() => {setShowModal(true)}} 
				color={action == 'Edit' ? 'light': 'dark' }
			>
				{action} API
			</Button> 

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

								{	Object.keys(stateMap).map(state => (
										<div>
											<Label htmlFor={name} value={stateMap[state]['label']} className="mb-2"/>
											<TextInput
												id={name}
												value={stateMap[state]['name']}
												required={true}
												onChange={(event) => handleSelection(event, stateMap[state]['setState'])}
											/>
										</div>
									))
								}
								
								{ showError &&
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
							<Button onClick={() => handleSubmission(action, catchFunction, apiID)}>
								{action}
							</Button>
						</ModalUI.Footer>
					</ModalUI>
				</Modal>
			}
		</>
	);
}