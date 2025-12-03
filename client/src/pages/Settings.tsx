import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Bell, Moon, Volume2, Shield, Smartphone, LogOut } from "lucide-react";
import { motion } from "framer-motion";

export default function Settings() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-display font-bold text-gray-800 mb-2">Settings</h1>
          <p className="text-gray-500 mb-8">Manage your preferences and account settings.</p>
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
                <Switch />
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
                <Switch defaultChecked />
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
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Account Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-display">Account & Privacy</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold text-gray-700 group-hover:text-primary transition-colors">Privacy Settings</Label>
                    <p className="text-xs text-gray-400">Manage your data and visibility</p>
                  </div>
                </div>
                <div className="text-gray-300 group-hover:text-primary">→</div>
              </div>

              <div className="flex items-center justify-between cursor-pointer group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold text-gray-700 group-hover:text-primary transition-colors">Connected Devices</Label>
                    <p className="text-xs text-gray-400">Manage devices logged into your account</p>
                  </div>
                </div>
                <div className="text-gray-300 group-hover:text-primary">→</div>
              </div>

              <div className="pt-4">
                 <Button variant="destructive" className="w-full rounded-xl h-12 font-bold">
                   <LogOut className="w-4 h-4 mr-2" />
                   Log Out
                 </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <p className="text-center text-xs text-gray-400 pt-8">
          Habit Haven v1.0.0 • Made with ❤️
        </p>
      </div>
    </Layout>
  );
}
