export type RoleKey =
  | "saas_super_admin"
  | "company_admin"
  | "branch_admin"
  | "manager"
  | "call_center_agent"
  | "counsellor"
  | "admission_officer"
  | "visa_officer"
  | "accounts_officer"
  | "marketing_officer"
  | "agent"
  | "student"
  | "support_staff"
  | "document_verification_officer"
  | "system_admin";

export type SidebarMenu = {
  title: string;
  icon: string;
  children: string[];
};

export const roleMenus: Record<RoleKey, SidebarMenu[]> = {
  saas_super_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Platform Overview",
        "Revenue Summary",
        "Active Companies",
        "Trial Companies",
        "Expired Companies",
        "System Usage",
      ],
    },
    {
      title: "Company Management",
      icon: "Building2",
      children: [
        "All Companies",
        "Add New Company",
        "Active Companies",
        "Trial Companies",
        "Suspended Companies",
        "Expired Companies",
      ],
    },
    {
      title: "Subscription Plans",
      icon: "BadgeDollarSign",
      children: [
        "All Plans",
        "Add New Plan",
        "Plan Features",
        "Pricing Rules",
        "Usage Limits",
        "Add-on Pricing",
      ],
    },
    {
      title: "SaaS Billing",
      icon: "Receipt",
      children: [
        "Invoices",
        "Payments",
        "Due Payments",
        "Renewals",
        "Failed Payments",
        "Refunds",
      ],
    },
    {
      title: "Feature Control",
      icon: "SlidersHorizontal",
      children: [
        "Module Access",
        "Package-wise Features",
        "Add-on Features",
        "Trial Feature Access",
      ],
    },
    {
      title: "Services Module Control",
      icon: "PackageCheck",
      children: [
        "Enable/Disable Services Module",
        "Enable/Disable Product Module",
        "Enable/Disable Package Module",
        "Package-wise Access",
      ],
    },
    {
      title: "User Management",
      icon: "Users",
      children: [
        "SaaS Admin Users",
        "Support Users",
        "Technical Users",
        "Role Permissions",
      ],
    },
    {
      title: "Support Tickets",
      icon: "LifeBuoy",
      children: [
        "All Tickets",
        "Open Tickets",
        "Pending Tickets",
        "Resolved Tickets",
        "Company-wise Tickets",
      ],
    },
    {
      title: "System Announcements",
      icon: "Megaphone",
      children: [
        "Create Announcement",
        "Active Announcements",
        "Expired Announcements",
      ],
    },
    {
      title: "Platform Reports",
      icon: "BarChart3",
      children: [
        "Revenue Report",
        "Company Growth Report",
        "Subscription Report",
        "Usage Report",
        "Login Activity",
      ],
    },
    {
      title: "System Settings",
      icon: "Settings",
      children: [
        "General Settings",
        "Email Settings",
        "SMS Settings",
        "WhatsApp Settings",
        "Payment Gateway",
        "API Settings",
      ],
    },
    {
      title: "Audit Logs",
      icon: "ShieldCheck",
      children: [
        "Login Logs",
        "Company Activity Logs",
        "Admin Activity Logs",
        "Payment Logs",
      ],
    },
    {
      title: "Security",
      icon: "LockKeyhole",
      children: [
        "Password Policy",
        "Two-Factor Authentication",
        "IP Restriction",
        "Backup Settings",
      ],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  company_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Company Overview",
        "Lead Summary",
        "Student Summary",
        "Application Summary",
        "Visa Summary",
        "Payment Summary",
      ],
    },
    {
      title: "Company Profile",
      icon: "Building",
      children: [
        "Company Information",
        "Logo & Branding",
        "Contact Details",
        "Business Settings",
      ],
    },
    {
      title: "Branch Management",
      icon: "GitBranch",
      children: [
        "All Branches",
        "Add New Branch",
        "Branch Users",
        "Branch Performance",
      ],
    },
    {
      title: "User Management",
      icon: "Users",
      children: [
        "All Users",
        "Add New User",
        "Role Assignment",
        "User Activity",
        "Deactivated Users",
      ],
    },
    {
      title: "Role & Permission",
      icon: "Shield",
      children: [
        "Role List",
        "Permission Matrix",
        "Custom Permission",
        "Menu Access Control",
      ],
    },
    {
      title: "Lead Management",
      icon: "UserPlus",
      children: [
        "All Leads",
        "Add New Lead",
        "Assigned Leads",
        "Unassigned Leads",
        "Duplicate Leads",
        "Lead Import",
        "Lead Source",
      ],
    },
    {
      title: "Call Center",
      icon: "PhoneCall",
      children: [
        "Call Queue",
        "Call Logs",
        "Callback List",
        "Call Status",
        "Agent Performance",
      ],
    },
    {
      title: "Counselling",
      icon: "MessagesSquare",
      children: [
        "Counselling Leads",
        "Student Conversion",
        "Counselling Notes",
        "Follow-up Schedule",
        "Appointment List",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: [
        "All Students",
        "Add Student",
        "Active Students",
        "Inactive Students",
        "Student Timeline",
      ],
    },
    {
      title: "Services, Products & Packages",
      icon: "Package",
      children: [
        "All Services",
        "Add Service",
        "Service Categories",
        "All Products",
        "Add Product",
        "Product Categories",
        "All Packages",
        "Add Package",
        "Package Builder",
        "Pricing Rules",
        "Discount Settings",
        "Tax/VAT Settings",
      ],
    },
    {
      title: "Student Service Assignment",
      icon: "ClipboardCheck",
      children: [
        "Assign Service to Student",
        "Assign Package to Student",
        "Student Purchased Services",
        "Student Package History",
      ],
    },
    {
      title: "Application / Admission",
      icon: "FileText",
      children: [
        "All Applications",
        "New Application",
        "Pending Applications",
        "Submitted Applications",
        "Offer Letters",
        "Admission Status",
      ],
    },
    {
      title: "Visa Processing",
      icon: "Plane",
      children: [
        "Visa Files",
        "Visa Checklist",
        "Pending Visa Files",
        "Submitted Visa Files",
        "Visa Approved",
        "Visa Refused",
      ],
    },
    {
      title: "Document Management",
      icon: "FolderOpen",
      children: [
        "All Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
        "Document Checklist",
      ],
    },
    {
      title: "Accounts & Payments",
      icon: "WalletCards",
      children: [
        "Student Payments",
        "Invoices",
        "Receipts",
        "Due Payments",
        "Refunds",
        "Service Charges",
        "Package Payments",
      ],
    },
    {
      title: "Agent/Sub-Agent",
      icon: "Handshake",
      children: [
        "All Agents",
        "Add Agent",
        "Agent Leads",
        "Agent Students",
        "Agent Commission",
        "Agent Performance",
      ],
    },
    {
      title: "Marketing",
      icon: "Megaphone",
      children: [
        "Campaigns",
        "Lead Sources",
        "Landing Page Leads",
        "Event Leads",
        "Campaign Performance",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "My Tasks",
        "Team Tasks",
        "Overdue Tasks",
        "Follow-up Calendar",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: [
        "All Notifications",
        "Email Notifications",
        "SMS Notifications",
        "WhatsApp Notifications",
      ],
    },
    {
      title: "Reports & Analytics",
      icon: "ChartNoAxesCombined",
      children: [
        "Lead Report",
        "Counsellor Report",
        "Admission Report",
        "Visa Report",
        "Payment Report",
        "Service Sales Report",
        "Package Sales Report",
        "Agent Report",
        "Marketing Report",
      ],
    },
    {
      title: "Settings",
      icon: "Settings",
      children: [
        "Company Settings",
        "Workflow Settings",
        "Status Settings",
        "Notification Settings",
        "Invoice Settings",
        "Service Settings",
      ],
    },
    {
      title: "Audit Logs",
      icon: "History",
      children: [
        "User Activity",
        "Lead Activity",
        "Payment Activity",
        "Document Activity",
        "Service/Package Activity",
      ],
    },
    {
      title: "Subscription",
      icon: "CreditCard",
      children: [
        "Current Plan",
        "Usage Limit",
        "Billing History",
        "Upgrade Plan",
      ],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  branch_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Branch Overview",
        "Lead Summary",
        "Student Summary",
        "Team Summary",
        "Payment Summary",
      ],
    },
    {
      title: "Branch Profile",
      icon: "Building2",
      children: ["Branch Information", "Contact Details", "Branch Settings"],
    },
    {
      title: "Branch Users",
      icon: "Users",
      children: [
        "All Branch Users",
        "Add User",
        "Assign Role",
        "User Activity",
      ],
    },
    {
      title: "Lead Management",
      icon: "UserPlus",
      children: [
        "Branch Leads",
        "Add Lead",
        "Assigned Leads",
        "Unassigned Leads",
        "Duplicate Leads",
      ],
    },
    {
      title: "Call Center",
      icon: "Phone",
      children: [
        "Branch Call Queue",
        "Call Logs",
        "Callback List",
        "Agent Performance",
      ],
    },
    {
      title: "Counselling",
      icon: "MessagesSquare",
      children: [
        "Branch Counselling Leads",
        "Follow-ups",
        "Counselling Notes",
        "Converted Students",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: ["Branch Students", "Student Profiles", "Student Timeline"],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "View Services",
        "View Packages",
        "Assign Package to Branch Student",
        "Branch Package History",
      ],
    },
    {
      title: "Application / Admission",
      icon: "FileText",
      children: [
        "Branch Applications",
        "Pending Applications",
        "Submitted Applications",
        "Offer Letters",
      ],
    },
    {
      title: "Visa Processing",
      icon: "Plane",
      children: [
        "Branch Visa Files",
        "Pending Visa Files",
        "Submitted Files",
        "Visa Results",
      ],
    },
    {
      title: "Document Management",
      icon: "FolderOpen",
      children: [
        "Branch Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Accounts View",
      icon: "Wallet",
      children: [
        "Payment Summary",
        "Due Payment List",
        "Invoice View",
        "Receipt View",
        "Package Payment View",
      ],
    },
    {
      title: "Agent/Sub-Agent",
      icon: "Handshake",
      children: [
        "Branch Agents",
        "Agent Leads",
        "Agent Students",
        "Agent Performance",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "Branch Tasks",
        "Team Tasks",
        "Overdue Tasks",
        "Follow-up Calendar",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Branch Lead Report",
        "Branch Student Report",
        "Team Report",
        "Admission Report",
        "Visa Report",
        "Payment Summary",
        "Package Sales Report",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["Branch Notifications", "Team Notifications"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  manager: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Team Overview",
        "Lead Summary",
        "Follow-up Summary",
        "Performance Summary",
      ],
    },
    {
      title: "Team Members",
      icon: "UsersRound",
      children: ["My Team", "Team Activity", "Team Attendance/Availability"],
    },
    {
      title: "Lead Management",
      icon: "UserPlus",
      children: [
        "Team Leads",
        "Assign Leads",
        "Reassign Leads",
        "Hot Leads",
        "Pending Leads",
        "Converted Leads",
      ],
    },
    {
      title: "Call Monitoring",
      icon: "PhoneCall",
      children: [
        "Team Call Logs",
        "Callback List",
        "Missed Follow-ups",
        "Agent Performance",
      ],
    },
    {
      title: "Counselling Monitoring",
      icon: "MessagesSquare",
      children: [
        "Counselling Pipeline",
        "Counselling Notes",
        "Student Conversion",
        "Follow-up Status",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: ["Team Students", "Student Timeline", "Student Status"],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "View Service List",
        "View Package List",
        "Team Recommended Packages",
        "Team Assigned Packages",
      ],
    },
    {
      title: "Application Tracking",
      icon: "FileSearch",
      children: [
        "Team Applications",
        "Pending Applications",
        "Offer Letter Status",
      ],
    },
    {
      title: "Visa Tracking",
      icon: "Plane",
      children: ["Team Visa Files", "Pending Visa Tasks", "Visa Status"],
    },
    {
      title: "Task Management",
      icon: "ListTodo",
      children: [
        "Create Task",
        "Team Tasks",
        "My Tasks",
        "Overdue Tasks",
        "Completed Tasks",
      ],
    },
    {
      title: "Follow-up Calendar",
      icon: "CalendarDays",
      children: [
        "Today’s Follow-ups",
        "Upcoming Follow-ups",
        "Missed Follow-ups",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Team Lead Report",
        "Team Conversion Report",
        "Follow-up Report",
        "Counsellor Performance",
        "Package Conversion Report",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["My Notifications", "Team Notifications"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  call_center_agent: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "My Call Summary",
        "Assigned Leads",
        "Today’s Follow-ups",
        "Call Target",
      ],
    },
    {
      title: "My Leads",
      icon: "UserRoundCheck",
      children: [
        "New Leads",
        "Assigned Leads",
        "Hot Leads",
        "Callback Leads",
        "Unreachable Leads",
        "Not Interested Leads",
      ],
    },
    {
      title: "Call Queue",
      icon: "PhoneForwarded",
      children: ["Today’s Call Queue", "Pending Calls", "Priority Calls"],
    },
    {
      title: "Call Logs",
      icon: "PhoneCall",
      children: [
        "All Call Logs",
        "Successful Calls",
        "Missed Calls",
        "Failed Calls",
      ],
    },
    {
      title: "Follow-ups",
      icon: "CalendarClock",
      children: [
        "Today’s Follow-ups",
        "Upcoming Follow-ups",
        "Missed Follow-ups",
      ],
    },
    {
      title: "Service Information",
      icon: "Info",
      children: ["View Basic Services", "View Basic Packages"],
    },
    {
      title: "Lead Transfer",
      icon: "ArrowRightLeft",
      children: [
        "Qualified Leads",
        "Transfer to Counsellor",
        "Transfer History",
      ],
    },
    {
      title: "Notes",
      icon: "NotebookPen",
      children: ["Call Notes", "Lead Notes"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: ["My Call Report", "My Lead Report", "My Follow-up Report"],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  counsellor: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Counselling Overview",
        "Assigned Leads",
        "Follow-ups",
        "Student Conversion",
      ],
    },
    {
      title: "My Leads",
      icon: "UserRoundCheck",
      children: [
        "Assigned Leads",
        "Hot Leads",
        "Follow-up Leads",
        "Converted Leads",
        "Lost Leads",
      ],
    },
    {
      title: "Counselling",
      icon: "MessagesSquare",
      children: [
        "Counselling Sessions",
        "Counselling Notes",
        "Appointment Schedule",
        "Student Preferences",
      ],
    },
    {
      title: "Student Management",
      icon: "GraduationCap",
      children: [
        "My Students",
        "Add Student",
        "Student Profile",
        "Student Timeline",
      ],
    },
    {
      title: "Country & Course Preference",
      icon: "MapPinned",
      children: [
        "Country Selection",
        "University Preference",
        "Course Preference",
        "Budget Preference",
      ],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "View Services",
        "View Packages",
        "Recommend Package",
        "Recommended Package History",
      ],
    },
    {
      title: "Student Package",
      icon: "ClipboardCheck",
      children: [
        "Assigned Student Packages",
        "Package Payment Status",
        "Package Notes",
      ],
    },
    {
      title: "Document Request",
      icon: "FileUp",
      children: [
        "Required Documents",
        "Pending Documents",
        "Uploaded Documents",
      ],
    },
    {
      title: "Application Tracking",
      icon: "FileSearch",
      children: [
        "My Student Applications",
        "Application Status",
        "Offer Letter Status",
      ],
    },
    {
      title: "Visa Tracking",
      icon: "Plane",
      children: ["My Student Visa Status", "Visa Progress View"],
    },
    {
      title: "Payment View",
      icon: "Wallet",
      children: [
        "Student Payment Summary",
        "Due Payment View",
        "Package Payment View",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "My Tasks",
        "Today’s Follow-ups",
        "Upcoming Follow-ups",
        "Missed Follow-ups",
      ],
    },
    {
      title: "Communication",
      icon: "MessageCircle",
      children: ["Student Messages", "Email/SMS/WhatsApp Logs"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "My Lead Report",
        "My Conversion Report",
        "My Follow-up Report",
        "My Student Report",
        "My Package Conversion Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  admission_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Admission Overview",
        "Assigned Applications",
        "Pending Applications",
        "Offer Summary",
      ],
    },
    {
      title: "Assigned Students",
      icon: "GraduationCap",
      children: [
        "New Assigned Students",
        "Student Profiles",
        "Student Timeline",
      ],
    },
    {
      title: "Applications",
      icon: "FileText",
      children: [
        "All Applications",
        "Create Application",
        "Draft Applications",
        "Submitted Applications",
        "Pending Applications",
      ],
    },
    {
      title: "University & Course",
      icon: "School",
      children: [
        "Selected Universities",
        "Course Details",
        "Application Requirements",
      ],
    },
    {
      title: "Student Package View",
      icon: "PackageCheck",
      children: ["Assigned Services", "Assigned Packages", "Package Status"],
    },
    {
      title: "Document Checklist",
      icon: "ListChecks",
      children: [
        "Required Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Application Status",
      icon: "ClipboardList",
      children: [
        "Eligibility Check",
        "Application Submitted",
        "Conditional Offer",
        "Unconditional Offer",
        "Rejected Application",
      ],
    },
    {
      title: "Offer Letters",
      icon: "FileBadge",
      children: [
        "Pending Offer Letters",
        "Received Offer Letters",
        "Conditional Offers",
        "Unconditional Offers",
      ],
    },
    {
      title: "Communication",
      icon: "MessageCircle",
      children: [
        "Student Communication",
        "University Communication",
        "Internal Notes",
      ],
    },
    {
      title: "Forward to Visa",
      icon: "Send",
      children: [
        "Visa Ready Students",
        "Forwarded Students",
        "Forwarding History",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: [
        "My Tasks",
        "Application Follow-ups",
        "Missing Document Follow-ups",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Application Report",
        "Offer Letter Report",
        "Pending Document Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  visa_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Visa Overview",
        "Assigned Visa Files",
        "Pending Files",
        "Visa Result Summary",
      ],
    },
    {
      title: "Assigned Students",
      icon: "GraduationCap",
      children: ["New Visa Students", "Student Profiles", "Admission Details"],
    },
    {
      title: "Visa Files",
      icon: "Plane",
      children: [
        "All Visa Files",
        "Create Visa File",
        "Pending Visa Files",
        "Submitted Visa Files",
      ],
    },
    {
      title: "Student Package View",
      icon: "PackageCheck",
      children: [
        "Assigned Services",
        "Assigned Packages",
        "Visa Package Status",
      ],
    },
    {
      title: "Visa Checklist",
      icon: "ListChecks",
      children: [
        "Required Documents",
        "Pending Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Visa Status",
      icon: "ClipboardList",
      children: [
        "File Preparation",
        "Medical Status",
        "Biometric Status",
        "Interview Status",
        "Submission Status",
      ],
    },
    {
      title: "Visa Result",
      icon: "BadgeCheck",
      children: [
        "Approved Visas",
        "Refused Visas",
        "Withdrawn Files",
        "Re-application Files",
      ],
    },
    {
      title: "Document Management",
      icon: "FolderOpen",
      children: [
        "Visa Documents",
        "Financial Documents",
        "Sponsor Documents",
        "Passport Documents",
      ],
    },
    {
      title: "Communication",
      icon: "MessageCircle",
      children: [
        "Student Communication",
        "Internal Notes",
        "Embassy/Immigration Notes",
      ],
    },
    {
      title: "Task & Follow-up",
      icon: "ListTodo",
      children: ["My Tasks", "Visa Follow-ups", "Missing Document Follow-ups"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Visa File Report",
        "Visa Approval Report",
        "Visa Refusal Report",
        "Pending Visa Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  accounts_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Finance Overview",
        "Revenue Summary",
        "Due Summary",
        "Payment Summary",
      ],
    },
    {
      title: "Services, Products & Packages",
      icon: "Package",
      children: [
        "Service List",
        "Product List",
        "Package List",
        "Assign Service to Student",
        "Assign Package to Student",
      ],
    },
    {
      title: "Student Payments",
      icon: "WalletCards",
      children: [
        "All Payments",
        "Add Payment",
        "Payment History",
        "Payment Verification",
      ],
    },
    {
      title: "Package Payments",
      icon: "PackageCheck",
      children: [
        "Package Invoices",
        "Package Payment History",
        "Partial Payments",
        "Package Due Payments",
      ],
    },
    {
      title: "Invoices",
      icon: "Receipt",
      children: [
        "All Invoices",
        "Create Invoice",
        "Service Invoice",
        "Package Invoice",
        "Pending Invoices",
        "Paid Invoices",
        "Cancelled Invoices",
      ],
    },
    {
      title: "Receipts",
      icon: "FileCheck",
      children: ["Generate Receipt", "Receipt List", "Download Receipt"],
    },
    {
      title: "Due Payments",
      icon: "ClockAlert",
      children: ["Due List", "Overdue Payments", "Payment Reminders"],
    },
    {
      title: "Service Charges",
      icon: "BadgeDollarSign",
      children: [
        "Add Service Charge",
        "Charge Categories",
        "Student-wise Charges",
      ],
    },
    {
      title: "Discount Management",
      icon: "Percent",
      children: ["Apply Discount", "Discount Approval", "Discount History"],
    },
    {
      title: "Tax/VAT",
      icon: "Landmark",
      children: ["Tax/VAT Settings View", "Tax/VAT Report"],
    },
    {
      title: "Refunds",
      icon: "Undo2",
      children: [
        "Refund Requests",
        "Approved Refunds",
        "Rejected Refunds",
        "Refund History",
      ],
    },
    {
      title: "Agent Commission",
      icon: "Handshake",
      children: [
        "Commission List",
        "Service-wise Commission",
        "Package-wise Commission",
        "Pending Commission",
        "Paid Commission",
        "Commission Statement",
      ],
    },
    {
      title: "Expense Management",
      icon: "Banknote",
      children: ["Add Expense", "Expense Categories", "Expense Report"],
    },
    {
      title: "Financial Reports",
      icon: "BarChart3",
      children: [
        "Revenue Report",
        "Due Report",
        "Payment Collection Report",
        "Service Sales Report",
        "Package Sales Report",
        "Commission Report",
        "Refund Report",
      ],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["Payment Notifications", "Due Reminders"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  marketing_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Marketing Overview",
        "Campaign Summary",
        "Lead Source Summary",
      ],
    },
    {
      title: "Campaigns",
      icon: "Megaphone",
      children: [
        "All Campaigns",
        "Add Campaign",
        "Active Campaigns",
        "Completed Campaigns",
      ],
    },
    {
      title: "Lead Sources",
      icon: "MousePointerClick",
      children: [
        "All Lead Sources",
        "Facebook Leads",
        "Google Leads",
        "Website Leads",
        "Event Leads",
        "Referral Leads",
      ],
    },
    {
      title: "Services & Offers",
      icon: "BadgePercent",
      children: [
        "Promoted Services",
        "Promoted Packages",
        "Campaign Offer List",
      ],
    },
    {
      title: "Landing Page Leads",
      icon: "PanelTop",
      children: [
        "All Landing Leads",
        "New Landing Leads",
        "Assigned Landing Leads",
      ],
    },
    {
      title: "Event Management",
      icon: "CalendarDays",
      children: ["Events", "Expo Leads", "Seminar Leads", "Webinar Leads"],
    },
    {
      title: "Lead Import",
      icon: "Upload",
      children: ["Import Leads", "Import History", "Duplicate Check"],
    },
    {
      title: "Campaign Performance",
      icon: "TrendingUp",
      children: [
        "Cost Per Lead",
        "Conversion Rate",
        "Campaign ROI",
        "Source-wise Performance",
        "Package Conversion",
      ],
    },
    {
      title: "Marketing Reports",
      icon: "BarChart3",
      children: [
        "Campaign Report",
        "Lead Source Report",
        "Conversion Report",
        "Event Report",
        "Package Campaign Report",
      ],
    },
    {
      title: "Task Management",
      icon: "ListTodo",
      children: ["My Marketing Tasks", "Campaign Tasks", "Follow-ups"],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["Campaign Notifications", "Lead Notifications"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  agent: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Agent Overview",
        "Submitted Students",
        "Application Summary",
        "Commission Summary",
      ],
    },
    {
      title: "My Students",
      icon: "GraduationCap",
      children: [
        "All Students",
        "Add Student",
        "Active Students",
        "Pending Students",
      ],
    },
    {
      title: "Submit Lead",
      icon: "UserPlus",
      children: ["Add New Lead", "Lead Submission History"],
    },
    {
      title: "Services & Packages",
      icon: "Package",
      children: [
        "Allowed Services",
        "Allowed Packages",
        "Package Details",
        "Commission-Based Packages",
      ],
    },
    {
      title: "Student Documents",
      icon: "FolderOpen",
      children: [
        "Upload Documents",
        "Pending Documents",
        "Rejected Documents",
        "Verified Documents",
      ],
    },
    {
      title: "Application Status",
      icon: "FileSearch",
      children: [
        "Submitted Applications",
        "Pending Applications",
        "Offer Letter Status",
      ],
    },
    {
      title: "Visa Status",
      icon: "Plane",
      children: ["Visa Progress", "Visa Approved", "Visa Refused"],
    },
    {
      title: "Commission",
      icon: "BadgeDollarSign",
      children: [
        "Commission Summary",
        "Service-wise Commission",
        "Package-wise Commission",
        "Pending Commission",
        "Paid Commission",
      ],
    },
    {
      title: "Messages",
      icon: "MessageCircle",
      children: ["Company Messages", "Student Updates", "Support Requests"],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "My Student Report",
        "My Application Report",
        "My Package Report",
        "My Commission Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  student: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Application Overview",
        "Visa Overview",
        "Payment Summary",
        "Pending Tasks",
      ],
    },
    {
      title: "My Profile",
      icon: "User",
      children: [
        "Personal Information",
        "Contact Information",
        "Academic Information",
        "Passport Information",
      ],
    },
    {
      title: "My Services & Packages",
      icon: "PackageCheck",
      children: [
        "Purchased Services",
        "Assigned Packages",
        "Package Details",
        "Service Status",
      ],
    },
    {
      title: "My Applications",
      icon: "FileText",
      children: [
        "Application List",
        "University Details",
        "Course Details",
        "Application Status",
      ],
    },
    {
      title: "Offer Letters",
      icon: "FileBadge",
      children: [
        "Conditional Offer",
        "Unconditional Offer",
        "Offer Letter Download",
      ],
    },
    {
      title: "Visa Status",
      icon: "Plane",
      children: [
        "Visa Checklist",
        "Visa Progress",
        "Medical Status",
        "Biometric Status",
        "Visa Result",
      ],
    },
    {
      title: "Documents",
      icon: "FolderOpen",
      children: [
        "Upload Documents",
        "Required Documents",
        "Verified Documents",
        "Rejected Documents",
      ],
    },
    {
      title: "Payments",
      icon: "WalletCards",
      children: [
        "Invoice List",
        "Package Invoice",
        "Payment History",
        "Due Payments",
        "Receipt Download",
      ],
    },
    {
      title: "Tasks",
      icon: "ListTodo",
      children: [
        "Pending Tasks",
        "Completed Tasks",
        "Missing Document Requests",
      ],
    },
    {
      title: "Messages",
      icon: "MessageCircle",
      children: [
        "Counsellor Messages",
        "Admission Messages",
        "Visa Messages",
        "Support Messages",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["All Notifications"] },
    {
      title: "Support",
      icon: "LifeBuoy",
      children: ["Create Support Request", "Request History"],
    },
    {
      title: "Profile Settings",
      icon: "Settings",
      children: ["Change Password", "Logout"],
    },
  ],

  support_staff: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: ["Office Overview", "Today’s Appointments", "New Enquiries"],
    },
    {
      title: "Enquiries",
      icon: "Inbox",
      children: [
        "Add Enquiry",
        "Walk-in Enquiries",
        "Phone Enquiries",
        "Online Enquiries",
      ],
    },
    {
      title: "Appointments",
      icon: "CalendarDays",
      children: [
        "Book Appointment",
        "Today’s Appointments",
        "Upcoming Appointments",
      ],
    },
    {
      title: "Service Information",
      icon: "Info",
      children: ["View Basic Services", "View Basic Packages"],
    },
    {
      title: "Student Basic Info",
      icon: "GraduationCap",
      children: [
        "Add Student",
        "Update Contact Info",
        "View Assigned Students",
      ],
    },
    {
      title: "Document Collection",
      icon: "FileUp",
      children: ["Upload Documents", "Pending Documents", "Received Documents"],
    },
    {
      title: "Assign to Counsellor",
      icon: "UserCheck",
      children: ["New Assignment", "Assignment History"],
    },
    {
      title: "Communication Logs",
      icon: "NotebookPen",
      children: ["Call Notes", "Visit Notes", "Message Notes"],
    },
    {
      title: "Tasks",
      icon: "ListTodo",
      children: ["My Tasks", "Pending Tasks", "Completed Tasks"],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  document_verification_officer: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: [
        "Document Overview",
        "Pending Verification",
        "Rejected Documents",
      ],
    },
    {
      title: "Document Queue",
      icon: "Inbox",
      children: ["New Documents", "Pending Documents", "Priority Documents"],
    },
    {
      title: "Student Package View",
      icon: "PackageCheck",
      children: [
        "Assigned Services",
        "Assigned Packages",
        "Required Documents by Package",
      ],
    },
    {
      title: "Verification",
      icon: "BadgeCheck",
      children: ["Verify Document", "Reject Document", "Request Correction"],
    },
    {
      title: "Student Documents",
      icon: "FolderOpen",
      children: [
        "Academic Documents",
        "Passport Documents",
        "Financial Documents",
        "Visa Documents",
      ],
    },
    {
      title: "Document Checklist",
      icon: "ListChecks",
      children: [
        "Required Documents",
        "Missing Documents",
        "Completed Checklist",
      ],
    },
    {
      title: "Reports",
      icon: "BarChart3",
      children: [
        "Verification Report",
        "Pending Document Report",
        "Rejection Report",
      ],
    },
    { title: "Notifications", icon: "Bell", children: ["My Notifications"] },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],

  system_admin: [
    {
      title: "Dashboard",
      icon: "LayoutDashboard",
      children: ["System Overview", "Server Status", "Integration Status"],
    },
    {
      title: "System Configuration",
      icon: "Settings",
      children: [
        "General Settings",
        "Environment Settings",
        "Maintenance Mode",
      ],
    },
    {
      title: "Module Configuration",
      icon: "SlidersHorizontal",
      children: [
        "Services Module Settings",
        "Product Module Settings",
        "Package Module Settings",
      ],
    },
    {
      title: "Integration Settings",
      icon: "Plug",
      children: [
        "Email Integration",
        "SMS Integration",
        "WhatsApp Integration",
        "Payment Gateway",
        "API Keys",
      ],
    },
    {
      title: "Security Settings",
      icon: "LockKeyhole",
      children: [
        "Password Policy",
        "Login Security",
        "Two-Factor Authentication",
        "IP Restriction",
      ],
    },
    {
      title: "Backup Management",
      icon: "DatabaseBackup",
      children: [
        "Backup List",
        "Create Backup",
        "Restore Backup",
        "Backup Schedule",
      ],
    },
    {
      title: "Logs",
      icon: "ScrollText",
      children: ["Error Logs", "Login Logs", "API Logs", "Email/SMS Logs"],
    },
    {
      title: "API Management",
      icon: "Webhook",
      children: ["API Settings", "API Usage", "API Tokens", "Webhooks"],
    },
    {
      title: "Storage Management",
      icon: "HardDrive",
      children: ["File Storage", "Storage Usage", "Cleanup Tools"],
    },
    {
      title: "Notifications",
      icon: "Bell",
      children: ["System Alerts", "Error Alerts"],
    },
    {
      title: "Profile",
      icon: "UserCircle",
      children: ["My Profile", "Change Password", "Logout"],
    },
  ],
};

import { MenuModule, MenuItem } from "@/types/menu.types";

function getSubMenuIcon(title: string, parentIcon: string): string {
  const t = title.toLowerCase();

  if (/(add|create|new|book|upload|import|assign|forward|generate)/.test(t))
    return "Plus";
  if (/(report|analytics|summary|performance|roi|growth|usage)/.test(t))
    return "BarChart3";
  if (/(setting|config|policy|restriction|gateway|api|key)/.test(t))
    return "Settings";
  if (/(user|users|profile|role|permission|admin|agent|student)/.test(t))
    return "Users";
  if (/(payment|invoice|billing|receipt|refund|commission|tax|due)/.test(t))
    return "WalletCards";
  if (/(ticket|support|request|help)/.test(t)) return "LifeBuoy";
  if (/(document|file|application|offer|checklist|log)/.test(t))
    return "FileText";
  if (/(visa|admission|university|course|country)/.test(t))
    return "GraduationCap";
  if (/(task|follow-up|todo|pending|overdue|schedule|calendar)/.test(t))
    return "ListTodo";
  if (/(notification|announcement|message|whatsapp|sms|email)/.test(t))
    return "Bell";
  if (/(security|two-factor|backup|audit)/.test(t)) return "ShieldCheck";

  return parentIcon;
}

export function getMenuForRole(role: RoleKey): MenuModule[] {
  const menus = roleMenus[role] || [];

  const menuTree: MenuItem[] = menus.map((menu, index) => {
    const parentId = `m_${index}`;
    return {
      id: parentId,
      title: menu.title,
      url: `/${menu.title.toLowerCase().replace(/\s+/g, "-")}`,
      icon: menu.icon,
      order: index + 1,
      isVisible: true,
      parentId: null,
      permissions: [],
      children: menu.children.map((child, cIndex) => ({
        id: `${parentId}_c_${cIndex}`,
        title: child,
        url: `/${menu.title.toLowerCase().replace(/\s+/g, "-")}/${child.toLowerCase().replace(/\s+/g, "-")}`,
        icon: getSubMenuIcon(child, menu.icon),
        order: cIndex + 1,
        isVisible: true,
        parentId: parentId,
        permissions: [],
        children: [],
      })),
    };
  });

  return [
    {
      moduleId: `mod_${role}`,
      moduleName: "Main",
      moduleDescription: `${role} module`,
      menuTree: menuTree,
    },
  ];
}
