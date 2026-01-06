export const BUSINESS_QUESTIONS = [

/* =========================
   TRAFFIC INSIGHTS
========================= */

{
  label: "Why is my traffic low right now?",
  type: "LOW_TRAFFIC",
  focus: `
Analyze why current traffic is lower than expected.
Consider time of day, recent patterns, and demand drops.
`
},
{
  label: "Why is my traffic high right now?",
  type: "HIGH_TRAFFIC",
  focus: `
Explain reasons for unusually high traffic right now.
Identify contributing factors and timing.
`
},
{
  label: "Compare today to last week.",
  type: "COMPARE_WEEK",
  focus: `
Compare today’s traffic with the same day last week.
Highlight increases, decreases, and possible reasons.
`
},
{
  label: "What caused the change in traffic today?",
  type: "TRAFFIC_CHANGE_CAUSE",
  focus: `
Identify what caused traffic changes today.
Look for spikes, dips, or behavioral shifts.
`
},
{
  label: "When are my peak hours?",
  type: "PEAK_HOURS",
  focus: `
Identify peak hours based on traffic data.
Clearly list the busiest times.
`
},
{
  label: "What is the best window to attract customers today?",
  type: "BEST_WINDOW",
  focus: `
Determine the best time window today to attract customers.
Base this on traffic momentum and gaps.
`
},

/* =========================
   CUSTOMER BEHAVIOR
========================= */

{
  label: "What are customers looking for right now?",
  type: "CUSTOMER_INTENT",
  focus: `
Infer what customers are most interested in right now.
Use timing and traffic behavior patterns.
`
},
{
  label: "Why are customers not choosing my venue?",
  type: "CUSTOMER_AVOIDANCE",
  focus: `
Analyze possible reasons customers may be skipping this venue.
Consider competition, timing, and positioning.
`
},
{
  label: "What’s trending with customers today?",
  type: "CUSTOMER_TRENDS",
  focus: `
Identify current customer trends for today.
Highlight behavior shifts or preferences.
`
},
{
  label: "What is my audience demographic trend?",
  type: "DEMOGRAPHIC_TREND",
  focus: `
Analyze changes or patterns in audience demographics.
Focus on engagement timing and behavior.
`
},

/* =========================
   STREAM & VENUE OPTIMIZATION
========================= */

{
  label: "How does my stream look?",
  type: "STREAM_HEALTH",
  focus: `
Evaluate the overall performance of the stream.
Identify visibility or engagement issues.
`
},
{
  label: "Is my camera angle affecting engagement?",
  type: "CAMERA_ANGLE",
  focus: `
Assess whether camera angle could be impacting engagement.
Suggest improvements if needed.
`
},
{
  label: "Is my stream quality hurting performance?",
  type: "STREAM_QUALITY",
  focus: `
Determine if stream quality issues are affecting performance.
Look for signs of drop-off or low engagement.
`
},
{
  label: "What can I highlight right now?",
  type: "HIGHLIGHT_NOW",
  focus: `
Suggest what should be highlighted right now to attract viewers.
Base this on current traffic behavior.
`
},

/* =========================
   MARKETING
========================= */

{
  label: "What should I promote today?",
  type: "PROMOTION",
  focus: `
Recommend what to promote today based on traffic patterns.
Focus on immediate impact.
`
},
{
  label: "What caption should I use?",
  type: "CAPTION",
  focus: `
Suggest a strong caption that fits today’s audience and timing.
`
},
{
  label: "What event will boost my traffic this week?",
  type: "EVENT_IDEA",
  focus: `
Suggest an event that could boost traffic this week.
Base it on trends and timing.
`
},
{
  label: "How do I improve my visibility ranking?",
  type: "VISIBILITY_RANKING",
  focus: `
Analyze how to improve venue visibility ranking.
Provide actionable optimization tips.
`
},
{
  label: "What can I do to increase foot traffic?",
  type: "FOOT_TRAFFIC",
  focus: `
Recommend actions to increase foot traffic.
Focus on timing, promotions, and positioning.
`
},

/* =========================
   OPERATIONS
========================= */

{
  label: "Do I need more staff right now?",
  type: "STAFF_NOW",
  focus: `
Determine whether additional staff is needed right now.
Use current and upcoming traffic.
`
},
{
  label: "When do I need most staffing?",
  type: "STAFF_PEAK",
  focus: `
Identify when staffing demand is highest.
Suggest optimal staffing windows.
`
},
{
  label: "How can I improve operations today?",
  type: "OPS_IMPROVEMENT",
  focus: `
Suggest operational improvements for today.
Focus on efficiency and readiness.
`
},
{
  label: "Are there issues on my stream?",
  type: "STREAM_ISSUES",
  focus: `
Identify any potential stream issues impacting performance.
`
},
{
  label: "What upcoming problems should I prepare for?",
  type: "UPCOMING_RISKS",
  focus: `
Predict potential operational problems coming soon.
Suggest how to prepare.
`
},

/* =========================
   FORECASTING
========================= */

{
  label: "What should I expect next week?",
  type: "NEXT_WEEK",
  focus: `
Provide expectations for next week’s performance.
Highlight trends and risks.
`
},
{
  label: "How will weather impact me?",
  type: "WEATHER_IMPACT",
  focus: `
Analyze how weather may affect traffic and behavior.
`
},
{
  label: "Am I trending up or down?",
  type: "TREND_DIRECTION",
  focus: `
Determine whether performance is trending up or down.
Support with reasoning.
`
},
{
  label: "What is my 30-day outlook?",
  type: "OUTLOOK_30",
  focus: `
Provide a 30-day outlook for performance and growth.
`
},

/* =========================
   COMPETITIVE INTELLIGENCE
========================= */

{
  label: "Compare me to similar venues.",
  type: "COMPETITOR_COMPARE",
  focus: `
Compare this venue to similar competitors.
Highlight strengths and gaps.
`
},
{
  label: "What gives competitors an advantage?",
  type: "COMPETITOR_ADVANTAGE",
  focus: `
Identify advantages competitors may have.
Suggest how to counter them.
`
},

/* =========================
   COACHING
========================= */

{
  label: "What improvements should I focus on?",
  type: "FOCUS_IMPROVEMENTS",
  focus: `
Recommend key improvements to focus on right now.
`
},
{
  label: "What is the biggest opportunity today?",
  type: "OPPORTUNITY",
  focus: `
Identify the biggest opportunity today.
Focus on quick wins.
`
},
{
  label: "What is the biggest risk today?",
  type: "RISK_TODAY",
  focus: `
Identify the biggest risk today.
Explain why it matters.
`
},
{
  label: "What are my strengths this week?",
  type: "STRENGTHS_WEEK",
  focus: `
Highlight this week’s strongest areas.
`
},
{
  label: "What are my weaknesses this week?",
  type: "WEAKNESSES_WEEK",
  focus: `
Identify weaknesses this week and why they matter.
`
},

/* =========================
   RETENTION
========================= */

{
  label: "How many returning customers viewed my stream?",
  type: "RETURNING_VIEWERS",
  focus: `
Analyze returning customer engagement.
Focus on loyalty signals.
`
},
{
  label: "Why are customers leaving early?",
  type: "EARLY_EXIT",
  focus: `
Analyze why customers may be leaving early.
Suggest retention fixes.
`
},
{
  label: "How can I boost returning visibility?",
  type: "RETURN_VISIBILITY",
  focus: `
Suggest ways to increase returning customer visibility.
`
},

/* =========================
   PROFILE IMPROVEMENT
========================= */

{
  label: "How can I improve my business profile?",
  type: "PROFILE_IMPROVE",
  focus: `
Suggest improvements to the business profile.
Focus on visibility and appeal.
`
},
{
  label: "Are my tags helping or hurting me?",
  type: "TAG_EFFECTIVENESS",
  focus: `
Analyze whether current tags help or hurt discoverability.
Suggest optimizations.
`
}

];
