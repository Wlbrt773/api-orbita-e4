
//IMPORTA O METODO ROUTER DO EXPRESS
import { Router } from "express";

//IMPORTA O CONTROLLER e REPOSITORIOS DE ANIMAIS
import AnimalController from "../controllers/animalController.js";
import type{ IAnimalRepository } from "../repositories/IAnimalRepository.js";
import { MongoAnimalRepository } from "../repositories/MongoAnimalRepository.js";
import { PostgresAnimalRepository } from "../repositories/PostgresAnimalRepository.js";

//IMPORTA O MIDDLEWARE (VALIDAÇÃO DE DADOS)
import { validarDados } from "../middlewares/dataValidator.js";

//IMPORTA OS SCHEMAS DO ZOD (VALIDADOR)
import { criarAnimalValidator, atualizarAnimalValidator } from "../validators/petValidator.js";

//INICIALIZAR O GERENCIADOR DE ROTAS EXPRESS
const router = Router();

//INSERÇÃO DE DEPENDENCIA: INSTANCIA O REPOSITORIO R INJETA NO CONTROLLER
const animalRepository:IAnimalRepository =
    process.env.DB_TYPE === "postgres"
    ? new PostgresAnimalRepository()
    : new MongoAnimalRepository;

const animalController = new AnimalController(animalRepository);

//1 - ROTAS FIXAS E DE BUSCA
router.get("/animais", (req, res) => animalController.listar(req, res));
router.get("/animais/busca", (req, res) => animalController.buscarPorFiltro(req, res));

//2 - ROTAS DE BUSCA COM PARÂMETRO DINÂMICO
router.get("/animais/:id", (req, res) => animalController.buscarPorId(req, res));

//CRIAÇÃO DE ROTAS DA ENTIDADE ANIMAL
router.post("/animais", validarDados(criarAnimalValidator), animalController.cadastrar);
router.put("/animais/:id", validarDados(atualizarAnimalValidator), animalController.atualizar);
router.patch("/animais/:id", validarDados(atualizarAnimalValidator), animalController.atualizarParcial);
router.delete("/animais/:id", (req, res) => animalController.remover(req as any, res));

//EXPORTA AS ROTAS CONFIGURADAS PARA SEREM USADAS NO APP.TS

export default router;