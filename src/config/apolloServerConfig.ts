import { ApolloServer } from "apollo-server";
import typeDefs from "../typedefs";
import resolvers from "../resolvers";

export class ApolloServerInstance {
  private static instance: ApolloServerInstance | null = null;
  private server: ApolloServer;
  private isStarted = false;

  private constructor() {
    this.server = new ApolloServer({
      typeDefs: typeDefs,
      resolvers: resolvers,
    });
  }
  public static getInstance(): ApolloServerInstance {
    if (!ApolloServerInstance.instance) {
      ApolloServerInstance.instance = new ApolloServerInstance();
    }
    return ApolloServerInstance.instance;
  }
  public async start(): Promise<void> {
    if (this.isStarted) {
      console.log("Apollo server is already started");
      return;
    }
    try {
      const { url } = await this.server.listen();
      this.isStarted = true;
      console.log(`GraphQl server is ready at ${url}`);
    } catch (error) {
      console.error("Error starting Apollo server", error);
      throw error;
    }
  }
  public getServer(): ApolloServer {
    return this.server;
  }
}
