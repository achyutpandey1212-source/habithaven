import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layout } from "@/components/Layout";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Trophy, TrendingUp, History as HistoryIcon } from "lucide-react";

const data = [
  { name: "Mon", score: 80 },
  { name: "Tue", score: 65 },
  { name: "Wed", score: 90 },
  { name: "Thu", score: 45 },
  { name: "Fri", score: 100 },
  { name: "Sat", score: 85 },
  { name: "Sun", score: 70 },
];

const COLORS = ["#FFB6C1", "#98FB98", "#DDA0DD", "#87CEFA", "#FFD700", "#FFA07A", "#ADD8E6"];

export default function History() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Layout>
      <div className="max-w-5xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-800">History & Insights</h1>
            <p className="text-gray-500">Track your journey and celebrate your progress.</p>
          </div>
          <Select defaultValue="week">
            <SelectTrigger className="w-[180px] bg-white border-gray-200 rounded-xl">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Last 7 Days</SelectItem>
              <SelectItem value="month">Last 30 Days</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Calendar Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1"
          >
            <Card className="border-none shadow-sm bg-white/80 backdrop-blur-sm h-full rounded-3xl overflow-hidden">
              <CardHeader className="bg-pink-50/50 border-b border-pink-100 pb-4">
                <CardTitle className="flex items-center gap-2 text-pink-700">
                  <CalendarIcon className="w-5 h-5" />
                  Monthly Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  className="rounded-md border-none"
                  classNames={{
                    day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                    day_today: "bg-accent text-accent-foreground",
                  }}
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats & Charts */}
          <div className="md:col-span-2 space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Perfect Days", value: "12", icon: Trophy, color: "bg-yellow-100 text-yellow-600" },
                { label: "Current Streak", value: "5", icon: TrendingUp, color: "bg-green-100 text-green-600" },
                { label: "Total Habits", value: "148", icon: HistoryIcon, color: "bg-blue-100 text-blue-600" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-2">
                      <div className={`p-3 rounded-full ${stat.color} mb-1`}>
                        <stat.icon className="w-5 h-5" />
                      </div>
                      <span className="text-2xl font-bold text-gray-800">{stat.value}</span>
                      <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">{stat.label}</span>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden">
                <CardHeader className="border-b border-gray-50 pb-4">
                  <CardTitle className="text-gray-700 font-display">Consistency Score</CardTitle>
                </CardHeader>
                <CardContent className="p-6 h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#9CA3AF', fontSize: 12 }} 
                      />
                      <YAxis hide />
                      <Tooltip 
                        cursor={{ fill: '#F3F4F6' }}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="score" radius={[8, 8, 8, 8]}>
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
