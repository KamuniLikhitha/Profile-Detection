import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import ConfidenceGauge from "@/components/ConfidenceGauge";
import FeatureBreakdown from "@/components/FeatureBreakdown";
import { analyzeProfile, type ProfileInput, type DetectionResult } from "@/lib/detection";

const Detect = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [form, setForm] = useState<ProfileInput>({
    username: "",
    followers: 150,
    following: 500,
    posts: 10,
    accountAgeDays: 30,
    hasProfilePic: true,
    hasBio: true,
    isVerified: false,
    engagementRate: 2,
  });

  const handleAnalyze = () => {
    if (!form.username.trim()) return;
    setLoading(true);
    setResult(null);
    // Simulate network delay
    setTimeout(() => {
      const res = analyzeProfile(form);
      setResult(res);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Profile Detection</h1>
          <p className="text-muted-foreground mb-8">Enter profile data to analyze for authenticity.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-lg border border-border bg-card p-6 space-y-5"
          >
            <div>
              <Label className="text-muted-foreground text-xs uppercase tracking-wider">Username / URL</Label>
              <Input
                placeholder="@username or profile URL"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="mt-1.5 bg-secondary border-border font-display"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground text-xs uppercase tracking-wider">Followers</Label>
                <Input
                  type="number" min={0}
                  value={form.followers}
                  onChange={(e) => setForm({ ...form, followers: +e.target.value })}
                  className="mt-1.5 bg-secondary border-border font-display"
                />
              </div>
              <div>
                <Label className="text-muted-foreground text-xs uppercase tracking-wider">Following</Label>
                <Input
                  type="number" min={0}
                  value={form.following}
                  onChange={(e) => setForm({ ...form, following: +e.target.value })}
                  className="mt-1.5 bg-secondary border-border font-display"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-muted-foreground text-xs uppercase tracking-wider">Posts</Label>
                <Input
                  type="number" min={0}
                  value={form.posts}
                  onChange={(e) => setForm({ ...form, posts: +e.target.value })}
                  className="mt-1.5 bg-secondary border-border font-display"
                />
              </div>
              <div>
                <Label className="text-muted-foreground text-xs uppercase tracking-wider">Account Age (days)</Label>
                <Input
                  type="number" min={1}
                  value={form.accountAgeDays}
                  onChange={(e) => setForm({ ...form, accountAgeDays: +e.target.value })}
                  className="mt-1.5 bg-secondary border-border font-display"
                />
              </div>
            </div>

            <div>
              <Label className="text-muted-foreground text-xs uppercase tracking-wider mb-2 block">
                Engagement Rate: {form.engagementRate}%
              </Label>
              <Slider
                value={[form.engagementRate]}
                onValueChange={([v]) => setForm({ ...form, engagementRate: v })}
                max={20} step={0.5}
                className="mt-2"
              />
            </div>

            <div className="flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Switch checked={form.hasProfilePic} onCheckedChange={(v) => setForm({ ...form, hasProfilePic: v })} />
                <Label className="text-sm text-muted-foreground">Profile Picture</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={form.hasBio} onCheckedChange={(v) => setForm({ ...form, hasBio: v })} />
                <Label className="text-sm text-muted-foreground">Bio</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch checked={form.isVerified} onCheckedChange={(v) => setForm({ ...form, isVerified: v })} />
                <Label className="text-sm text-muted-foreground">Verified</Label>
              </div>
            </div>

            <Button onClick={handleAnalyze} disabled={loading || !form.username.trim()} className="w-full glow-primary font-display">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Search className="h-4 w-4 mr-2" />}
              {loading ? "Analyzing..." : "Analyze Profile"}
            </Button>
          </motion.div>

          {/* Result */}
          <div>
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-lg border border-border bg-card p-8 flex flex-col items-center justify-center min-h-[400px]"
                >
                  <div className="relative w-20 h-20">
                    <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
                    <div className="absolute inset-0 rounded-full border-2 border-t-primary animate-spin" />
                  </div>
                  <p className="text-muted-foreground font-display text-sm mt-6">Scanning profile...</p>
                </motion.div>
              )}

              {!loading && result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className={`rounded-lg border bg-card p-6 space-y-6 ${
                    result.isFake ? "border-danger/30 glow-danger" : "border-success/30 glow-primary"
                  }`}
                >
                  {/* Verdict */}
                  <div className="flex items-center gap-3">
                    {result.isFake ? (
                      <AlertTriangle className="h-6 w-6 text-danger" />
                    ) : (
                      <CheckCircle className="h-6 w-6 text-success" />
                    )}
                    <div>
                      <h2 className={`font-display text-xl font-bold ${result.isFake ? "text-danger" : "text-success"}`}>
                        {result.isFake ? "Likely Fake" : "Likely Genuine"}
                      </h2>
                      <p className="text-xs text-muted-foreground">@{form.username}</p>
                    </div>
                  </div>

                  {/* Gauge */}
                  <div className="flex justify-center">
                    <ConfidenceGauge score={result.confidence} isFake={result.isFake} />
                  </div>

                  {/* Summary */}
                  <p className="text-sm text-muted-foreground leading-relaxed">{result.summary}</p>

                  {/* Feature Breakdown */}
                  <div>
                    <h3 className="font-display text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">
                      Risk Factors
                    </h3>
                    <FeatureBreakdown features={result.features} />
                  </div>
                </motion.div>
              )}

              {!loading && !result && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-lg border border-dashed border-border bg-card/50 p-8 flex flex-col items-center justify-center min-h-[400px] text-center"
                >
                  <Search className="h-12 w-12 text-muted-foreground/30 mb-4" />
                  <p className="text-muted-foreground">Enter profile data and click analyze to get results.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detect;
