import { Router } from 'express';
import { getHiragana, getKatakana, getRandomCharacter } from '../controllers/kanaController';

const router = Router();

router.get('/hiragana', getHiragana);
router.get('/katakana', getKatakana);
router.get('/:type/random', getRandomCharacter);

export default router;
