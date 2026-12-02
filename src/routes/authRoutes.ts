import {router} from 'express';
import { PostgresUserRepository } from '../repositories/PostgresUserRepository.js';
import { AuthController } from '../controllers/authController.js';

const authRoutes = router();

const userRepository = new PostgresUserRepository();
const authController = new AuthController(userRepository);

authRoutes.post("/register", authController.register);

export default authRoutes;
