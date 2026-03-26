import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Camera } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Settings() {
  const [name, setName] = useState("Alex Johnson");
  const [email, setEmail] = useState("admin@gocareer.com");

  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [openRegistration, setOpenRegistration] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function saveProfile() {
    toast.success("Profile updated successfully");
  }

  function changePassword() {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all password fields");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    toast.success("Password changed successfully");
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  return (
    <div className="max-w-2xl space-y-6">
      {/* Admin Profile */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-800">
            Admin Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Avatar className="w-16 h-16">
                <AvatarImage
                  src="https://i.pravatar.cc/150?img=1"
                  alt="Admin"
                />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <button
                type="button"
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white"
                style={{ background: "#2F80ED" }}
              >
                <Camera className="w-3 h-3" />
              </button>
            </div>
            <div>
              <p className="font-semibold text-gray-900">{name}</p>
              <p className="text-sm text-gray-500">Super Administrator</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="admin-name"
                className="text-sm font-medium text-gray-700"
              >
                Full Name
              </Label>
              <Input
                id="admin-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border-gray-200"
                data-ocid="settings.name.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="admin-email"
                className="text-sm font-medium text-gray-700"
              >
                Email Address
              </Label>
              <Input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-gray-200"
                data-ocid="settings.email.input"
              />
            </div>
          </div>

          <Button
            onClick={saveProfile}
            className="text-white text-sm"
            style={{ background: "#0B1F3A" }}
            data-ocid="settings.profile.save_button"
          >
            Save Changes
          </Button>
        </CardContent>
      </Card>

      {/* Platform Config */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-800">
            Platform Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            {
              id: "maintenance",
              label: "Maintenance Mode",
              desc: "Take the platform offline for maintenance",
              value: maintenanceMode,
              onChange: setMaintenanceMode,
              ocid: "settings.maintenance.switch",
            },
            {
              id: "registration",
              label: "Open Registration",
              desc: "Allow new users to register",
              value: openRegistration,
              onChange: setOpenRegistration,
              ocid: "settings.registration.switch",
            },
            {
              id: "emails",
              label: "Email Notifications",
              desc: "Send automated emails to users",
              value: emailNotifications,
              onChange: setEmailNotifications,
              ocid: "settings.emails.switch",
            },
          ].map((item, i) => (
            <div key={item.id}>
              {i > 0 && <Separator className="mb-4" />}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
                <Switch
                  checked={item.value}
                  onCheckedChange={(v) => {
                    item.onChange(v);
                    toast.success(
                      `${item.label} ${v ? "enabled" : "disabled"}`,
                    );
                  }}
                  data-ocid={item.ocid}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-800">
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Dark Mode</p>
              <p className="text-xs text-gray-500 mt-0.5">
                Toggle dark mode for the dashboard
              </p>
            </div>
            <Switch
              checked={darkMode}
              onCheckedChange={(v) => {
                setDarkMode(v);
                toast.info(
                  `Dark mode ${v ? "enabled" : "disabled"} (preview only)`,
                );
              }}
              data-ocid="settings.darkmode.switch"
            />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base font-semibold text-gray-800">
            Security
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label
              htmlFor="old-pass"
              className="text-sm font-medium text-gray-700"
            >
              Current Password
            </Label>
            <Input
              id="old-pass"
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="border-gray-200"
              data-ocid="settings.oldpassword.input"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label
                htmlFor="new-pass"
                className="text-sm font-medium text-gray-700"
              >
                New Password
              </Label>
              <Input
                id="new-pass"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="border-gray-200"
                data-ocid="settings.newpassword.input"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="confirm-pass"
                className="text-sm font-medium text-gray-700"
              >
                Confirm Password
              </Label>
              <Input
                id="confirm-pass"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="border-gray-200"
                data-ocid="settings.confirmpassword.input"
              />
            </div>
          </div>
          <Button
            onClick={changePassword}
            variant="outline"
            className="text-sm border-gray-200"
            data-ocid="settings.password.save_button"
          >
            Change Password
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
