import { Account, Client } from "react-native-appwrite";

const client = new Client();
const config = process.env

client
  .setEndpoint(config.EXPO_PUBLIC_APPRITE_ENDPOINT!)
  .setProject(config.EXPO_PUBLIC_APPRITE_PROJECT_ID!)
  .setPlatform(config.EXPO_PUBLIC_APPRITE_PLATFORM!);

  const account = new Account(client)
