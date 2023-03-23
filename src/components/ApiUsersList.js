import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import { Table, Button } from 'flowbite-react';
import axios from '../api/axios';
import DeleteEntityModal from '../modals/DeleteEntityModal';

export default function ApiUsersList({apiName, apiUsersData, apiID, handleUpdates}) {

	return (
		<div className="w-full">
			<div className="mb-6">
				<p className='text-2xl'>API name: <span className="font-bold">{apiName}</span></p>
			</div>
			<Table hoverable={true} className="w-full">
				
				<Table.Head>
					<Table.HeadCell>
						User email
					</Table.HeadCell>
					<Table.HeadCell>
						Plan Name
					</Table.HeadCell>
					<Table.HeadCell>
						Status
					</Table.HeadCell>
					<Table.HeadCell>
						Tokens
					</Table.HeadCell>
					<Table.HeadCell>
						Duration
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
						if ((apiUsersData).length == 0) {
							return <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									No Record Found
								</Table.Cell>
							</Table.Row>
						}
						return apiUsersData.map(user => {
							return user.subscriptions[apiName].map(sub => 
								<Table.Row key={user._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									{user.email}
								</Table.Cell>
								<Table.Cell>
									{sub['planName']}
								</Table.Cell>
								<Table.Cell>
									{sub['status']}
								</Table.Cell>
								<Table.Cell>
									{sub['tokens']}
								</Table.Cell>
								<Table.Cell>
									{sub['duration']}
								</Table.Cell>
								<Table.Cell>
									<DeleteEntityModal 
										entity='subscription' 
										userID={user._id} 
										subID={sub._id} 
										apiName={apiName} 
										handleUpdates={handleUpdates}
									/> 
								</Table.Cell>
							</Table.Row>
							)
						})
					})()
				}
				</Table.Body>
			</Table>

		</div>
	)
}
