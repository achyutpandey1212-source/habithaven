import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, ReferenceLine
} from "recharts";
import { motion } from "framer-motion";
import { Brain, Activity, Zap, Trophy, TrendingUp, Award, Target } from "lucide-react";

const wheelOfLifeData = [
  { subject: 'Health', A: 120, fullMark: 150 },
  { subject: 'Mindfulness', A: 98, fullMark: 150 },
  { subject: 'Career', A: 86, fullMark: 150 },
  { subject: 'Social', A: 99, fullMark: 150 },
  { subject: 'Creativity', A: 85, fullMark: 150 },
  { subject: 'Learning', A: 65, fullMark: 150 },
];

// The 1% Rule Data: 1.01^x vs 0.99^x
const exponentialData = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1;
  return {
    day: `Day ${day}`,
    improvement: Math.pow(1.01, day).toFixed(2),
    decline: Math.pow(0.99, day).toFixed(2),
    baseline: 1
  };
});

const identityShiftData = [
  { stage: "Amateur", progress: 100 },
  { stage: "Consistent", progress: 65 },
  { stage: "Professional", progress: 0 },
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
          
          {/* The 1% Rule Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                     <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">The 1% Rule</CardTitle>
                    <CardDescription>Why consistency matters: 1% better vs 1% worse every day.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={exponentialData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorImprovement" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorDecline" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 10 }} interval={4} />
                    <YAxis hide domain={[0.5, 1.5]} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <ReferenceLine y={1} stroke="#9ca3af" strokeDasharray="3 3" />
                    <Area 
                      type="monotone" 
                      dataKey="improvement" 
                      name="1% Better"
                      stroke="#22c55e" 
                      strokeWidth={3} 
                      fill="url(#colorImprovement)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="decline" 
                      name="1% Worse"
                      stroke="#ef4444" 
                      strokeWidth={3} 
                      fill="url(#colorDecline)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Identity Shift Progress */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <div className="flex items-center gap-2">
                   <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                     <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">Identity Shifting</CardTitle>
                    <CardDescription>You are becoming what you do repeatedly.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {identityShiftData.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="flex justify-between mb-2">
                      <span className="font-bold text-gray-700">{item.stage}</span>
                      <span className="text-xs font-bold bg-gray-100 px-2 py-1 rounded text-gray-500">
                        {item.progress === 100 ? "Completed" : item.progress + "%"}
                      </span>
                    </div>
                    <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                        className={`h-full rounded-full ${
                          index === 0 ? "bg-green-400" : 
                          index === 1 ? "bg-blue-400" : "bg-gray-300"
                        }`}
                      />
                    </div>
                    {index === 1 && (
                      <p className="text-xs text-blue-500 mt-2 font-medium">
                        * Current Stage: You are consistently showing up!
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Radar Chart: Wheel of Life */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                 <div className="flex items-center gap-2">
                   <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                     <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">The Wheel of Balance</CardTitle>
                    <CardDescription>Visualizing your energy distribution.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[300px] flex items-center justify-center">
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
        </div>
      </div>
    </Layout>
  );
}
