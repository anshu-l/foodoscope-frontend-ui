import { Table, Button } from 'flowbite-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import axios from '../api/axios';
import CreateSubModal from '../modals/CreateSubModal';
import DeleteEntityModal from '../modals/DeleteEntityModal';

export default function UsersList({users, handleUpdates}) {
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

	const manageModeratorState = function(user, listedUser) {
		// returns
		// 0 -> don't show the button
		// 1 -> show create moderator
		// 2 -> show remove moderator 

		if ('isAdmin' in user && user.isAdmin) {	// only admin can manage moderator
			// if current user is moderator
			// show option to remove
			// else show option to add as moderator
			if ('isModerator' in listedUser && listedUser.isModerator) {
				return 2;
			}
			return 1;
		}
		return 0;
	}

	return (
		<div className="w-full h-full">
			<div className="text-2xl font-semibold mb-6">
				All Users
			</div>

			{ (users).length == 0 ?
					<div className='flex items-center justify-center h-full w-full text-gray-500'>
						<p className='text-2xl'>No Record Found</p>
					</div>
				:
				<Table hoverable={true} className="w-full">	
					{/* Table Head */}
					<Table.Head>
						<Table.HeadCell>
							Type
						</Table.HeadCell>
						<Table.HeadCell>
							Verification Status
						</Table.HeadCell>
						<Table.HeadCell>
							User email
						</Table.HeadCell>
						<Table.HeadCell>
							Tokens Remaining
						</Table.HeadCell>
						<Table.HeadCell>
							<span className="sr-only">
								CreateSub
							</span>
						</Table.HeadCell>
					</Table.Head>
					
					{/* Table Body */}
					<Table.Body className="divide-y">
						{ users.map(user => (
								<Table.Row key={user._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
									<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
										{	
											user.isModerator ? 
											<p className='font-medium text-pink-500'>Moderator</p> 
											: 
											<p className='font-medium text-blue-600'>User</p> 
										}
									</Table.Cell>
									<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
										{user.verified ? 
											<p className='font-medium text-green-600'>Verified</p> 
											: 
											<p className='font-medium text-red-600'>Not Verified</p> 
										}
									</Table.Cell>
									<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
										{user.email}
									</Table.Cell>
									<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
										{user.tokens}
									</Table.Cell>
									<Table.Cell>
										<div className='flex flex-row gap-2'>
											{ manageModeratorState(userInfo, user) &&
												<Button 
													size="sm" color={manageModeratorState(userInfo, user) == 1 ? 'purple' : 'warning'}
													onClick={() => manageModerator(user._id, !user.isModerator)} 
												>
													{ manageModeratorState(userInfo, user) == 1 ? 'Make Moderator' : 'Remove Moderator' }
												</Button>
											}
											{ showDeleteUserButton(userInfo, user) && manageModeratorState(userInfo, user) == 1 &&
												<DeleteEntityModal entity='user' userID={user._id} handleUpdates={handleUpdates}/>
											}
										</div>
									</Table.Cell>
								</Table.Row>
							))
						}
					</Table.Body>
				</Table>
			}

		</div>
	)
}
