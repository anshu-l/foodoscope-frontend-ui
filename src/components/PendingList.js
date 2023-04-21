import React, { useState, useEffect } from 'react'
import { Table, Button } from 'flowbite-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from "react-router-dom";
import axios from '../api/axios';
import DeleteEntityModal from '../modals/DeleteEntityModal';

export default function PendingList({pendingTokenRequests, handleUpdates}) {
	const { getToken, getProfile, logout } = useAuth();
	const navigate = useNavigate();
	const userInfo = getProfile();

	const acceptRequest = async (userID, requestTokens) => {
		// Deletes user request for tokens
		
		try {
      const accReq = async (requestTokens) => {
        const token = getToken()
        const result = await axios.put(`/users/${userID}`, 
					{
						'status': 'true',
						'requestTokens': requestTokens
					},
          {
            headers: {
							// add the authorization 
							'Authorization': `Bearer ${token}` 
            },

          }
        ).catch(async error => 
          {
            if (error.response.status === 401) {
              // Unauthorized, token invalid
							logout();
            }
          }  
        );
      };
      await accReq(requestTokens);
			await handleUpdates();
    }
    catch {
      console.log("ERROR: While deleting user's request for tokens from server")
    }
	}

	return (
		<div className="w-full h-full">
			<div className="text-2xl font-semibold mb-6">
				Pending Requests
			</div>

			{ (pendingTokenRequests).length == 0 ?
					<div className='flex items-center justify-center h-full w-full text-gray-500'>
						<p className='text-2xl'>No Record Found</p>
					</div>
				:
				<Table hoverable={true} className="w-full">
					{/* Table Head */}
					<Table.Head>
						<Table.HeadCell>
							User Email
						</Table.HeadCell>
						<Table.HeadCell>
							Requested Tokens
						</Table.HeadCell>
						<Table.HeadCell>
							<span className="sr-only">
								Options
							</span>
						</Table.HeadCell>
					</Table.Head>
					
					{/* Table Body */}
					<Table.Body className="divide-y">
						{ pendingTokenRequests.map(user => (
							<Table.Row key={user._id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									{user.email}
								</Table.Cell>
								<Table.Cell className="whitespace-nowrap text-gray-900 dark:text-white">
									{user.requestTokens}
								</Table.Cell>
								<Table.Cell>
									<div className='flex flex-row gap-2'>
										<Button 
											size="sm" color="success"
											onClick={() => acceptRequest(user._id, user.requestTokens)} 
										>
											Accept request
										</Button>
										<DeleteEntityModal entity='request' userID={user._id} handleUpdates={handleUpdates}/>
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
