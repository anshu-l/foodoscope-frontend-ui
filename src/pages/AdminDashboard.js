import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Spinner } from "flowbite-react";
import axios from "../api/axios";
import AdminNavbar from "../components/AdminNavbar";
import AdminSidebar from "../components/AdminSidebar";
import UsersList from "../components/UsersList";
import EmailInbox from "../components/email/EmailInbox";
import EmailCompose from "../components/email/EmailCompose";
import APICatalog from "../components/APICatalog";
import { 
  HiUsers, 
  HiCurrencyDollar, 
  HiShoppingCart, 
  HiTag, 
  HiUserCircle, 
  HiStatusOnline, 
  HiUserGroup,
  HiOutlineExclamation
} from "react-icons/hi";

// Coming Soon Component for features under development
const ComingSoonMessage = ({ featureName }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full py-20">
      <div className="bg-gray-100 dark:bg-[#28292B] rounded-lg p-8 max-w-md w-full text-center">
        <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400 mb-6">
          <HiOutlineExclamation className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">{featureName} Coming Soon</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          We're continuously working on improving this feature. Stay tuned for updates as our team is actively developing it.
        </p>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div className="bg-blue-600 h-full rounded-full w-3/4"></div>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Development in progress...</p>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  // showType - what to show on the right panel
  // -1 -> loading
  // 1 -> list of users (UsersList)
  // 2 -> list of apis and their subapis (ApiCatalog)
  // 3 -> dashboard overview (statistics, charts, activity)
  // 4 -> subscription email inbox
  // 5 -> FAQ email inbox
  // 6 -> compose email
  // 7 -> analytics
  // 8 -> transactions
  // 9 -> invoices
  const [showType, setShowType] = useState(-1);

  // STATE VARIABLES
  const [users, setUsers] = useState([]); // list of users
  const [apisList, setApisList] = useState([]); // list of apis
  const [currentPage, setCurrentPage] = useState(1);
  const [metricsStatus, setMetricsStatus] = useState(null); 
  const [dashboardStats, setDashboardStats] = useState({
    totalUsers: 1958,
    totalUsersChange: 12,
    paidUsers: 302,
    paidUsersChange: 8,
    activeUsers: 1652,
    activeUsersChange: 15
  });
  const [dateRange, setDateRange] = useState("16 May 2025 - 23 May 2025");
  const [replyToEmail, setReplyToEmail] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  

  // Sample email data (will be replaced with API data)
  const [subscriptionEmails, setSubscriptionEmails] = useState([]);
  
  const [inquiryEmails, setInquiryEmails] = useState([]);

  const [searchHighlightedUser, setSearchHighlightedUser] = useState(null);

  // MISC
  const { getToken, getProfile, logout } = useAuth();
  const navigate = useNavigate();
  const userInfo = getProfile();

  // REDIRECTION
  // Redirect without Authorization
  if (!userInfo.isAdmin && !userInfo.isModerator) {
    navigate("/");
  }

  // FETCHING FUNCTIONS
  // these functions fetch the information for state variables above
  const fetchApiList = async () => {
    // fetches the list of apis
    const token = await getToken();
    const result = await axios
      .get("/apis", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .catch(async (error) => {
        if (error.response.status === 401) {
          logout();
        } else {
          console.log("Unable to fetch APIs");
        }
      });

    setApisList(result.data.apis);
  };

  const fetchSubscriptionEmails = async () => {
    try {
      const token = await getToken();
      const response = await axios.get("https://api.foodoscope.com/developerContact", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Transform the data into the format our EmailInbox component expects
      const formattedEmails = response.data.map((contact, index) => ({
        id: index + 1,
        from: contact.name,
        email: contact.email,
        subject: `Query from ${contact.organisationName || 'Organization'}`,
        message: contact.query,
        timestamp: "Recently", // Can improve with actual timestamp if provided by API
        read: false,
        important: false,
        contactNumber: contact.contactNumber,
        organisationName: contact.organisationName
      }));
      
      setSubscriptionEmails(formattedEmails);
    } catch (error) {
      console.error("Error fetching subscription emails:", error);
      // Fall back to sample data if API fails
      setSubscriptionEmails([
        {
          id: 1,
          from: "John Smith",
          email: "john.smith@company.com",
          subject: "API Integration Query",
          message: "I would like to know more about integrating your API with our e-commerce platform.",
          timestamp: "2 hours ago",
          read: false,
          important: true,
          contactNumber: "+1234567890",
          organisationName: "Tech Solutions Inc."
        },
        {
          id: 2,
          from: "Sarah Johnson",
          email: "sarah@foodtech.com",
          subject: "Subscription Plan Questions",
          message: "We're interested in your premium plan. Could you provide more details about the features?",
          timestamp: "Yesterday",
          read: true,
          important: false,
          contactNumber: "+1987654321",
          organisationName: "FoodTech Innovations"
        }
      ]);
    }
  };

  const fetchInquiryEmails = async () => {
    try {
      const token = await getToken();
      const response = await axios.get("/contact", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      // Transform the data into the format our EmailInbox component expects
      const formattedEmails = response.data.map((inquiry, index) => ({
        id: index + 1,
        from: inquiry.fullname || 'Anonymous',
        email: inquiry.email || '',
        subject: 'Website Inquiry',
        message: inquiry.message || '',
        timestamp: inquiry.createdAt || "Recently", // Use timestamp if available
        read: false,
        important: false
      }));
      
      setInquiryEmails(formattedEmails);
    } catch (error) {
      console.error("Error fetching inquiry emails:", error);
      // Fall back to sample data if API fails
      setInquiryEmails([
        {
          id: 1,
          from: "Test User",
          email: "testcase@example.com",
          subject: "General Inquiry",
          message: "I have a question about your services.",
          timestamp: "5 hours ago",
          read: false,
          important: false
        }
      ]);
    }
  };

  const fetchUsers = async () => {
    // fetches the list of users that have registered on the platform
    try {
      setIsLoading(true);
      const token = await getToken();
      const result = await axios.get("/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: {
          pageSize: 50, // Get more users at once to handle pagination better
          page: 1,      // Always get the first page to load all users
        },
      });

      // Don't filter out admin users as we want to show all users
      setUsers(result.data.users || []);
      
      // Calculate user statistics for dashboard
      const allUsers = result.data.users || [];
      const activeUsers = allUsers.filter(user => user.verified).length;
      const paidUsers = allUsers.filter(user => user.plan && user.plan !== "trial" && user.plan !== "free").length;
      
      // Update dashboard stats with real data
      setDashboardStats({
        ...dashboardStats,
        totalUsers: allUsers.length,
        activeUsers: activeUsers,
        paidUsers: paidUsers
      });
    } catch (error) {
      console.error("Error fetching users:", error);
      if (error.response?.status === 401) {
        logout();
      }
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMetricsStatus = async () => {
    try {
      const token = await getToken();
      const response = await axios.get("/metrics/status", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMetricsStatus(response.data);
    } catch (error) {
      console.error("Error fetching metrics status:", error);
      setMetricsStatus(null);
    }
  };

  const handleUpdates = async () => {
    // does a one time update of useState variables
    await fetchUsers();
    await fetchApiList();
    await fetchSubscriptionEmails();
    await fetchInquiryEmails();
    await fetchMetricsStatus();
    // Reset to first page after refresh
    setCurrentPage(1);
  };

  // Handle starting a reply to an email
  const handleReply = (email) => {
    setReplyToEmail(email);
    setShowType(6); // Show compose view
  };

  // Handle global search
  const handleGlobalSearch = (user) => {
    // Show the user list
    setShowType(1);
    // Highlight the specific user
    setSearchHighlightedUser(user);
    // Reset after a delay
    setTimeout(() => {
      setSearchHighlightedUser(null);
    }, 3000); // Highlight for 3 seconds
  };

  useEffect(() => {
    (async () => {
      // calls and fetchUsers function
      try {
        await fetchUsers();
        await fetchApiList();
        await fetchSubscriptionEmails();
        await fetchInquiryEmails();
        await fetchMetricsStatus();
        setShowType(3); // Set default to dashboard overview
      } catch {
        console.log("ERROR: While fetching users on mount");
      }
    })();
  }, []);

  // fetch users on page change
  useEffect(
    () => async () => {
      await fetchUsers();
    },
    [currentPage]
  );

  const handleShowType = (val) => {
    // sets the show type
    // show type has been defined at the start of the file
    if (val !== 6) setReplyToEmail(null); // Clear reply state unless going to compose
    setShowType(val);
  };

  // Render the Dashboard Overview
  const renderDashboardOverview = () => {
    return <ComingSoonMessage featureName="Dashboard" />;
  };

  // Render Email Subscription Inbox
  const renderSubscriptionInbox = () => {
    return (
      <EmailInbox
        title="Subscription Inbox"
        emails={subscriptionEmails}
        setEmails={setSubscriptionEmails}
        onReply={handleReply}
      />
    );
  };

  // Render Email Inquiry Inbox
  const renderInquiryInbox = () => {
    return (
      <EmailInbox
        title="Inquiry Inbox"
        emails={inquiryEmails}
        setEmails={setInquiryEmails}
        onReply={handleReply}
      />
    );
  };

  // Render Email Compose
  const renderEmailCompose = () => {
    return <EmailCompose replyTo={replyToEmail} onCancel={() => setShowType(4)} />;
  };


  const renderApiCatalog = () => {
    return (
      <APICatalog 
        apis={apisList} 
        metricsStatus={metricsStatus}
        onApiClick={(api) => console.log("API clicked:", api)} 
      />
    );
  }

  return (
    <div className="flex flex-col h-screen bg-[#161616]">
      {/* Admin Navbar */}
      <AdminNavbar 
        userInfo={userInfo} 
        users={users} 
        handleGlobalSearch={handleGlobalSearch}
      />
      
      {/* Main content with sidebar */}
      <div className="flex flex-1 h-[calc(100vh-64px)] overflow-hidden">
        {/* Admin Sidebar */}
        <AdminSidebar handleShowType={handleShowType} activeMenu={showType} />
        
        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-5 bg-[#161616]">
          <div className="max-w-7xl mx-auto">
            {(() => {
              switch (showType) {
                case -1:
                  return (
                    <div className="flex items-center justify-center w-full h-full">
                      <Spinner
                        aria-label="Loading spinner"
                        size="lg"
                      />
                    </div>
                  );
                case 1:
                  return (
                    <UsersList
                      usersList={users}
                      currentPage={currentPage}
                      setCurrentPage={setCurrentPage}
                      handleUpdates={handleUpdates}
                      highlightedUser={searchHighlightedUser}
                    />
                  );
                case 2:
                  return renderApiCatalog();
                case 3: 
                  return <ComingSoonMessage featureName="Dashboard" />;
                case 4:
                  return renderSubscriptionInbox();
                case 5:
                  return renderInquiryInbox();
                case 6:
                  return renderEmailCompose();
                case 7:
                  return <ComingSoonMessage featureName="Analytics" />;
                case 8:
                  return <ComingSoonMessage featureName="Transactions" />;
                case 9:
                  return <ComingSoonMessage featureName="Invoices" />;
                default:
                  return <ComingSoonMessage featureName="Dashboard" />;
              }
            })()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
