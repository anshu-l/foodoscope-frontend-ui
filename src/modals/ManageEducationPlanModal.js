import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import {
  Modal as ModalUI,
  Button,
  Alert,
  Label,
  TextInput,
  Spinner,
} from "flowbite-react";
import axios from "../api/axios";

// entity is a string
export default function ManageEducationPlanModal({
  type,
  userID,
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

  // STATE VARIABLES
  const [loading, setLoading] = useState(false);
  const [showError, setShowError] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [date, setDate] = useState(endDate); // TODO change this

  //   PUT: /users/:userId
  //   body:
  //   "educationalAccount" : boolean [optional],
  //   "endDate" : time epoch [optional]

  // FUNCTIONS
  const handleSubmission = async (deletePlan=false) => {
    // handles submission on clicking button
    setLoading(true);
    
    let data;
    if (deletePlan) {
      data = {
        educationalPlan: false,
      };
    } else {
      data = {
        educationalPlan: true,
        endDate: date,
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
        .put(`/users/${userID}`, data, header)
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
      {console.log()}
      <Button
        onClick={() => {
          setShowModal(true);
        }}
        className="w-40"
      >
        {typeContentMap[type].button}
      </Button>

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
              <input
                type="date"
                id="date"
                required={true}
                onChange={(event) => setDate(event.target.value)}
              />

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
                handleSubmission(userID);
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
                onClick={() => handleSubmission(true)}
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
