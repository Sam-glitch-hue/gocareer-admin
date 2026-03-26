import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Bell, Search } from "lucide-react";
import type { Section } from "./Sidebar";

const sectionTitles: Record<Section, string> = {
  overview: "Overview",
  recruiters: "Recruiters",
  candidates: "Candidates",
  jobs: "Job Listings",
  subscriptions: "Subscriptions",
  transactions: "Transactions",
  support: "Support Tickets",
  moderation: "Moderation",
  analytics: "Analytics",
  settings: "Settings",
};

interface HeaderProps {
  section: Section;
}

export default function Header({ section }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 sticky top-0 z-20">
      <div>
        <h1 className="text-[22px] font-semibold text-gray-900">
          {sectionTitles[section]}
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search..."
            className="pl-9 h-9 w-56 rounded-full border-gray-200 bg-gray-50 text-sm focus:w-64 transition-all"
            data-ocid="header.search_input"
          />
        </div>
        <button
          type="button"
          className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
          data-ocid="header.notification.button"
        >
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
        </button>
        <Avatar className="w-8 h-8 cursor-pointer">
          <AvatarImage src="https://i.pravatar.cc/150?img=1" alt="Admin" />
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
