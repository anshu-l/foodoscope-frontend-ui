import React, { useState, useEffect } from 'react'
import { Table, Button } from 'flowbite-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import axios from '../api/axios';
import CreateSubModal from '../modals/CreateSubModal';
import DeleteEntityModal from '../modals/DeleteEntityModal';

export default function UsersList({users, apisList, handleUpdates}) {
	const { getToken, getProfile, logout } = useAuth();
	const navigate = useNavigate();
	const userInfo = getProfile();
	// console.log(userInfo, 'UsersList');

	const manageModerator = async function (userID, isMod) {
		// sets or removes a user as Moderator

		try { 
			const manageMod = async () => {
				const token = await getToken()
				const result = await axios.patch(`/users/${userID}`, 
					{
						'isModerator': isMod
					},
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
          }  
        );
			};
			await manageMod();
			await handleUpdates();
		}
		catch {
			console.log("ERROR: While making moderator")
		}
	}

	const showDeleteUserButton = function(user, listedUser) {
		// user: 				the user who is operating the application
		// listedUser: 	user under consideration from list of users
		if ('isAdmin' in user && user.isAdmin) {		// user is admin
			return true
		}	
		else if ('isModerator' in user)	{						// user is moderator
			// check if listedUser is moderator, don't show delete button in that case
			if ('isModerator' in listedUser && listedUser.isModerator) return false;
		}
		return true;
	}

	const showCreateSubButton = function(user, listedUser) {
		// if user is admin, show edit button on all other users
		// if user is moderator, only show edit button if the
		// listed user is not moderator
		if (('isAdmin' in user && user.isAdmin)) {
			return true;
		}
		if ('isModerator' in user && user.isModerator) {
			return !('isModerator' in listedUser && listedUser.isModerator);
		}
		return true;
	}

	const manageModeratorButton = function(user, listedUser) {
		if ('isAdmin' in user && user.isAdmin) {	// only admin can manage moderator
			// if current user is moderator
			// show option to remove
			// else show option to add as moderator
			if ('isModerator' in listedUser && listedUser.isModerator) {
				return 'Remove Moderator';
			}
			return 'Make Moderator';
		}
		return false;
	}

	return (
		<div className="w-full">
			<div className="text-2xl font-semibold mb-6">
				All Users
			</div>
			<Table hoverable={true} className="w-full">
				
				{/* Table Head */}
				<Table.Head>
					<Table.HeadCell>
						Type
					</Table.HeadCell>
					<Table.HeadCell>
						User email
					</Table.HeadCell>
					<Table.HeadCell>
						Subscribed API's
					</Table.HeadCell>
					<Table.HeadCell>
						<span className="sr-only">
							CreateSub
						</span>
					</Table.HeadCell>
				</Table.Head>
				
				{/* Table Body */}
				<Table.Body className="divide-y">
				{
					(() => 
					{
						if ((users).length == 0) {
							return <Table.Row className="bg-white dark:border-gray-700 dark:bg-gray-800">
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									No Record Found
								</Table.Cell>
							</Table.Row>
						}
						return users.map(user => (
							<Table.Row key={user._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									{	
										(() => {
											if (user.isAdmin) return 'Admin';
											if (user.isModerator) return 'Moderator';
											return 'User';
										})()
									}
								</Table.Cell>
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									{user.email}
								</Table.Cell>
								<Table.Cell>
									{
										(() => {
											const subscriptionsName = Object.keys(user.subscriptions);
											if (subscriptionsName.length === 0) {
												return 'None';
											} 
											return <span className="text-black">{subscriptionsName.join(', ')}</span> 
										})()
									}
								</Table.Cell>
								<Table.Cell>
									<div className='flex flex-row gap-2'>
										{ showCreateSubButton(userInfo, user) &&
											<CreateSubModal user={user} apisList={apisList} handleUpdates={handleUpdates} />
										}
										{ manageModeratorButton(userInfo, user) &&
											<Button 
												size="sm" color="light"
												onClick={() => manageModerator(user._id, !user.isModerator)} 
												className="border-2 border-orange-600 text-orange-600 hover:text-white hover:bg-orange-600 " 
											>
												{
													manageModeratorButton(userInfo, user)
												}
											</Button>
										}
										{ showDeleteUserButton(userInfo, user) &&
											<DeleteEntityModal entity='user' userID={user._id} handleUpdates={handleUpdates}/>
										}
									</div>
								</Table.Cell>
							</Table.Row>
						))
					})()
				}
				</Table.Body>
			</Table>

		</div>
	)
}
