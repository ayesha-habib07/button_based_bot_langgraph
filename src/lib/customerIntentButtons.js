export const CUSTOMER_INTENTS = [
  // MOODSEARCH
  {
    label: "Relax / Unwind",
    type: "MOOD_RELAX",
    category: "MOOD",
    tags: ["relax", "calm", "chill", "spa", "cafe", "lounge"],
  },
  {
    label: "Energize / Active",
    type: "MOOD_ACTIVE",
    category: "MOOD",
    tags: ["gym", "fitness", "active", "sports"],
  },
  {
    label: "Social / Meet People",
    type: "MOOD_SOCIAL",
    category: "MOOD",
    tags: ["social", "hangout", "events", "group"],
  },
  {
    label: "Productive / Focus",
    type: "MOOD_FOCUS",
    category: "MOOD",
    tags: ["work", "quiet", "study", "wifi"],
  },
  {
    label: "Explore / Discover",
    type: "MOOD_EXPLORE",
    category: "MOOD",
    tags: ["new", "trending", "popular"],
  },

  // ACTIONSEARCH
  {
    label: "I’m hungry — show me food options",
    type: "ACTION_FOOD",
    category: "ACTION",
    tags: ["food", "restaurant", "cafe"],
  },
  {
    label: "I want a drink",
    type: "ACTION_DRINK",
    category: "ACTION",
    tags: ["bar", "lounge", "juice", "coffee"],
  },
  {
    label: "I want to work out",
    type: "ACTION_FITNESS",
    category: "ACTION",
    tags: ["gym", "fitness"],
  },
  {
    label: "I want to relax",
    type: "ACTION_RELAX",
    category: "ACTION",
    tags: ["spa", "relax", "chill"],
  },
  {
    label: "I want something social",
    type: "ACTION_SOCIAL",
    category: "ACTION",
    tags: ["events", "social", "music"],
  },
];
