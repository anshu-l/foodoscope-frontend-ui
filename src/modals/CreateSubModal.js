import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import Modal from 'react-modal';
import { Modal as ModalUI, Button, Label, Select, Alert } from 'flowbite-react';
import axios from '../api/axios';

export default function CreateSubModal({ apiList }) {
	const [showModal, setShowModal] = useState(false);
	const [apiSelect, setApiSelect] = useState('');
	const [planSelect, setPlanSelect] = useState('');
	const [typeSelect, setTypeSelect] = useState('');
	const { getToken, getProfile, logout } = useAuth();
	const [error, showError] = useState(false);

	const getApi = (apiList, apiSelect) => {
		return apiList.find(api => api.name == apiSelect)
	}

	const getApiPlans = (apiList, apiSelect) => {
		return getApi(apiList, apiSelect)?.plans;
	}

	const getApiTypes = (apiList, apiSelect, planSelect) => {
		// check if the given api subscription type supports the selected plan
		const apiPlan = getApiPlans(apiList, apiSelect)[planSelect];
		// console.log(getApiPlans(apiList, apiSelect));
		let type = [];
		if ('duration' in apiPlan) type.push('duration');
		if ('tokens' in apiPlan) type.push('tokens');
		return type;
	}

	const handleSelection = (event, setFunction) => {
		showError(false);
		const value = event.target.value;
		// if we have selected the api
		// enable the remaining two options
		setFunction(value);
	}

	const resetValues = () => {
		setApiSelect('');
		setPlanSelect('');
		setTypeSelect('');
	}

	const handleSubmission = async () => {
		if (!apiSelect || !planSelect) showError(true);
		else {

			const data = {
				'apiName': apiSelect,
				'planName': planSelect,
				'subscriptionType': typeSelect
			}

			try {
				const response = await axios.get(`/users/${getProfile()._id}/subscriptions`, 
					{
						headers: {
						'Authorization': `Bearer ${getToken()}`
						},
						data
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
					resetValues();
					setShowModal(false);
				}
			}
			catch {
				console.log("ERROR: While creating subscription")
			}
		}
	}

	return (
		<>
			<Button 
				size="sm" color="light" 
				className="border-2 border-blue-700 text-blue-700 hover:text-white hover:bg-blue-700"
				onClick={() => {setShowModal(true)}} 
			>
				Create Subscription
			</Button>
			
			{	showModal && 
				<Modal
					isOpen={showModal}
					contentLabel="Create subscription"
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
							Create Subscription
						</ModalUI.Header>
						<ModalUI.Body>
							<div className='flex flex-col gap-4'>
								
								<div>
									<Label
										htmlFor="API"
										value="Select API Name"
										className="mb-2"
									/>
									<Select
										onChange={(event) => handleSelection(event, setApiSelect)}
										id="api"
										required={true}					
									>
										<option value={''} className='text-gray-600'>-</option>
										{apiList.map(api => (
											<option value={api.name} key={api._id}>{api.name}</option>
										))}
									</Select>
								</div>

								<div>
									<Label
										htmlFor="Plans"
										value="Select Plans"
										className="mb-2"
									/>
									<Select
										onChange={(event) => handleSelection(event, setPlanSelect)}
										id="plan"
										required={true}					
									>
										<option value={''} className='text-gray-600'>-</option>
										{ apiSelect && Object.keys(getApiPlans(apiList, apiSelect)).length && 
										// if an api has been selected and there are plans for it
											Object.keys(getApiPlans(apiList, apiSelect)).map(planName => (
												<option value={planName} key={planName}>{planName}</option>
											))
										}
									</Select>
								</div>

								<div>
									<Label
										htmlFor="Type"
										value="Select Subscription Type"
										className="mb-2"
									/>
									<Select
										onChange={(event) => handleSelection(event, setTypeSelect)}
										id="plan"
										required={true}					
									>
										<option value={''} className='text-gray-600'>-</option>
										{ planSelect && getApiTypes(apiList, apiSelect, planSelect).length && 
										// if an api has been selected and there are plans for it
											getApiTypes(apiList, apiSelect, planSelect).map(type => (
												<option value={type} key={type}>{type}</option>
											))
										}
									</Select>
								</div>
								
								{ error &&
									<Alert
										color="failure"
									>
										<span>
											<span className="font-medium">
												Error!
											</span>
											{' '}While creating subscription
										</span>
									</Alert>
								}

							</div>
						</ModalUI.Body>
						<ModalUI.Footer>
							<Button onClick={handleSubmission}>
								Create
							</Button>
						</ModalUI.Footer>
					</ModalUI>
				</Modal>
			}
		</>

	)
}