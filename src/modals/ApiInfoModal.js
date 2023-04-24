import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { Modal as ModalUI, Badge } from "flowbite-react";

export default function ApiInfoModal({
  icon = "",
  name,
  description,
  imageUrl,
  link,
  pricePerToken,
  subapis,
}) {
  // STATE VARIABLES
  const [showModal, setShowModal] = useState(false);
  const infoVarMap = {
    Description: description,
    "Image URL": imageUrl,
    Documentation: link,
    "Price per token": pricePerToken,
  };

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        className="transition ease-in-out duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-lg dark:shadow-black/50 p-6 border rounded-xl dark:border-gray-700 hover:cursor-pointer"
      >
        <div className="md:flex md:items-start md:-mx-4">
          {icon && (
            <span className="inline-block p-2 text-orange-500 bg-orange-100 rounded-xl md:mx-4 dark:text-white">
              <FontAwesomeIcon
                icon={icon}
                className="text-orange-500"
                size="2xl"
              />
            </span>
          )}
          <div className="mt-4 md:mx-4 md:mt-0">
            <h1 className="text-xl font-medium text-gray-700 capitalize dark:text-white">
              {name}
            </h1>
            <p className="mt-3 text-gray-500 dark:text-gray-300">
              {description}
            </p>
          </div>
        </div>
      </div>

      {showModal && (
        <ModalUI
          dismissible={true}
          show={showModal}
          className="backdrop-blur-md"
          onClose={() => {
            setShowModal(false);
          }}
          size="3xl"
        >
          <ModalUI.Header>{name}</ModalUI.Header>

          <ModalUI.Body>
            <div className="grid grid-cols-10 gap-4 text-md">
              {Object.keys(infoVarMap).map((info) => (
                <>
                  <div className="col-span-2">
                    <p className="font-medium dark:text-white">{info}</p>
                  </div>
                  <div className="col-span-8">
                    <p className="text-slate-700 dark:text-slate-100">
                      {infoVarMap[info] ? infoVarMap[info] : "-"}
                    </p>
                  </div>
                </>
              ))}

              <div className="col-span-2">
                <p className="font-medium dark:text-white">Sub API's</p>
              </div>
              <div className="col-span-8 flex flex-row gap-2">
                {subapis.length > 0
                  ? subapis.map((subapi) => (
                      <Badge color="info" size="sm">
                        {subapi.name}
                      </Badge>
                    ))
                  : "-"}
              </div>
            </div>
          </ModalUI.Body>
        </ModalUI>
      )}
    </>
  );
}
