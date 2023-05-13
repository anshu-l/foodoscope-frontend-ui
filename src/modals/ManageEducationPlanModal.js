import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Modal as ModalUI,
  Button,
  Alert,
  Label,
  Spinner,
  TextInput,
} from "flowbite-react";
import axios from "../api/axios";

// entity is a string
export default function ManageEducationPlanModal({
  type,
  userInfo,
  endDate,
  handleUpdates,
}) {
  console.log(type);
  // VARIABLES
  const { getToken, logout } = useAuth();
  // MAPPING
  const typeContentMap = {
    create: {
      button: "Make Educational",
      submitButtonStatic: "Create",
      submitButtonLoading: "Creating",
      label: "Select Date",
      heading: "Create Educational Plan for User",
      message: "Please select the date which you want to set for the user",
    },
    update: {
      button: "Update Educational",
      submitButtonStatic: "Update",
      submitButtonLoading: "Updating",
      label: "Update Date",
      heading: "Update and Delete the Educational Plan",
      message:
        "You can either update the end date for the educational plan, or delete the user's access to educational plan",
    },
  };

  // endDate calculation
  let endDateStr = "";
  if (endDate) {
    const endDateObj = new Date(endDate);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are zero-based, so we add 1
    const day = date.getDate().toString().padStart(2, "0");
    endDateStr = year + "-" + month + "-" + day;
  }

  // STATE VARIABLES
  const [loading, setLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState(endDateStr); // TODO change this

  //   PUT: /users/:userId
  //   body:
  //   "educationalAccount" : boolean [optional],
  //   "endDate" : time epoch [optional]

  // FUNCTIONS
  const handleSubmission = async (deletePlan = false) => {
    // handles submission on clicking button
    setLoading(true);

    let data;
    if (deletePlan) {
      data = {
        educationalAccount: false,
      };
    } else {
      const dateParts = date.split("-");
      const year = parseInt(dateParts[0]);
      const month = parseInt(dateParts[1]) - 1;
      const day = parseInt(dateParts[2]);
      const dateObj = new Date(year, month, day);
      const epoch = dateObj.getTime();

      data = {
        educationalAccount: true,
        endDate: epoch,
      };
    }

    const header = {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    };

    const catchFunc = async (error) => {
      if (error.response.status === 401) {
        logout();
      } else {
        setShowError(true);
        console.log(error);
      }
    };

    try {
      // create data from state variables
      const response = await axios
        .patch(`/users/${userInfo._id}`, data, header)
        .catch(catchFunc);

      // on sucessful submission, close modal, carry out updates
      if (response.status == 200) {
        setDate("");
        setShowModal(false);
        setShowError(false);
        handleUpdates();
      }
    } catch {
      console.log("ERROR: While managing educational plan");
    }
    setLoading(false);
  };

  console.log(date);

  return (
    <>
      {userInfo.isModerator ? (
        <Button disabled={true} color="gray" className="w-44">
          Already Educational
        </Button>
      ) : (
        <Button
          onClick={() => {
            setShowModal(true);
          }}
          className="w-44"
        >
          {typeContentMap[type].button}
        </Button>
      )}

      {showModal && (
        <ModalUI
          dismissible={true}
          show={showModal}
          className="backdrop-blur-md"
          onClose={() => {
            setDate("");
            setShowModal(false);
            setShowError(false);
          }}
        >
          {console.log(typeContentMap)}
          <ModalUI.Header>{typeContentMap[type].heading}</ModalUI.Header>
          <ModalUI.Body>
            <div className="flex flex-col gap-4">
              <p>{typeContentMap[type].message}</p>
              <Label
                htmlFor="date"
                value={typeContentMap[type].label}
                className="-mb-2"
              />
              {console.log(endDate)}
              {endDate ? (
                <input
                  type="date"
                  id="date"
                  required={true}
                  onChange={(event) => setDate(event.target.value)}
                />
              ) : (
                <input
                  type="date"
                  id="date"
                  value={date}
                  required={true}
                  onChange={(event) => setDate(event.target.value)}
                />
              )}

              {showError && (
                <Alert color="failure">
                  <span>
                    <span className="font-medium">Error!</span> While submission
                  </span>
                </Alert>
              )}
            </div>
          </ModalUI.Body>
          <ModalUI.Footer>
            <Button
              onClick={() => {
                handleSubmission();
                setLoading(true);
              }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    aria-label="Left-aligned spinner example"
                    size="xs"
                  />
                  <span className="pl-3">
                    {typeContentMap[type].submitButtonStatic}
                  </span>
                </>
              ) : (
                <>{typeContentMap[type].submitButtonStatic}</>
              )}
            </Button>
            {type == "update" && (
              <Button
                color="failure"
                onClick={() => {
                  handleSubmission(true);
                  setLoading(true);
                }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner
                      aria-label="Left-aligned spinner example"
                      size="xs"
                    />
                    <span className="pl-3">Deleting</span>
                  </>
                ) : (
                  <>Delete Plan</>
                )}
              </Button>
            )}
          </ModalUI.Footer>
        </ModalUI>
      )}
    </>
  );
}
