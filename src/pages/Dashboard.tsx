import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle, Activity } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const mockHistory = [
  { username: "@john_doe", result: "genuine", confidence: 92, date: "2026-04-10" },
  { username: "@bot_factory", result: "fake", confidence: 87, date: "2026-04-09" },
  { username: "@real_sarah", result: "genuine", confidence: 95, date: "2026-04-09" },
  { username: "@spam_king22", result: "fake", confidence: 91, date: "2026-04-08" },
  { username: "@travel_lover", result: "genuine", confidence: 88, date: "2026-04-08" },
  { username: "@xyz12345", result: "fake", confidence: 78, date: "2026-04-07" },
];

const barData = [
  { name: "Mon", scans: 12 },
  { name: "Tue", scans: 19 },
  { name: "Wed", scans: 8 },
  { name: "Thu", scans: 25 },
  { name: "Fri", scans: 14 },
  { name: "Sat", scans: 6 },
  { name: "Sun", scans: 3 },
];

const pieData = [
  { name: "Genuine", value: 62 },
  { name: "Fake", value: 38 },
];

const PIE_COLORS = ["hsl(160, 100%, 45%)", "hsl(0, 72%, 55%)"];

const Dashboard = () => {
  const stats = [
    { icon: Activity, label: "Total Scans", value: "87", color: "text-accent" },
    { icon: CheckCircle, label: "Genuine", value: "54", color: "text-success" },
    { icon: AlertTriangle, label: "Fake", value: "33", color: "text-danger" },
    { icon: Shield, label: "Accuracy", value: "94%", color: "text-primary" },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground mb-8">Overview of your profile detection activity.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="flex items-center gap-2 mb-2">
                <s.icon className={`h-4 w-4 ${s.color}`} />
                <span className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</span>
              </div>
              <span className="font-display text-2xl font-bold text-foreground">{s.value}</span>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-2 rounded-lg border border-border bg-card p-6"
          >
            <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider mb-4">Weekly Scans</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData}>
                <XAxis dataKey="name" tick={{ fill: "hsl(215, 12%, 50%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "hsl(215, 12%, 50%)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 14%, 18%)", borderRadius: 8, color: "hsl(210, 20%, 92%)" }}
                />
                <Bar dataKey="scans" fill="hsl(160, 100%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="rounded-lg border border-border bg-card p-6 flex flex-col items-center"
          >
            <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider mb-4 self-start">Distribution</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" strokeWidth={0}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex gap-4 mt-2">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                  {d.name} ({d.value}%)
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* History */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-lg border border-border bg-card overflow-hidden"
        >
          <div className="p-4 border-b border-border">
            <h3 className="font-display text-sm font-semibold text-foreground uppercase tracking-wider">Recent Analysis</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Profile</th>
                  <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Result</th>
                  <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Confidence</th>
                  <th className="px-4 py-3 text-muted-foreground font-medium text-xs uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                {mockHistory.map((h) => (
                  <tr key={h.username + h.date} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <td className="px-4 py-3 font-display text-foreground">{h.username}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                        h.result === "fake" ? "bg-danger/10 text-danger" : "bg-success/10 text-success"
                      }`}>
                        {h.result === "fake" ? <AlertTriangle className="h-3 w-3" /> : <CheckCircle className="h-3 w-3" />}
                        {h.result}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-display text-foreground">{h.confidence}%</td>
                    <td className="px-4 py-3 text-muted-foreground">{h.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
