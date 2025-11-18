import mongoose from "mongoose";
import ServerConfig from "./serverConfig";

export class MongoDBConnection {
  private static instance: MongoDBConnection | null = null;
  private isConnected = false;
  private constructor() {}

  public static getInstance(): MongoDBConnection {
    if (!MongoDBConnection.instance) {
      MongoDBConnection.instance = new MongoDBConnection();
    }
    return MongoDBConnection.instance;
  }
  public async connect(): Promise<void> {
    if (this.isConnected) {
      console.log("Database is already connected");
      return;
    }
    try {
      const dbUrl = ServerConfig.DB_URL;
      await mongoose.connect(dbUrl);
      this.isConnected = true;
      console.log("Connected to mongoDB");
    } catch (error) {
      console.error("Error connecting to mongoDB", error);
    }
  }
}
