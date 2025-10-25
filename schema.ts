import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  contacts: defineTable({
    name: v.string(),
    email: v.string(),
    message: v.string(),
    timestamp: v.number(),
  }),
  projects: defineTable({
    title: v.string(),
    description: v.string(),
    techStack: v.array(v.string()),
    githubUrl: v.optional(v.string()),
    demoUrl: v.optional(v.string()),
    imageUrl: v.optional(v.string()),
    featured: v.boolean(),
  }),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
