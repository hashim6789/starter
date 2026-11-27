import { app } from "./settings/app.js";
import { connectDB, shutdown } from "./settings/db.js";
import { env } from "./settings/envConfigs.js";

const { PORT, DOMAIN } = env;


const server = app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running in http://${DOMAIN}:${PORT}`)
});

process.once("SIGINT", () => shutdown(server));
process.once("SIGTERM", () => shutdown(server));
