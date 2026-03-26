import {
  ArrowLeftRight,
  BarChart3,
  Briefcase,
  CreditCard,
  HeadphonesIcon,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldAlert,
  UserCheck,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

export type Section =
  | "overview"
  | "recruiters"
  | "candidates"
  | "jobs"
  | "subscriptions"
  | "transactions"
  | "support"
  | "moderation"
  | "analytics"
  | "settings";

const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
  {
    id: "overview",
    label: "Overview",
    icon: <LayoutDashboard className="w-4 h-4" />,
  },
  {
    id: "recruiters",
    label: "Recruiters",
    icon: <Users className="w-4 h-4" />,
  },
  {
    id: "candidates",
    label: "Candidates",
    icon: <UserCheck className="w-4 h-4" />,
  },
  { id: "jobs", label: "Jobs", icon: <Briefcase className="w-4 h-4" /> },
  {
    id: "subscriptions",
    label: "Subscriptions",
    icon: <CreditCard className="w-4 h-4" />,
  },
  {
    id: "transactions",
    label: "Transactions",
    icon: <ArrowLeftRight className="w-4 h-4" />,
  },
  {
    id: "support",
    label: "Support",
    icon: <HeadphonesIcon className="w-4 h-4" />,
  },
  {
    id: "moderation",
    label: "Moderation",
    icon: <ShieldAlert className="w-4 h-4" />,
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: <BarChart3 className="w-4 h-4" />,
  },
  { id: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
];

interface SidebarProps {
  activeSection: Section;
  onNavigate: (s: Section) => void;
  onLogout: () => void;
}

export default function Sidebar({
  activeSection,
  onNavigate,
  onLogout,
}: SidebarProps) {
  return (
    <aside
      className="sidebar-gradient fixed left-0 top-0 bottom-0 flex flex-col z-30"
      style={{ width: 240 }}
    >
      {/* Logo */}
      <div
        className="px-6 py-6 flex items-center gap-3 border-b"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: "#2F80ED" }}
        >
          <Briefcase className="w-4 h-4 text-white" />
        </div>
        <span className="text-white font-bold text-lg tracking-wide">
          GoCareer
        </span>
      </div>

      {/* Admin badge */}
      <div
        className="px-6 py-3 border-b"
        style={{ borderColor: "rgba(255,255,255,0.06)" }}
      >
        <span
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          Admin Panel
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm font-medium transition-all duration-150 ${
                isActive ? "nav-item-active" : "nav-item-hover"
              }`}
              style={{
                color: isActive ? "#ffffff" : "rgba(255,255,255,0.65)",
                paddingLeft: isActive ? "18px" : "20px",
              }}
              data-ocid={`nav.${item.id}.link`}
            >
              <span
                style={{
                  color: isActive ? "#2F80ED" : "rgba(255,255,255,0.5)",
                }}
              >
                {item.icon}
              </span>
              {item.label}
              {item.id === "support" && (
                <span
                  className="ml-auto text-xs font-semibold rounded-full px-1.5 py-0.5"
                  style={{ background: "#EF4444", color: "white" }}
                >
                  4
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Log out */}
      <div
        className="px-4 py-4 border-t"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        <motion.button
          whileHover={{ x: 2 }}
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors nav-item-hover"
          style={{ color: "rgba(255,255,255,0.55)" }}
          data-ocid="nav.logout.button"
        >
          <LogOut className="w-4 h-4" />
          Log Out
        </motion.button>
      </div>
    </aside>
  );
}
