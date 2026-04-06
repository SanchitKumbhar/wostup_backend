require("dotenv").config();

const app = require("./app");
const { connectToMongo } = require("./db/mongo");
const { ensureMongoSchema } = require("./db/schemaSetup");

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectToMongo();
    await ensureMongoSchema();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server", error);
    process.exit(1);
  }
}

void startServer();
