import { SQLDatabase } from "encore.dev/storage/sqldb";

export default new SQLDatabase("health_chat", {
  migrations: "./migrations",
});
