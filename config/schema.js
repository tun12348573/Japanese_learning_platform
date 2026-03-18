import { desc } from "drizzle-orm";
import { boolean, integer, json, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  subscriptionId: varchar(),
  planId: varchar("planId").references(() => PlansTable.planId).default("free"),
});

export const CoursesTable = pgTable("courses", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  cid: varchar().notNull().unique(),
  name: varchar(),
  description: varchar(),
  noOfChapters: integer().notNull(),
  includeVideo: boolean().default(false),
  level:varchar().notNull(),
  category:varchar(),
  courseJson:json(),
  bannerImageUrl: varchar().default(""),
  courseContent:json().default({}),
  userEmail:varchar("userEmail").references(()=>usersTable.email).notNull()
});

export const enrollCourseTable=pgTable("enrollCourse",{
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  cid:varchar("cid").references(()=>CoursesTable.cid),
  userEmail:varchar("userEmail").references(()=>usersTable.email).notNull(),
  completedChapters:json()
});

export const PlansTable = pgTable("plans", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  planId: varchar().notNull().unique(),
  name: varchar().notNull(),
  price: integer().notNull().default(0), 
  description: varchar(),
  features: json(),
  isActive: boolean().default(true),
});