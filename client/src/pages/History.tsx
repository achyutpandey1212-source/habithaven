import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip
} from "recharts";
import { motion } from "framer-motion";
import { Brain, Activity, Zap, Trophy } from "lucide-react";

const wheelOfLifeData = [
  { subject: 'Health', A: 120, fullMark: 150 },
  { subject: 'Mindfulness', A: 98, fullMark: 150 },
  { subject: 'Career', A: 86, fullMark: 150 },
  { subject: 'Social', A: 99, fullMark: 150 },
  { subject: 'Creativity', A: 85, fullMark: 150 },
  { subject: 'Learning', A: 65, fullMark: 150 },
];

const compoundEffectData = [
  { name: 'Week 1', score: 20 },
  { name: 'Week 2', score: 35 },
  { name: 'Week 3', score: 45 },
  { name: 'Week 4', score: 60 },
  { name: 'Week 5', score: 75 },
  { name: 'Week 6', score: 95 },
  { name: 'Week 7', score: 110 },
  { name: 'Week 8', score: 135 },
];

export default function History() {
  const [range, setRange] = useState("month");

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-800">Scientific Insights</h1>
            <p className="text-gray-500">Data-driven analysis of your personal growth.</p>
          </div>
          <Select value={range} onValueChange={setRange}>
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

        {/* Top Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: "Dopamine Baseline", value: "+12%", sub: "vs last week", icon: Brain, color: "text-pink-500 bg-pink-50" },
            { label: "Flow State Hours", value: "24h", sub: "Deep Work", icon: Zap, color: "text-yellow-500 bg-yellow-50" },
            { label: "Consistency Score", value: "8.5/10", sub: "Compound Effect", icon: Activity, color: "text-blue-500 bg-blue-50" },
            { label: "Habit Strength", value: "Forming", sub: "45 days to solid", icon: Trophy, color: "text-green-500 bg-green-50" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="border-none shadow-sm bg-white rounded-2xl hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-xl ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded-full text-gray-500">{stat.sub}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                  <p className="text-sm font-medium text-gray-400">{stat.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Radar Chart: Wheel of Life */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <CardTitle className="font-display text-xl">The Wheel of Balance</CardTitle>
                <CardDescription>Visualizing your energy distribution across key life areas.</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={wheelOfLifeData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 'bold' }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                    <Radar
                      name="Alex"
                      dataKey="A"
                      stroke="#FFB6C1"
                      strokeWidth={3}
                      fill="#FFB6C1"
                      fillOpacity={0.4}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Area Chart: Compound Effect */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <CardTitle className="font-display text-xl">The Compound Effect</CardTitle>
                <CardDescription>How small daily actions are stacking up over time.</CardDescription>
              </CardHeader>
              <CardContent className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={compoundEffectData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#98FB98" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#98FB98" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#22c55e" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorScore)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
