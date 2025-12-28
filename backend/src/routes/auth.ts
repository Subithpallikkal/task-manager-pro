
import { Router } from 'express';
import { register, login } from '../controllers/authController.js';
import { validate } from '../middleware/validator.js';
import { registerSchema, loginSchema } from '../utils/validationSchemas.js';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);

export default router;
