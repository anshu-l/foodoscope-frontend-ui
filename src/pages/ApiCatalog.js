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
			<div className='flex flex-row items-center justify-between mb-4'>
				<p className='text-2xl font-semibold dark:text-white'>API Catalog</p>
				<ManageAPIModal action='Create'/>
			</div>
			{	apisList.map(api => (
				<div key={api._id} className='mb-4'>
					<div className="flex flex-row border dark:border-slate-700 py-4 px-4 rounded-md justify-between mb-3">
						<p className='text-xl dark:text-white font-bold'>{api.name}</p>
						<div className="flex flex-row gap-4">
							{/* <ManagePlanModal action='Create' apiID={api._id} handleUpdates={handleUpdates}/>
							<ManageAPIModal action='Edit' apiID={api._id} handleUpdates={handleUpdates}/>
							<DeleteEntityModal entity={'API'} apiID={api._id} handleUpdates={handleUpdates}/> */}
						</div>
					</div>

					{(Object.keys(api.subapis).length == 0) ?

						<div className='flex items-center justify-center mt-8 h-full w-full text-gray-500'>
							<p>No Endpoints Found</p>
						</div>
						:
						<Table hoverable={true} className="w-full">
							<Table.Head>
								<Table.HeadCell>
									Endpoint Name
								</Table.HeadCell>
								<Table.HeadCell>
									URL
								</Table.HeadCell>
								<Table.HeadCell>
									<span className="sr-only">
										Edit
									</span>
								</Table.HeadCell>
							</Table.Head>

							<Table.Body className="divide-y">
							{ api.subapis.map(subAPI => (
								<Table.Row key={subAPI._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
									<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
										{subAPI.name}
									</Table.Cell>
									<Table.Cell>
										{subAPI.url}
									</Table.Cell>
									<Table.Cell className='flex flex-row gap-4'>
										{/* <ManagePlanModal action='Edit' apiID={api._id} currPlanName={plan} planInfo={apiPlans[plan]} handleUpdates={handleUpdates}/>
										<DeleteEntityModal entity={'plan'} apiID={api._id} planName={plan} handleUpdates={handleUpdates}/> */}
									</Table.Cell>
								</Table.Row>
								))
							}
							</Table.Body>
						</Table>
					}

				</div>
			))
			}
		</div>
	);
}