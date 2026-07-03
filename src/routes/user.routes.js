import express from 'express';

import authMiddleware from '../middlewares/auth.middleware.js';
import roleMiddleware from '../middlewares/role.middleware.js';

import {
  profile,
  admin
} from '../controllers/user.controller.js';

const router = express.Router();

router.get('/profile',
  authMiddleware,
  profile
);

router.get('/admin',
  authMiddleware,
  roleMiddleware('admin'),
  admin
);

export default router;