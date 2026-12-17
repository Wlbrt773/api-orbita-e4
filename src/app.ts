import express from "express";
import type { Request, Response } from "express";
import animalRoutes from "./routes/animalRoutes.js";
import swaggerUi from "swagger-ui-express";
import { swaggerDocument } from "./docs/swagger.js";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
import helmet from "helmet";
import { notFoundHandler, errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(helmet());

const allowedOrigins = process.env.CORS_ORIGIN
    ?process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim()): "*";

app.use(
    cors({
        origin: allowedOrigins,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);


//MIDDLEWARE
app.use(express.json());
app.set("json spaces", 2);

//ROTA DA DOCUMENTAÇÃO INTERATIVA (SWAGGER)
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

//ROTA BASE
app.get("/", (req: Request, res: Response) => {
    res.status(200).send(" API ORBITA - E4");
});

app.use(animalRoutes);
app.use(authRoutes);

//Inicia o servidor na porta 3000
app.listen(3000, () => {
    console.log("Servidor em execução na porta 3000");
});

app.use(notFoundHandler);
app.use(errorHandler);

export default app;