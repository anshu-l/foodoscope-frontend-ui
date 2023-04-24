import React from "react";
import { Sidebar } from "flowbite-react";

export default function AdminSidebar({ handleShowType }) {
  return (
    <div className="w-fit h-full border-r-2 dark:border-r-slate-600">
      <Sidebar aria-label="Sidebar with multi-level dropdown">
        <Sidebar.Items>
          <Sidebar.ItemGroup>
            <Sidebar.Item
              className="hover:cursor-pointer"
              onClick={() => {
                handleShowType(0);
              }}
            >
              <span className="text-lg text-orange-600">Pending Requests</span>
            </Sidebar.Item>
            <Sidebar.Item
              className="hover:cursor-pointer"
              onClick={() => {
                handleShowType(1);
              }}
            >
              <span className="text-lg">All Users</span>
            </Sidebar.Item>
            <Sidebar.Item
              className="hover:cursor-pointer"
              onClick={() => {
                handleShowType(2);
              }}
            >
              <span className="text-lg">API Catalog</span>
            </Sidebar.Item>
          </Sidebar.ItemGroup>
        </Sidebar.Items>
      </Sidebar>
    </div>
  );
}
