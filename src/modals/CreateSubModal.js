import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import Modal from "react-modal";
import { Modal as ModalUI, Button, Label, Select, Alert } from "flowbite-react";
import axios from "../api/axios";

export default function CreateSubModal({ user, apisList, handleUpdates }) {
  const [showModal, setShowModal] = useState(false);
  const [apiSelect, setApiSelect] = useState("");
  const [planSelect, setPlanSelect] = useState("");
  const [typeSelect, setTypeSelect] = useState("");
  const { getToken, logout } = useAuth();
  const [error, showError] = useState(false);

  const getApi = (apisList, apiSelect) => {
    return apisList.find((api) => api.name == apiSelect);
  };

  const getApiPlans = (apisList, apiSelect) => {
    return getApi(apisList, apiSelect)?.plans;
  };

  const getApiTypes = (apisList, apiSelect, planSelect) => {
    // check if the given api subscription type supports the selected plan
    const apiPlan = getApiPlans(apisList, apiSelect)[planSelect];
    // console.log(getApiPlans(apisList, apiSelect));
    let type = [];
    if ("duration" in apiPlan) type.push("duration");
    if ("tokens" in apiPlan) type.push("tokens");
    return type;
  };

  const handleSelection = (event, setFunction) => {
    showError(false);
    const value = event.target.value;
    // if we have selected the api
    // enable the remaining two options
    setFunction(value);
  };

  const resetValues = () => {
    setApiSelect("");
    setPlanSelect("");
    setTypeSelect("");
  };

  const handleSubmission = async () => {
    if (!apiSelect || !planSelect || !typeSelect) showError(true);
    else {
      const token = await getToken();
      try {
        const response = await axios
          .patch(
            `/users/${user._id}/subscriptions`,

            {
              apiName: apiSelect,
              planName: planSelect,
              subscriptionType: typeSelect,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          )
          .catch(async (error) => {
            console.log(error);
            if (error.response.status === 401) {
              logout();
            } else {
              // show error in case there is
              showError(true);
            }
          });

        // on sucessful submission, close modal, update userList
        if (response.status == 200) {
          resetValues();
          setShowModal(false);
          handleUpdates();
        }
      } catch {
        console.log("ERROR: While creating subscription");
      }
    }
  };

  return (
    <>
      <Button
        size="sm"
        color="light"
        className="border-2 border-blue-700 text-blue-700 hover:text-white hover:bg-blue-700"
        onClick={() => {
          setShowModal(true);
        }}
      >
        Create Subscription
      </Button>

      {showModal && (
        <Modal
          isOpen={showModal}
          contentLabel="Create subscription"
          className="border-none"
          ariaHideApp={false}
        >
          <ModalUI
            dismissible={true}
            show={showModal}
            onClose={() => {
              resetValues();
              setShowModal(false);
            }}
          >
            <ModalUI.Header>Create Subscription</ModalUI.Header>
            <ModalUI.Body>
              <div className="flex flex-col gap-4">
                <div>
                  <Label
                    htmlFor="api"
                    value="Select API Name"
                    className="mb-2"
                  />
                  <Select
                    onChange={(event) => handleSelection(event, setApiSelect)}
                    id="api"
                    required={true}
                  >
                    <option value={""} className="text-gray-600">
                      -
                    </option>
                    {apisList.map((api) => (
                      <option value={api.name} key={api._id}>
                        {api.name}
                      </option>
                    ))}
                  </Select>
                </div>

                <div>
                  <Label htmlFor="plan" value="Select Plans" className="mb-2" />
                  <Select
                    onChange={(event) => handleSelection(event, setPlanSelect)}
                    id="plan"
                    required={true}
                  >
                    <option value={""} className="text-gray-600">
                      -
                    </option>
                    {apiSelect &&
                      Object.keys(getApiPlans(apisList, apiSelect)).length &&
                      // if an api has been selected and there are plans for it
                      Object.keys(getApiPlans(apisList, apiSelect)).map(
                        (planName) => (
                          <option value={planName} key={planName}>
                            {planName}
                          </option>
                        )
                      )}
                  </Select>
                </div>

                <div>
                  <Label
                    htmlFor="type"
                    value="Select Subscription Type"
                    className="mb-2"
                  />
                  <Select
                    onChange={(event) => handleSelection(event, setTypeSelect)}
                    id="type"
                    required={true}
                  >
                    <option value={""} className="text-gray-600">
                      -
                    </option>
                    {planSelect &&
                      getApiTypes(apisList, apiSelect, planSelect).length &&
                      // if an api has been selected and there are plans for it
                      getApiTypes(apisList, apiSelect, planSelect).map(
                        (type) => (
                          <option value={type} key={type}>
                            {type}
                          </option>
                        )
                      )}
                  </Select>
                </div>

                {error && (
                  <Alert color="failure">
                    <span>
                      <span className="font-medium">Error!</span> While creating
                      subscription
                    </span>
                  </Alert>
                )}
              </div>
            </ModalUI.Body>
            <ModalUI.Footer>
              <Button onClick={handleSubmission}>Create</Button>
            </ModalUI.Footer>
          </ModalUI>
        </Modal>
      )}
    </>
  );
}
