import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Modal from "react-modal";
import {
  Modal as ModalUI,
  Button,
  Alert,
  Label,
  TextInput,
} from "flowbite-react";
import axios from "../api/axios";

// entity is a string
export default function ManagePlanModal({
  action,
  apiID,
  currPlanName = "",
  planInfo = {},
  updateApiList = "",
  updateUserList = "",
  handleUpdates,
}) {
  const [showModal, setShowModal] = useState(false);
  const [price, setPrice] = useState(planInfo?.price ? planInfo.price : "");
  const [planName, setPlanName] = useState(currPlanName);
  const [duration, setDuration] = useState(
    planInfo?.duration ? planInfo.duration : ""
  );
  const [tokens, setTokens] = useState(planInfo?.tokens ? planInfo.tokens : "");

  const { getToken, getProfile, logout } = useAuth();
  const [error, showError] = useState(false);
  const color = action == "Create" ? "blue" : "yellow";

  const resetValues = () => {
    setPrice("");
    setPlanName("");
    setDuration("");
    setTokens("");
  };

  const handleSelection = (event, setFunction) => {
    showError(false);
    const value = event.target.value;
    // if we have selected the api
    // enable the remaining two options
    // console.log(value);
    setFunction(value);
  };

  const handleSubmission = async (
    action,
    apiID,
    price,
    planName,
    duration,
    tokens
  ) => {
    if (action == "Create") {
      try {
        console.log(`/apis/${apiID}/plans`);
        const response = await axios
          .post(
            `/apis/${apiID}/plans`,
            {
              price,
              planName,
              duration,
              tokens,
            },
            {
              headers: {
                Authorization: `Bearer ${getToken()}`,
              },
            }
          )
          .catch(async (error) => {
            if (error.response.status === 401) {
              logout();
            } else {
              // show error in case there is
              showError(true);
            }
          });

        // on sucessful submission
        // close modal
        // carry out updates
        if (response.status == 200) {
          resetValues();
          handleUpdates();
          setShowModal(false);
        }
      } catch {
        console.log("ERROR: While creating plans");
      }
    } else if (action == "Edit") {
      try {
        const data = {
          price,
          planName,
          duration,
          tokens,
        };

        const response = await axios
          .patch(`/apis/${apiID}/plans/`, data, {
            headers: {
              Authorization: `Bearer ${getToken()}`,
            },
          })
          .catch(async (error) => {
            if (error.response.status === 401) {
              logout();
            } else {
              // show error in case there is
              showError(true);
            }
          });

        // on sucessful submission
        // close modal
        // carry out updates
        if (response.status == 200) {
          setShowModal(false);
          handleUpdates();
        }
      } catch {
        console.log("ERROR: While editing plans");
      }
    }
  };

  return (
    <>
      <Button
        size="sm"
        color="light"
        className={`border-2 border-${color}-700 text-${color}-700 hover:text-white hover:bg-${color}-700`}
        onClick={() => {
          setShowModal(true);
        }}
      >
        {action} Plan
      </Button>

      {showModal && (
        <Modal
          isOpen={showModal}
          contentLabel="Delete "
          className="border-none"
          ariaHideApp={false}
        >
          <ModalUI
            dismissible={true}
            show={showModal}
            onClose={() => {
              // resetValues();
              setShowModal(false);
            }}
          >
            <ModalUI.Header>{action} Plan</ModalUI.Header>
            <ModalUI.Body>
              <div className="flex flex-col gap-4">
                <div>
                  <Label htmlFor="price" value="Price" className="mb-2" />
                  <TextInput
                    id="price"
                    value={price}
                    required={action == "Create"} // CHANGE it to be based on whether create or delete
                    onChange={(event) => handleSelection(event, setPrice)}
                  />
                </div>

                <div>
                  <Label
                    htmlFor="planName"
                    value="Plan Name"
                    className="mb-2"
                  />
                  <TextInput
                    id="planName"
                    value={planName}
                    required={action == "Create"}
                    onChange={(event) => handleSelection(event, setPlanName)}
                  />
                </div>

                <div>
                  <Label htmlFor="duration" value="Duration" className="mb-2" />
                  <TextInput
                    id="duration"
                    value={duration}
                    required={action == "Create"}
                    onChange={(event) => handleSelection(event, setDuration)}
                  />
                </div>

                <div>
                  <Label htmlFor="tokens" value="Tokens" className="mb-2" />
                  <TextInput
                    id="tokens"
                    value={tokens}
                    required={action == "Create"}
                    onChange={(event) => handleSelection(event, setTokens)}
                  />
                </div>

                {error && (
                  <Alert color="failure">
                    <span>
                      <span className="font-medium">Error!</span> While
                      submission
                    </span>
                  </Alert>
                )}
              </div>
            </ModalUI.Body>
            <ModalUI.Footer>
              <Button
                onClick={() =>
                  handleSubmission(
                    action,
                    apiID,
                    price,
                    planName,
                    duration,
                    tokens
                  )
                }
              >
                {action}
              </Button>
            </ModalUI.Footer>
          </ModalUI>
        </Modal>
      )}
    </>
  );
}
