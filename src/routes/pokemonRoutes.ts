import express from 'express';
import { getPokemon, getPokemonByType, getPokemonWithForm } from '../controllers/pokemonController';

const router = express.Router();

router.get('/:id', getPokemon);
router.get('/type/:type', getPokemonByType);
router.post('/form/:baseId', getPokemonWithForm);

export default router;
