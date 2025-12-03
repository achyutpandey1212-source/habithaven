import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Edit2, MapPin, Link as LinkIcon, Calendar } from "lucide-react";
import { motion } from "framer-motion";

export default function Profile() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2.5rem] shadow-sm border border-white/60 overflow-hidden relative mb-8"
        >
          {/* Cover Image */}
          <div className="h-48 bg-gradient-to-r from-pink-200 via-purple-200 to-indigo-200 relative">
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
          </div>

          <div className="px-8 pb-8 relative">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-white bg-white shadow-md overflow-hidden">
                  <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <Button 
                  size="icon" 
                  variant="secondary" 
                  className="absolute bottom-0 right-0 rounded-full shadow-md h-8 w-8"
                >
                  <Edit2 className="w-4 h-4" />
                </Button>
              </div>

              {/* Info */}
              <div className="flex-1 pt-2">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-display font-bold text-gray-900">Alex Johnson</h1>
                    <p className="text-gray-500 font-medium">@alex_grow</p>
                  </div>
                  <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-sm">
                    Edit Profile
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span>San Francisco, CA</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <LinkIcon className="w-4 h-4 text-gray-400" />
                    <a href="#" className="hover:text-primary hover:underline">alex.dev</a>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span>Joined Jan 2024</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="mt-8 max-w-2xl">
              <h3 className="font-bold text-gray-800 mb-2">About Me</h3>
              <p className="text-gray-600 leading-relaxed">
                Passionate about self-improvement and building consistent habits. Currently focusing on 
                coding every day and maintaining a healthy lifestyle. Love kawaii aesthetics! ✨
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl h-full">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Badges Collection</span>
                  <span className="text-sm font-normal text-gray-400">12/50 Unlocked</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { icon: "🌱", bg: "bg-green-100" },
                    { icon: "🔥", bg: "bg-orange-100" },
                    { icon: "💧", bg: "bg-blue-100" },
                    { icon: "⭐", bg: "bg-yellow-100" },
                    { icon: "🧘", bg: "bg-purple-100" },
                    { icon: "📚", bg: "bg-pink-100" },
                    { icon: "🎨", bg: "bg-indigo-100" },
                    { icon: "🔒", bg: "bg-gray-100 opacity-50" },
                  ].map((badge, i) => (
                    <div 
                      key={i} 
                      className={`aspect-square rounded-2xl ${badge.bg} flex items-center justify-center text-2xl cursor-pointer hover:scale-110 transition-transform`}
                    >
                      {badge.icon}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Detailed */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl h-full">
              <CardHeader>
                <CardTitle>Habit Distribution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { label: "Health", percent: 85, color: "bg-green-400" },
                  { label: "Productivity", percent: 62, color: "bg-blue-400" },
                  { label: "Mindfulness", percent: 94, color: "bg-purple-400" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-bold text-gray-600 mb-2">
                      <span>{stat.label}</span>
                      <span>{stat.percent}%</span>
                    </div>
                    <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${stat.color}`} 
                        style={{ width: `${stat.percent}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
                
                <div className="pt-4 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-500">Total Focus Time</span>
                    <span className="font-bold text-gray-800">142h 30m</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
