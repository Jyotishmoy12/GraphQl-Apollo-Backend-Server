import { MongoDBConnection } from "./config/dbConfig";
import { ApolloServerInstance } from "./config/apolloServerConfig";

async function startServer() {
  try {
    const dbConnection = MongoDBConnection.getInstance();
    await dbConnection.connect();
    const apolloServer = ApolloServerInstance.getInstance();
    await apolloServer.start();
  } catch (error) {
    console.error("Error starting server", error);
  }
}

startServer();
