import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mainRouter from "./routes/index.js";

import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const swaggerOptions = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "MovieApp v2 API",
            version: "1.0.0",
            description: "A professional movie management API with Auth and CRUD",
        },
        servers: [{
            url: "http://localhost:5001/api",
        }],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                },
            },
        },
    },

    apis: ["./src/routes/**/*.ts", "./src/routes/*.ts"],
}

const swaggerDocs = swaggerJSDoc(swaggerOptions);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

app.use("/api", mainRouter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`🔗 API endpoint: http://localhost:${PORT}/api`);
});
