import {
  users,
  communities,
  communityMembers,
  posts,
  type User,
  type UpsertUser,
  type Community,
  type InsertCommunity,
  type Post,
  type InsertPost,
  type PostWithAuthor,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserProfile(id: string, data: Partial<User>): Promise<User | undefined>;
  
  getCommunities(): Promise<Community[]>;
  getCommunity(id: string): Promise<Community | undefined>;
  getUserCommunities(userId: string): Promise<Community[]>;
  createCommunity(data: InsertCommunity): Promise<Community>;
  
  isCommunityMember(communityId: string, userId: string): Promise<boolean>;
  joinCommunity(communityId: string, userId: string): Promise<void>;
  
  getCommunityPosts(communityId: string): Promise<PostWithAuthor[]>;
  createPost(data: InsertPost): Promise<Post>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserProfile(id: string, data: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getCommunities(): Promise<Community[]> {
    return await db.select().from(communities).orderBy(desc(communities.createdAt));
  }

  async getCommunity(id: string): Promise<Community | undefined> {
    const [community] = await db.select().from(communities).where(eq(communities.id, id));
    return community;
  }

  async getUserCommunities(userId: string): Promise<Community[]> {
    const memberships = await db
      .select({ communityId: communityMembers.communityId })
      .from(communityMembers)
      .where(eq(communityMembers.userId, userId));
    
    if (memberships.length === 0) return [];
    
    const communityIds = memberships.map(m => m.communityId);
    const result: Community[] = [];
    
    for (const cid of communityIds) {
      const [community] = await db.select().from(communities).where(eq(communities.id, cid));
      if (community) result.push(community);
    }
    
    return result;
  }

  async createCommunity(data: InsertCommunity): Promise<Community> {
    const [community] = await db.insert(communities).values(data).returning();
    
    await db.insert(communityMembers).values({
      communityId: community.id,
      userId: data.creatorId,
    });
    
    return community;
  }

  async isCommunityMember(communityId: string, userId: string): Promise<boolean> {
    const [membership] = await db
      .select()
      .from(communityMembers)
      .where(
        and(
          eq(communityMembers.communityId, communityId),
          eq(communityMembers.userId, userId)
        )
      );
    return !!membership;
  }

  async joinCommunity(communityId: string, userId: string): Promise<void> {
    const exists = await this.isCommunityMember(communityId, userId);
    if (exists) return;
    
    await db.insert(communityMembers).values({
      communityId,
      userId,
    });
    
    await db
      .update(communities)
      .set({ memberCount: (await this.getCommunity(communityId))!.memberCount! + 1 })
      .where(eq(communities.id, communityId));
  }

  async getCommunityPosts(communityId: string): Promise<PostWithAuthor[]> {
    const allPosts = await db
      .select()
      .from(posts)
      .where(eq(posts.communityId, communityId))
      .orderBy(desc(posts.createdAt));
    
    const result: PostWithAuthor[] = [];
    for (const post of allPosts) {
      const [author] = await db.select().from(users).where(eq(users.id, post.authorId));
      if (author) {
        result.push({ ...post, author });
      }
    }
    
    return result;
  }

  async createPost(data: InsertPost): Promise<Post> {
    const [post] = await db.insert(posts).values(data).returning();
    
    await db
      .update(communities)
      .set({ postCount: (await this.getCommunity(data.communityId))!.postCount! + 1 })
      .where(eq(communities.id, data.communityId));
    
    return post;
  }
}

export const storage = new DatabaseStorage();
