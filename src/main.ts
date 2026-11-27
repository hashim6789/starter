import { app } from "./settings/app.js";
import { env } from "./settings/envConfigs.js";

const { PORT, DOMAIN } = env;

app.listen(PORT, () =>
  console.log(`Server is running in http://${DOMAIN}:${PORT}`)
);
