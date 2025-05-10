import { MongoClient } from "mongodb";
import { User } from "@/types/user";
import { compareSync } from 'bcryptjs';

const client = new MongoClient(process.env.MONGODB_URI ?? "");

async function getDb() {
  // For MongoDB v4+, use client.isConnected() or just connect (it will no-op if already connected)
  if (!client?.db) {
    await client.connect();
  }
  return client.db("auth");
}

export const getUserFromDb = async (email: string, password: string): Promise<User | null> => {
  try {
    const database = await getDb();
    const users = database.collection("users");
    // Find user by email only
    const user = await users.findOne({ email });
    if (!user) return null;
    // Compare password using bcryptjs
    if (!compareSync(password, user.password)) return null;
    return {
      id: user._id.toString(),
      email: user.email,
      password: user.password, // include password for auth
      name: user.name ?? null,
      image: user.image ?? null,
      role: user.role ?? null,
      expires: "", // Add expires as empty string to match User interface
    };
  } catch (error) {
    console.error("Error getting user from DB:", error);
    throw new Error("Error getting user from DB");
  }
};

export const createUserInDb = async (user: {
  email: string;
  password: string;
  name?: string;
  image?: string;
  role?: string;
}): Promise<User> => {
  try {
    const database = await getDb();
    const users = database.collection("users");
    // Check if user already exists
    const existingUser = await users.findOne({ email: user.email });
    if (existingUser) {
      throw new Error("User already exists");
    }
    // Create new user
    const result = await users.insertOne(user);
    return {
      id: result.insertedId.toString(),
      email: user.email,
      password: user.password,
      name: user.name ?? null,
      image: user.image ?? null,
      role: user.role ?? null,
      expires: "", // Add expires as empty string to match User interface
    };
  } catch (error) {
    console.error("Error creating user in DB:", error);
    throw error;
  }
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  try {
    const database = await getDb();
    const users = database.collection("users");
    const user = await users.findOne({ email });
    if (!user) return null;
    return {
      id: user._id.toString(),
      email: user.email,
      password: user.password, // include password for possible comparison
      name: user.name ?? null,
      image: user.image ?? null,
      role: user.role ?? null,
      expires: "", // Add expires as empty string to match User interface
    };
  } catch (error) {
    console.error("Error getting user by email:", error);
    throw error;
  }
};
