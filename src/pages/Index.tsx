import { Link } from "react-router-dom";
import { Shield, Search, BarChart3, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Search,
    title: "Profile Analysis",
    description: "Enter any social media profile and get an instant risk assessment powered by behavioral analysis.",
  },
  {
    icon: BarChart3,
    title: "Visual Insights",
    description: "Understand exactly why a profile is flagged with detailed feature breakdowns and confidence scores.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get real-time detection results in under 2 seconds with our optimized scoring engine.",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 scan-line pointer-events-none" />
        <div className="container mx-auto px-4 py-24 md:py-36 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-8">
              <Shield className="h-4 w-4" />
              AI-Powered Detection
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Detect{" "}
              <span className="text-primary text-glow-primary">Fake Profiles</span>
              <br />
              Before They Reach You
            </h1>

            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10">
              Analyze social media profiles using machine learning and behavioral patterns.
              Get instant results with confidence scores.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="glow-primary font-display text-base">
                <Link to="/detect">Start Detection</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="font-display text-base">
                <Link to="/dashboard">View Dashboard</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Decorative grid */}
        <div className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(160 100% 45% / 0.3) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15 }}
              className="rounded-lg border border-border bg-card p-6 hover:border-primary/30 transition-colors"
            >
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-border">
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "95%+", label: "Accuracy" },
              { value: "<2s", label: "Response Time" },
              { value: "6+", label: "Risk Factors" },
              { value: "24/7", label: "Availability" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-3xl font-bold text-primary text-glow-primary">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-display text-foreground">
            <Shield className="h-4 w-4 text-primary" />
            ProfileGuard
          </div>
          <span>© 2026 All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default Index;
