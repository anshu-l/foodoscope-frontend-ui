import React from 'react'
import { Sidebar } from 'flowbite-react';

export default function AdminSidebar({ apisList, handleFetchApiUsers, handleShowType }) {
	return (
		<div className="w-fit h-full border-r-2">
			<Sidebar 
				aria-label="Sidebar with multi-level dropdown"
			>
				<Sidebar.Items>
					<Sidebar.ItemGroup>
						<Sidebar.Item 
							onClick={() => {
								handleShowType(0);
							}}
						>
							All Users
						</Sidebar.Item>
						<Sidebar.Collapse
							label="Users by API"
						>
							{
								(apisList.length == 0)
								? <Sidebar.Item className="text-gray-600">
										No API's found
									</Sidebar.Item>
								: apisList.map(api => (
									<Sidebar.Item 
										key={api._id} 
										onClick={() => {
											handleFetchApiUsers(api);
											handleShowType(1);
										}}
									>
										{api.name}
									</Sidebar.Item>
								))
							}
						</Sidebar.Collapse>
					</Sidebar.ItemGroup>
					<Sidebar.ItemGroup>
						<Sidebar.Item
							onClick={() => {
								handleShowType(2);
							}}
						>
							API Catalog
						</Sidebar.Item>
					</Sidebar.ItemGroup>
				</Sidebar.Items>
			</Sidebar>
		</div>
	)
}
