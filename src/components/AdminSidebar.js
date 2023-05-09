import React, { useEffect, useState } from "react";
import { Sidebar, Dropdown } from "flowbite-react";
import CSVUploadModal from "../modals/CSVUploadModal";

export default function AdminSidebar({ handleShowType }) {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleScreenSize() {
      setScreenWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleScreenSize);
    return () => {
      window.removeEventListener("resize", handleScreenSize);
    };
  }, []);

  return (
    <>
      {screenWidth < 1024 ? (
        <div className="p-6 bg-gray-100 dark:bg-slate-700">
          <Dropdown
            label="Dashboard Options"
            dismissOnClick={false}
            placement="bottom"
          >
            <Dropdown.Item
              className="hover:cursor-pointer"
              onClick={() => {
                handleShowType(0);
              }}
            >
              <span className="text-orange-600">Pending Requests</span>
            </Dropdown.Item>
            <Dropdown.Item
              className="hover:cursor-pointer"
              onClick={() => {
                handleShowType(1);
              }}
            >
              All Users
            </Dropdown.Item>
            <Dropdown.Item
              className="hover:cursor-pointer"
              onClick={() => {
                handleShowType(2);
              }}
            >
              API Catalog
            </Dropdown.Item>
          </Dropdown>
        </div>
      ) : (
        <div className="w-fit h-full border-r-2 dark:border-r-slate-600">
          <Sidebar aria-label="Sidebar with multi-level dropdown">
            <Sidebar.Items>
              <p className="text-center text-xl my-4 dark:text-white">
                Dashboard Options
              </p>
              <Sidebar.ItemGroup>
                <Sidebar.Item
                  className="hover:cursor-pointer"
                  onClick={() => {
                    handleShowType(0);
                  }}
                >
                  <span className="font-medium text-orange-500">
                    Pending Requests
                  </span>
                </Sidebar.Item>
                <Sidebar.Item
                  className="hover:cursor-pointer"
                  onClick={() => {
                    handleShowType(1);
                  }}
                >
                  <span className="font-medium">All Users</span>
                </Sidebar.Item>
                <Sidebar.Item
                  className="hover:cursor-pointer"
                  onClick={() => {
                    handleShowType(2);
                  }}
                >
                  <span className="font-medium">API Catalog</span>
                </Sidebar.Item>
                
                {/* Collapsable Sidebar, contains CSV Options */}
                <Sidebar.Collapse label="CSV User Tools">
                  <CSVUploadModal type={1} callToAction="Add to Educational Plan"/>
                  <CSVUploadModal type={-1} callToAction="Delete from EduPlan"/>
                  <CSVUploadModal type={-2} callToAction="Delete Users"/>
                </Sidebar.Collapse>
              </Sidebar.ItemGroup>
            </Sidebar.Items>
          </Sidebar>
        </div>
      )}
    </>
  );
}
