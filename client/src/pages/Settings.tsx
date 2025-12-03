import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell, Moon, Volume2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  const [darkMode, setDarkMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const toggleSound = (checked: boolean) => {
    setSoundEnabled(checked);
    if (checked) {
      // Mock sound play
      toast({
        title: "Sound Enabled",
        description: "You will now hear gentle sound effects.",
        duration: 2000,
      });
    }
  };

  const toggleNotifications = (checked: boolean) => {
    setNotifications(checked);
    toast({
      title: checked ? "Notifications On" : "Notifications Off",
      description: checked ? "We'll remind you to stay consistent!" : "You won't receive alerts.",
      duration: 2000,
    });
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">Settings</h1>
          <p className="text-gray-500 mb-8">Manage your preferences.</p>
        </motion.div>

        {/* Preferences Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden mb-6">
            <CardHeader>
              <CardTitle className="text-xl font-display">App Preferences</CardTitle>
              <CardDescription>Customize how the app looks and feels.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold text-gray-700">Dark Mode</Label>
                    <p className="text-xs text-gray-400">Switch between light and dark themes</p>
                  </div>
                </div>
                <Switch 
                  checked={darkMode}
                  onCheckedChange={setDarkMode}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                    <Volume2 className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold text-gray-700">Sound Effects</Label>
                    <p className="text-xs text-gray-400">Play gentle sounds on interaction</p>
                  </div>
                </div>
                <Switch 
                  checked={soundEnabled}
                  onCheckedChange={toggleSound}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                    <Bell className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold text-gray-700">Notifications</Label>
                    <p className="text-xs text-gray-400">Daily reminders and streak alerts</p>
                  </div>
                </div>
                <Switch 
                  checked={notifications}
                  onCheckedChange={toggleNotifications}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <p className="text-center text-xs text-gray-400 pt-8">
          Habit Haven v1.1.0 • Made with ❤️
        </p>
      </div>
    </Layout>
  );
}
