import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createProject, getMyProjects, getProjectById, addMember } from '../controllers/project.controller.js';

const router = Router();

router.use(authRequired);
router.post('/', createProject);
router.get('/', getMyProjects);
router.get('/:id', getProjectById);
router.post('/:id/members', addMember);

export default router;

