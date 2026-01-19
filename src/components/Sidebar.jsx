import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Users,
  User,
  Home,
  GraduationCap,
  Building2,
  UserMinus,
  School,
  Trophy,
  Book,
  Heart,
  Stethoscope,
  Baby,
  Users2,
  Shield,
  Scale,
  Briefcase,
  FileText,
  Gavel,
  Megaphone,
  ChevronRight,
  Activity,
  Syringe,
  Pill,
  Cross,
  ClipboardCheck,
  BookOpen,
  Award,
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const Sidebar = ({ sidebarOpen, setSidebarOpen, activeItem = null }) => {
  const location = useLocation();

  // Determine active tab based on current pathname
  const getActiveTab = () => {
    const pathname = location.pathname;
    if (pathname.startsWith("/education/")) return "education";
    if (pathname.startsWith("/health/")) return "health";
    if (pathname.startsWith("/social-justice/")) return "socialJustice";
    return null;
  };

  const [activeTab, setActiveTab] = useState(getActiveTab());

  // Update active tab when location changes
  useEffect(() => {
    setActiveTab(getActiveTab());
  }, [location.pathname]);

  const tabs = {
    education: {
      name: "Education",
      icon: GraduationCap,
      subtabs: [
        {
          name: "Study Centers",
          icon: Building2,
          path: "/education/study-centers",
        },
        { name: "SC Students", icon: Users, path: "/education/sc-students" },
        { name: "Teachers", icon: BookOpen, path: "/education/teachers" },
        {
          name: "Group Leaders",
          icon: Award,
          path: "/education/group-leaders",
        },
        { name: "Dropouts", icon: UserMinus, path: "/education/dropouts" },
        { name: "Schools", icon: School, path: "/education/schools" },
        {
          name: "Competitive Exams",
          icon: Trophy,
          path: "/education/competitive-exams",
        },
        {
          name: "Board Preparation",
          icon: Book,
          path: "/education/board-preparation",
        },
      ],
    },
    health: {
      name: "Health",
      icon: Heart,
      subtabs: [
        {
          name: "Health Camps",
          icon: Stethoscope,
          path: "/health/health-camps",
        },
        { name: "Elderly", icon: Users2, path: "/health/elderly" },
        { name: "Mother & Child", icon: Baby, path: "/health/mother-child" },
        { name: "PwD", icon: User, path: "/health/pwd" },
        { name: "Adolescents", icon: Users, path: "/health/adolescents" },
        { name: "Tuberculosis", icon: Activity, path: "/health/tuberculosis" },
        { name: "HIV", icon: Shield, path: "/health/hiv" },
        { name: "Leprosy", icon: Cross, path: "/health/leprosy" },
        { name: "Addiction", icon: Pill, path: "/health/addiction" },
        {
          name: "Other Diseases",
          icon: Syringe,
          path: "/health/other-diseases",
        },
      ],
    },
    socialJustice: {
      name: "Social Justice",
      icon: Scale,
      subtabs: [
        {
          name: "CBUCBO Details",
          icon: Briefcase,
          path: "/social-justice/cbucbo-details",
        },
        {
          name: "Entitlements",
          icon: FileText,
          path: "/social-justice/entitlements",
        },
        {
          name: "Legal Aid Services",
          icon: Gavel,
          path: "/social-justice/legal-aid",
        },
        {
          name: "Workshops & Awareness",
          icon: Megaphone,
          path: "/social-justice/workshops",
        },
      ],
    },
  };

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-card shadow-2xl transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 min-h-screen flex flex-col border-r border-slate-200 dark:border-slate-700`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-slate-200 dark:border-slate-700 bg-gradient-to-r from-blue-600 to-blue-700 shadow-md flex-shrink-0">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-sm">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-lg font-semibold text-white">
              Seva Kendra CRM
            </span>
          </div>
          <div className="flex items-center">
            <ThemeToggle className="text-white" />
          </div>
        </div>

        <nav className="flex-1 mt-6 overflow-y-auto pb-4 overflow-x-hidden">
          {/* Dashboard Link */}
          <div className="px-4 mb-6">
            <Link
              to="/dashboard"
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                location.pathname === "/dashboard"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 hover:shadow-sm"
              }`}
            >
              <Home className="mr-3 h-5 w-5" />
              Dashboard
            </Link>
          </div>

          {/* Tracking Link */}
          <div className="px-4 mb-6">
            <Link
              to="/tracking"
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                location.pathname === "/tracking"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 hover:shadow-sm"
              }`}
            >
              <ClipboardCheck className="mr-3 h-5 w-5" />
              Follow-ups & Tracking
            </Link>
          </div>

          {/* Module Reports Link */}
          <div className="px-4 mb-6">
            <Link
              to="/module-reports"
              className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                location.pathname === "/module-reports"
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 hover:shadow-sm"
              }`}
            >
              <FileText className="mr-3 h-5 w-5" />
              Module Reports
            </Link>
          </div>

          {/* Tabbed Navigation */}
          <div className="px-4">
            {Object.entries(tabs).map(([tabKey, tab]) => (
              <div key={tabKey} className="mb-4">
                {/* Main Tab Header */}
                <button
                  onClick={() =>
                    setActiveTab(activeTab === tabKey ? null : tabKey)
                  }
                  className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeTab === tabKey
                      ? "bg-blue-600 text-white shadow-md border-l-4 border-blue-400"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-center">
                    <tab.icon className="mr-3 h-5 w-5" />
                    {tab.name}
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform ${
                      activeTab === tabKey ? "rotate-90" : ""
                    }`}
                  />
                </button>

                {/* Subtabs */}
                {activeTab === tabKey && (
                  <div className="mt-2 ml-4 space-y-1">
                    {tab.subtabs.map((subtab) => {
                      const isActive = location.pathname === subtab.path;
                      return (
                        <Link
                          key={subtab.name}
                          to={subtab.path}
                          className={`flex items-center px-4 py-2 text-sm rounded-lg transition-all duration-200 ${
                            isActive
                              ? "bg-blue-100 text-blue-700 font-medium shadow-sm dark:bg-blue-900 dark:text-blue-200"
                              : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                          }`}
                        >
                          <subtab.icon className="mr-3 h-4 w-4" />
                          {subtab.name}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
