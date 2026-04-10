export interface ProfileInput {
  username: string;
  followers: number;
  following: number;
  posts: number;
  accountAgeDays: number;
  hasProfilePic: boolean;
  hasBio: boolean;
  isVerified: boolean;
  engagementRate: number; // 0-100
}

export interface DetectionResult {
  isFake: boolean;
  confidence: number;
  riskScore: number;
  features: {
    name: string;
    value: number;
    maxValue: number;
    risk: "low" | "medium" | "high";
  }[];
  summary: string;
}

export function analyzeProfile(input: ProfileInput): DetectionResult {
  let riskScore = 0;
  const features = [];

  // Follower/following ratio
  const ratio = input.following > 0 ? input.followers / input.following : 0;
  const ratioRisk = ratio < 0.1 ? 10 : ratio < 0.5 ? 6 : ratio > 50 ? 4 : 1;
  riskScore += ratioRisk;
  features.push({
    name: "Follower/Following Ratio",
    value: Math.round(ratioRisk),
    maxValue: 10,
    risk: ratioRisk > 7 ? "high" as const : ratioRisk > 4 ? "medium" as const : "low" as const,
  });

  // Account age
  const ageRisk = input.accountAgeDays < 30 ? 10 : input.accountAgeDays < 90 ? 7 : input.accountAgeDays < 365 ? 3 : 1;
  riskScore += ageRisk;
  features.push({
    name: "Account Age",
    value: ageRisk,
    maxValue: 10,
    risk: ageRisk > 7 ? "high" as const : ageRisk > 4 ? "medium" as const : "low" as const,
  });

  // Posts frequency
  const postsPerDay = input.accountAgeDays > 0 ? input.posts / input.accountAgeDays : 0;
  const postRisk = postsPerDay > 20 ? 9 : postsPerDay < 0.01 ? 8 : postsPerDay < 0.1 ? 5 : 1;
  riskScore += postRisk;
  features.push({
    name: "Posting Frequency",
    value: postRisk,
    maxValue: 10,
    risk: postRisk > 7 ? "high" as const : postRisk > 4 ? "medium" as const : "low" as const,
  });

  // Profile completeness
  const completeRisk = (!input.hasProfilePic ? 4 : 0) + (!input.hasBio ? 3 : 0);
  riskScore += completeRisk;
  features.push({
    name: "Profile Completeness",
    value: completeRisk,
    maxValue: 7,
    risk: completeRisk > 5 ? "high" as const : completeRisk > 2 ? "medium" as const : "low" as const,
  });

  // Engagement
  const engRisk = input.engagementRate < 1 ? 8 : input.engagementRate < 3 ? 4 : 1;
  riskScore += engRisk;
  features.push({
    name: "Engagement Rate",
    value: engRisk,
    maxValue: 10,
    risk: engRisk > 6 ? "high" as const : engRisk > 3 ? "medium" as const : "low" as const,
  });

  // Verified bonus
  if (input.isVerified) riskScore = Math.max(0, riskScore - 15);

  const maxRisk = 47;
  const normalizedRisk = Math.min(100, Math.round((riskScore / maxRisk) * 100));
  const isFake = normalizedRisk > 50;
  const confidence = isFake ? Math.min(98, normalizedRisk + 5) : Math.min(98, 100 - normalizedRisk + 5);

  const summary = isFake
    ? `This profile exhibits ${normalizedRisk > 75 ? "strong" : "moderate"} indicators of being fake. Key red flags include ${features.filter(f => f.risk === "high").map(f => f.name.toLowerCase()).join(", ") || "multiple suspicious patterns"}.`
    : `This profile appears genuine with a ${confidence}% confidence score. The account shows healthy activity patterns.`;

  return { isFake, confidence, riskScore: normalizedRisk, features, summary };
}
