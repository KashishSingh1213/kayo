import { Router } from 'express';
import { getDocuments, uploadDocument, deleteDocument } from '../controllers/documentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);
router.get('/', getDocuments);
router.post('/', uploadDocument);
router.delete('/:id', deleteDocument);

export default router;
