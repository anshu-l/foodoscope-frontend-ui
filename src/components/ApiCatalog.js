import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import { Table, Button } from 'flowbite-react';
import axios from '../api/axios';
import CreateSubModal from '../modals/CreateSubModal';
import DeleteEntityModal from '../modals/DeleteEntityModal';
import ManageAPIModal from '../modals/ManageAPIModal';
import ManagePlanModal from '../modals/ManagePlanModal';

export default function ApiCatalog({apisList, handleUpdates}) {
	const { getToken, logout } = useAuth();
	// console.log(apisList);
	
	return (
		<div className="w-full flex flex-col gap-10">
			<div className='flex flex-row justify-between mb-4'>
				<p className='text-2xl font-semibold'>API Catalog</p>
				<ManageAPIModal action='Create'/>
			</div>
			{	apisList.map(api => (
				<div key={api._id}>
					<div className="flex flex-row justify-between mb-6">
						<p className='text-xl'>API name: <span className="font-bold">{api.name}</span></p>
						<div className="flex flex-row gap-4">
							<ManagePlanModal action='Create' apiID={api._id} handleUpdates={handleUpdates}/>
							<ManageAPIModal action='Edit' apiID={api._id} handleUpdates={handleUpdates}/>
							<DeleteEntityModal entity={'API'} apiID={api._id} handleUpdates={handleUpdates}/>
						</div>
					</div>
					<Table hoverable={true} className="w-full">
						<Table.Head>
							<Table.HeadCell>
								Plan
							</Table.HeadCell>
							<Table.HeadCell>
								Price
							</Table.HeadCell>
							<Table.HeadCell>
								Duration
							</Table.HeadCell>
							<Table.HeadCell>
								Tokens
							</Table.HeadCell>
							<Table.HeadCell>
								<span className="sr-only">
									Edit
								</span>
							</Table.HeadCell>
						</Table.Head>
						
						<Table.Body className="divide-y">
						{
							(() => 
							{
								if (Object.keys(api.plans).length == 0) {
									return <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
										<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
											No Record Found
										</Table.Cell>
									</Table.Row>
								}
								const apiPlans = api.plans
								return Object.keys(apiPlans).map(plan => (
									<Table.Row key={apiPlans[plan]._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
										<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
											{plan}
										</Table.Cell>
										<Table.Cell>
											{apiPlans[plan].price}
										</Table.Cell>
										<Table.Cell>
											{apiPlans[plan].duration}
										</Table.Cell>
										<Table.Cell>
											{apiPlans[plan].tokens}
										</Table.Cell>
										<Table.Cell className='flex flex-row gap-4'>
											<ManagePlanModal action='Edit' apiID={api._id} currPlanName={plan} planInfo={apiPlans[plan]} handleUpdates={handleUpdates}/>
											<DeleteEntityModal entity={'plan'} apiID={api._id} planName={plan} handleUpdates={handleUpdates}/>
										</Table.Cell>
									</Table.Row>
								))
							})()
						}
						</Table.Body>
					</Table>
				</div>
			))
			}
		</div>
	);
}