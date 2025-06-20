import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  integer,
  boolean,
  decimal,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Sessions table removed since we're using simple memory sessions

// Users table - supports all three roles
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull(),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role").notNull().default("user"), // "admin", "user", "influencer"
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Community groups created by influencers
export const communities = pgTable("communities", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name").notNull(),
  description: text("description"),
  imageUrl: varchar("image_url"),
  createdBy: varchar("created_by").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Community memberships
export const communityMembers = pgTable("community_members", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  communityId: integer("community_id").references(() => communities.id).notNull(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  referredBy: varchar("referred_by").references(() => users.id), // influencer who referred
  joinedAt: timestamp("joined_at").defaultNow(),
});

// User follows (customers following influencers)
export const follows = pgTable("follows", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  followerId: varchar("follower_id").references(() => users.id).notNull(),
  followingId: varchar("following_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Content shared by influencers
export const content = pgTable("content", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: varchar("title").notNull(),
  description: text("description"),
  type: varchar("type").notNull(), // "photo", "video", "audio"
  mediaUrl: varchar("media_url"),
  price: decimal("price", { precision: 10, scale: 2 }),
  communityId: integer("community_id").references(() => communities.id).notNull(),
  createdBy: varchar("created_by").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Order requests from influencers to users
export const orders = pgTable("orders", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  title: varchar("title").notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }),
  status: varchar("status").notNull().default("pending"), // "pending", "accepted", "rejected", "completed"
  requestedBy: varchar("requested_by").references(() => users.id).notNull(), // influencer
  requestedTo: varchar("requested_to").references(() => users.id).notNull(), // user
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Private messages between users
export const messages = pgTable("messages", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  content: text("content").notNull(),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  receiverId: varchar("receiver_id").references(() => users.id).notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Notifications
export const notifications = pgTable("notifications", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: varchar("user_id").references(() => users.id).notNull(),
  title: varchar("title").notNull(),
  message: text("message").notNull(),
  type: varchar("type").notNull(), // "referral", "join", "message", "order"
  isRead: boolean("is_read").default(false),
  relatedId: integer("related_id"), // ID of related entity (community, order, etc.)
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  createdCommunities: many(communities),
  memberships: many(communityMembers),
  following: many(follows, { relationName: "following" }),
  followers: many(follows, { relationName: "followers" }),
  createdContent: many(content),
  requestedOrders: many(orders, { relationName: "requestedOrders" }),
  receivedOrders: many(orders, { relationName: "receivedOrders" }),
  sentMessages: many(messages, { relationName: "sentMessages" }),
  receivedMessages: many(messages, { relationName: "receivedMessages" }),
  notifications: many(notifications),
}));

export const communitiesRelations = relations(communities, ({ one, many }) => ({
  creator: one(users, {
    fields: [communities.createdBy],
    references: [users.id],
  }),
  members: many(communityMembers),
  content: many(content),
}));

export const communityMembersRelations = relations(communityMembers, ({ one }) => ({
  community: one(communities, {
    fields: [communityMembers.communityId],
    references: [communities.id],
  }),
  user: one(users, {
    fields: [communityMembers.userId],
    references: [users.id],
  }),
  referrer: one(users, {
    fields: [communityMembers.referredBy],
    references: [users.id],
  }),
}));

export const followsRelations = relations(follows, ({ one }) => ({
  follower: one(users, {
    fields: [follows.followerId],
    references: [users.id],
    relationName: "following",
  }),
  following: one(users, {
    fields: [follows.followingId],
    references: [users.id],
    relationName: "followers",
  }),
}));

export const contentRelations = relations(content, ({ one }) => ({
  community: one(communities, {
    fields: [content.communityId],
    references: [communities.id],
  }),
  creator: one(users, {
    fields: [content.createdBy],
    references: [users.id],
  }),
}));

export const ordersRelations = relations(orders, ({ one }) => ({
  requester: one(users, {
    fields: [orders.requestedBy],
    references: [users.id],
    relationName: "requestedOrders",
  }),
  recipient: one(users, {
    fields: [orders.requestedTo],
    references: [users.id],
    relationName: "receivedOrders",
  }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, {
    fields: [messages.senderId],
    references: [users.id],
    relationName: "sentMessages",
  }),
  receiver: one(users, {
    fields: [messages.receiverId],
    references: [users.id],
    relationName: "receivedMessages",
  }),
}));

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(users, {
    fields: [notifications.userId],
    references: [users.id],
  }),
}));

// Types
export type User = typeof users.$inferSelect;
export type UpsertUser = typeof users.$inferInsert;

export type Community = typeof communities.$inferSelect;
export type CommunityMember = typeof communityMembers.$inferSelect;
export type Follow = typeof follows.$inferSelect;
export type Content = typeof content.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type Message = typeof messages.$inferSelect;
export type Notification = typeof notifications.$inferSelect;

// Insert schemas - simplified without omit
export const insertCommunitySchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  imageUrl: z.string().optional(),
  createdBy: z.string(),
});

export const insertCommunityMemberSchema = z.object({
  communityId: z.number(),
  userId: z.string(),
  referredBy: z.string().optional(),
});

export const insertFollowSchema = z.object({
  followerId: z.string(),
  followingId: z.string(),
});

export const insertContentSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  type: z.string(),
  mediaUrl: z.string().optional(),
  price: z.string().optional(),
  communityId: z.number(),
  createdBy: z.string(),
});

export const insertOrderSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  price: z.string().optional(),
  requestedBy: z.string(),
  requestedTo: z.string(),
});

export const insertMessageSchema = z.object({
  content: z.string(),
  senderId: z.string(),
  receiverId: z.string(),
});

export const insertNotificationSchema = z.object({
  userId: z.string(),
  title: z.string(),
  message: z.string(),
  type: z.string(),
  relatedId: z.number().optional(),
});

// Insert types
export type InsertCommunity = z.infer<typeof insertCommunitySchema>;
export type InsertCommunityMember = z.infer<typeof insertCommunityMemberSchema>;
export type InsertFollow = z.infer<typeof insertFollowSchema>;
export type InsertContent = z.infer<typeof insertContentSchema>;
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;