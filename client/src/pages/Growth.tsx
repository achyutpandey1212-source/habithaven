import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, ReferenceLine,
  BarChart, Bar, Cell, ScatterChart, Scatter, ZAxis
} from "recharts";
import { motion } from "framer-motion";
import { Brain, Activity, Zap, Trophy, TrendingUp, Award, Target, Clock, Sun, Moon } from "lucide-react";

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

// Time of Day Analysis (Mock Data)
const timeOfDayData = [
  { time: 'Morning', habits: 12, focus: 85 },
  { time: 'Afternoon', habits: 5, focus: 65 },
  { time: 'Evening', habits: 8, focus: 75 },
  { time: 'Night', habits: 2, focus: 40 },
];

// Scatter Correlation (Exercise vs Coding Focus)
const correlationData = [
  { exercise: 10, focus: 30 },
  { exercise: 30, focus: 50 },
  { exercise: 45, focus: 75 },
  { exercise: 60, focus: 85 },
  { exercise: 20, focus: 45 },
  { exercise: 50, focus: 80 },
  { exercise: 0, focus: 25 },
];

export default function Growth() {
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
            <h1 className="text-3xl font-display font-bold text-gray-800">Growth & Evolution</h1>
            <p className="text-gray-500">Scientific analysis of your personal development.</p>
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
          
          {/* The Compound Effect (Restored) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-green-100 rounded-lg text-green-600">
                     <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">The Compound Effect</CardTitle>
                    <CardDescription>How small daily actions stack up over time.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[300px]">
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

          {/* The 1% Rule Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                     <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">The 1% Rule</CardTitle>
                    <CardDescription>1.01³⁶⁵ = 37.78 vs 0.99³⁶⁵ = 0.03</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[300px]">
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

          {/* Chronotype Analysis (Time of Day) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
                     <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">Chronotype Analysis</CardTitle>
                    <CardDescription>When are you most productive?</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timeOfDayData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af' }} />
                    <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}/>
                    <Bar dataKey="focus" fill="#fbbf24" radius={[8, 8, 8, 8]} name="Focus Score" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Habit Correlation Matrix */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.55 }}
          >
            <Card className="border-none shadow-sm bg-white rounded-3xl overflow-hidden h-full">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                     <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="font-display text-xl">Habit Correlation</CardTitle>
                    <CardDescription>Relationship: Exercise (min) vs Focus Score</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis type="number" dataKey="exercise" name="Exercise" unit="m" axisLine={false} tickLine={false} />
                    <YAxis type="number" dataKey="focus" name="Focus" axisLine={false} tickLine={false} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                    <Scatter name="Days" data={correlationData} fill="#3b82f6" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Identity Shift Progress */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-2"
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
            transition={{ delay: 0.65 }}
            className="lg:col-span-2"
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
        </div>
      </div>
    </Layout>
  );
}
