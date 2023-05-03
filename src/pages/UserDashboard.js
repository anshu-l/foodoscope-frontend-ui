import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Navigation from "../components/Navigation";
import { useNavigate } from "react-router-dom";
import { Alert, Badge, Button, TextInput, Spinner } from "flowbite-react";
import axios from "../api/axios";
import DeleteEntityModal from "../modals/DeleteEntityModal";
import GenerateAPIModal from "../modals/GenerateAPIKeyModal";
import ApiInfoModal from "../modals/ApiInfoModal";

const TokenInfo = ({ userInfo }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-8 px-10 rounded-md border bg-white dark:border-slate-500 dark:bg-slate-700 dark:text-white shadow-lg bg-opacity-75 dark:bg-opacity-75 backdrop-blur-sm dark:backdrop-blur-sm">
      <p className="text-2xl">Remaining Tokens</p>
      <p className="text-6xl font-extrabold">{userInfo.tokens}</p>
      {"requestTokens" in userInfo && (
        <Badge color="warning" size="md" className="mt-4 w-fit">
          You have requested for {userInfo.requestTokens} more tokens
        </Badge>
      )}
    </div>
  );
};

const KeyManagement = ({
  userInfo,
  DeleteEntityModal,
  GenerateAPIModal,
  handleUpdates,
}) => {
  return (
    <div className="flex flex-col w-full justify-center gap-4 py-8 px-10 bg-white dark:bg-slate-700 rounded-md border dark:border-slate-500 bg-opacity-75 dark:bg-opacity-75 backdrop-blur-sm dark:backdrop-blur-sm">
      {userInfo && "apiKey" in userInfo ? (
        <div className="flex gap-4 items-center justify-between">
          <p className="text-gray-600 dark:text-gray-200 w-3/4">
            You have a pre-existing API key. You can revoke your API key if you
            have lost your existing API key or want to generate a new one
          </p>
          <DeleteEntityModal entity="key" handleUpdates={handleUpdates} />
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <p className="text-gray-600 dark:text-gray-200 w-3/4">
            You don't have any API key as of now
          </p>
          <GenerateAPIModal handleUpdates={handleUpdates} />
        </div>
      )}
    </div>
  );
};

