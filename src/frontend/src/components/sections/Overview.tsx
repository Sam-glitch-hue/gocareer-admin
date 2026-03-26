import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  candidates,
  jobCategoryData,
  recruiters,
  userGrowthData,
} from "@/data/mockData";
import {
  Briefcase,
  IndianRupee,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const kpis = [
  {
    label: "Total Recruiters",
    value: "247",
    delta: "+12%",
    icon: <Users className="w-5 h-5" />,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    label: "Total Candidates",
    value: "1,842",
    delta: "+18%",
    icon: <UserCheck className="w-5 h-5" />,
    gradient: "linear-gradient(135deg, #0ba360 0%, #3cba92 100%)",
  },
  {
    label: "Active Jobs",
    value: "389",
    delta: "+9%",
    icon: <Briefcase className="w-5 h-5" />,
    gradient: "linear-gradient(135deg, #f46b45 0%, #eea849 100%)",
  },
  {
    label: "Monthly Revenue",
    value: "₹40.03L",
    delta: "+4%",
    icon: <IndianRupee className="w-5 h-5" />,
    gradient: "linear-gradient(135deg, #c471ed 0%, #f64f59 100%)",
  },
];

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-green-100 text-green-700",
    Suspended: "bg-red-100 text-red-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Blocked: "bg-red-100 text-red-700",
  };
  return (
    <span
      className={`text-xs font-semibold px-2 py-0.5 rounded-full ${styles[status] ?? "bg-gray-100 text-gray-600"}`}
    >
      {status}
    </span>
  );
}

export default function Overview() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
        data-ocid="overview.section"
      >
        {kpis.map((kpi, i) => (
          <Card
            key={kpi.label}
            className="border-0 shadow-md overflow-hidden"
            style={{ background: kpi.gradient }}
            data-ocid={`overview.card.${i + 1}`}
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-white/80 mb-1">{kpi.label}</p>
                  <p className="text-3xl font-bold text-white">{kpi.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-3 h-3 text-white/90" />
                    <span className="text-xs font-medium text-white/90">
                      {kpi.delta} this month
                    </span>
                  </div>
                </div>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/20 text-white flex-shrink-0">
                  {kpi.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* User Growth */}
        <Card className="border-0 shadow-sm lg:col-span-3">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-800">
              User Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: 12 }}
                />
                <Line
                  type="monotone"
                  dataKey="recruiters"
                  stroke="#2F80ED"
                  strokeWidth={2}
                  dot={false}
                  name="Recruiters"
                />
                <Line
                  type="monotone"
                  dataKey="candidates"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={false}
                  name="Candidates"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Job Categories */}
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-gray-800">
              Jobs by Category
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={jobCategoryData} layout="vertical">
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#F3F4F6"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10, fill: "#9CA3AF" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  tick={{ fontSize: 10, fill: "#6B7280" }}
                  axisLine={false}
                  tickLine={false}
                  width={72}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar
                  dataKey="jobs"
                  fill="#2F80ED"
                  radius={[0, 4, 4, 0]}
                  name="Jobs"
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Recruiters */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-800">
              Recent Recruiters
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {recruiters.slice(0, 5).map((r) => (
              <div
                key={r.id}
                className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
              >
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarImage src={r.avatar} alt={r.name} />
                  <AvatarFallback>{r.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {r.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">{r.company}</p>
                </div>
                <StatusPill status={r.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Candidates */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-800">
              Recent Candidates
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {candidates.slice(0, 5).map((c) => (
              <div
                key={c.id}
                className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
              >
                <Avatar className="w-8 h-8 flex-shrink-0">
                  <AvatarImage src={c.avatar} alt={c.name} />
                  <AvatarFallback>{c.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {c.name}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {c.skills.slice(0, 2).join(" · ")}
                  </p>
                </div>
                <StatusPill status={c.status} />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