const RequestTokens = ({
  loading,
  showError,
  setShowError,
  userInfo,
  requestedTokens,
  setRequestedTokens,
  handleSubmission,
  handleDeleteRequest,
  paymentInfo,
  Alert,
  Button,
  Spinner,
}) => {
  return (
    <div className="flex flex-col items-center gap-4 py-8 px-6 rounded-md bg-white border dark:border-slate-500 dark:bg-slate-700 bg-opacity-75 dark:bg-opacity-75 backdrop-blur-sm dark:backdrop-blur-sm">
      <div className="flex flex-col gap-2 w-full">
        {!("requestTokens" in userInfo) ? (
          <>
            <p className="text-lg font-medium text-blue-700 dark:text-white">
              Want to get more tokens?
            </p>
            <p className="text-gray-600 dark:text-gray-200">
              Your request will be approved within two working days by
              moderators. For more support, contact us on mail
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-medium text-blue-700 dark:text-white">
              You have a pending token request
            </p>
            <p className="text-gray-600 dark:text-gray-200">
              If you want to edit your request for tokens, kindly edit the value
              in input
            </p>
          </>
        )}

        {showError && (
          <Alert color="failure" className="mt-4">
            <span>
              <span className="font-medium">Error!</span> 
              {(() => {
                switch (showError) {
                  case 1:
                    return " Unable to process your request in the server"
                  case 2:
                    return " Please enter valid value"
                  default:
                    return " Unable to work with your request"
                }
              })()}
            </span>
          </Alert>
        )}
      </div>

      <div className="flex flex-row items-center justify-between gap-4 w-full">
        <div className="flex flex-col w-fit">
          <p className="text-slate-700 dark:text-slate-100">
            At ₹{paymentInfo.pricePerToken} per token
          </p>
          <p className="font-medium text-lg dark:text-white">Total cost</p>
          <p className="text-2xl dark:text-white truncate overflow-hidden">
            <span>₹</span>
            {(() => {
              if (requestedTokens) {
                if (parseInt(requestedTokens) > 0 && !isNaN(requestedTokens)) {
                  return parseInt(requestedTokens) * parseInt(paymentInfo.pricePerToken)
                }
                else {
                  setShowError(2);
                }
              }
              return 0;
            })()}
          </p>
        </div>
        <div className="flex flex-col gap-4 items-end">
          <TextInput
            id="tokens"
            type="text"
            placeholder="Enter the token number"
            className="w-full"
            value={requestedTokens}
            required={true}
            onChange={(event) => {
              setRequestedTokens(event.target.value);
              setShowError(0);
            }}
          />

          <div className="flex flex-row gap-4">
            <Button onClick={handleSubmission} disabled={loading || showError}>
              {loading ? (
                <>
                  <Spinner
                    aria-label="Left-aligned spinner example"
                    size="xs"
                  />
                  <span className="pl-3">Sending</span>
                </>
              ) : "requestTokens" in userInfo ? (
                "Update"
              ) : (
                "Request"
              )}
            </Button>
            {"requestTokens" in userInfo && (
              <Button
                onClick={handleDeleteRequest}
                disabled={loading}
                color="failure"
              >
                {loading ? (
                  <>
                    <Spinner
                      aria-label="Left-aligned spinner example"
                      size="xs"
                    />
                    <span className="pl-3">Sending</span>
                  </>
                ) : (
                  "Delete Request"
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const PaymentDetails = ({paymentInfo}) => {
  return (
    <div className="flex flex-row items-center justify-between gap-12 py-8 px-6 rounded-md bg-white border dark:border-slate-500 dark:bg-slate-700 dark:text-white bg-opacity-75 dark:bg-opacity-75 backdrop-blur-sm dark:backdrop-blur-sm">
      <p className="w-[24rem]">{paymentInfo.paymentMessage}</p>
      <div className="flex flex-col grow items-center gap-2">
        {Object.keys(paymentInfo).length > 0 &&
          Object.keys(paymentInfo.paymentAccountDetails).map(
            (key) => (
              <div className="flex flex-row w-full justify-between">
                <p className="font-medium">{key}</p>
                <p>{paymentInfo.paymentAccountDetails[key]}</p>
              </div>
            )
          )}
      </div>
    </div>
  )
}

const UserDashboard = () => {
  const { fetchProfile, getProfile, getToken, logout } = useAuth();
  const [showError, setShowError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetchSuccess, setFetchSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({});
  const [apisList, setApisList] = useState([]);
  const [userInfo, setUserInfo] = useState(getProfile());
  const [requestedTokens, setRequestedTokens] = useState(
    userInfo && "requestTokens" in userInfo ? userInfo.requestTokens : ""
  );

  const navigate = useNavigate();

  const fetchApiList = async () => {
    // fetches the list of apis
    const token = await getToken();
    const result = await axios.get("/apis/list").catch(async (error) => {
      if (error.response.status === 401) {
        logout();
      } else {
        console.log("Unable to fetch APIs");
      }
    });

    setApisList(result.data.apis);
  };

  // fetches Payment Info
  const fetchPaymentInfo = async () => {
    fetch("./PAYMENT_INFO.json", {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    })
      .then(function (response) {
        return response.json();
      })
      .then(function (json) {
        setPaymentInfo(json);
        console.log(json);
      });
  };

  const handleSubmission = async () => {
    if (!requestedTokens || parseInt(requestedTokens) == 0) setShowError(2);
    else {
      setLoading(true);
      const token = await getToken();
      try {
        const response = await axios
          .put(
            `/profile/requests`,
            {
              tokens: requestedTokens,
            },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          )
          .catch(async (error) => {
            if (error.response.status === 401) {
              logout();
            } else {
              // show error in case there is
              setShowError(1);
            }
          });

        // on sucessful submission, close modal, update userList
        if (response.status == 200) {
          handleUpdates();
        }

        setLoading(false);
      } catch {
        console.log("ERROR: While creating subscription");
      }
    }
  };

  const handleDeleteRequest = async () => {
    setLoading(true);
    const token = await getToken();
    try {
      const response = await axios
        .put(
          `/profile/requests`,
          {
            tokens: 0,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .catch(async (error) => {
          if (error.response.status === 401) {
            logout();
          } else {
            // show error in case there is
            setShowError(true);
          }
        });

      // on sucessful submission, close modal, update userList
      if (response.status == 200) {
        handleUpdates();
      }

      setLoading(false);
    } catch {
      console.log("ERROR: While creating subscription");
    }
  };

  const handleUpdates = async () => {
    // if the user key is successfully generated/deleted
    // update the profile
    await fetchProfile();
    const updatedUserInfo = getProfile();
    setUserInfo(updatedUserInfo);
    setRequestedTokens("");
    setShowError(0);
  };

  useEffect(() => {
    (async () => {
      if (!userInfo) {
        navigate("/login");
      } else if (userInfo.isModerator) {
        navigate("/admin");
      } else {
        await fetchProfile();
        await fetchApiList();
        await fetchPaymentInfo();
        const updatedUserInfo = getProfile();
        setUserInfo(updatedUserInfo);
        setRequestedTokens(
          "requestTokens" in updatedUserInfo
            ? updatedUserInfo.requestTokens
            : ""
        );
        setFetchSuccess(true);
      }
    })();
  }, []);

  //TODO Fix styling of user info to be center
  return (
    <>
      {!fetchSuccess ? (
        <div className="flex items-center justify-center w-screen h-screen">
          <Spinner aria-label="Left-aligned spinner example" size="lg" />
        </div>
      ) : (
        <div className="flex flex-col w-full h-full min-h-screen dark:bg-gray-900 bg-[conic-gradient(at_top,_var(--tw-gradient-stops))] from-rose-100 to-teal-100 dark:from-slate-900 dark:to-slate-800">
          <Navigation stay={false} />
          <div className="flex flex-col items-center w-full px-10 py-10 gap-12 grow">
            <div className="flex flex-col gap-6 mt-32 w-[50rem]">
              <div className="flex gap-4 ">
                <TokenInfo userInfo={userInfo} />
                <KeyManagement
                  DeleteEntityModal={DeleteEntityModal}
                  GenerateAPIModal={GenerateAPIModal}
                  handleUpdates={handleUpdates}
                />
              </div>

              <RequestTokens
                loading={loading}
                showError={showError}
                setShowError={setShowError}
                userInfo={userInfo}
                requestedTokens={requestedTokens}
                setRequestedTokens={setRequestedTokens}
                handleDeleteRequest={handleDeleteRequest}
                handleSubmission={handleSubmission}
                paymentInfo={paymentInfo}
                Alert={Alert}
                Button={Button}
                Spinner={Spinner}
              />
              <PaymentDetails paymentInfo={paymentInfo}/>
            </div>

            <div className="w-full">
              <p className="text-2xl font-semibold dark:text-white">
                Available API's
              </p>
              <p className="text-slate-600 dark:text-slate-200 mt-2 mb-8">
                Click on each API for more info
              </p>
              <div className="grow grid grid-cols-3 gap-8 auto-rows-min">
                {apisList.map((api) => (
                  <ApiInfoModal
                    name={api.name}
                    description={api.description}
                    imageUrl={api.imageUrl}
                    link={api.link}
                    subapis={api.subapis}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserDashboard;
