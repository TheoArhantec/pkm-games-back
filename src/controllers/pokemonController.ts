import { Request, Response } from 'express';
import { pokemonService } from '../services/pokemonService';

export const getPokemon = async (req: Request, reqRes: Response) => {
  try {
    const { id } = req.params;
    const pokemon = await pokemonService.getPokemon(isNaN(Number(id)) ? id : Number(id));
    reqRes.json(pokemon);
  } catch (error) {
    console.error('Error fetching pokemon:', error);
    reqRes.status(500).json({ message: 'Error fetching pokemon' });
  }
};

export const getPokemonByType = async (req: Request, res: Response) => {
  try {
    const { type } = req.params;
    const ids = await pokemonService.getTypePokemonIds(type);
    res.json(ids);
  } catch (error) {
    console.error('Error fetching pokemon by type:', error);
    res.status(500).json({ message: 'Error fetching pokemon by type' });
  }
};

export const getPokemonWithForm = async (req: Request, res: Response) => {
  try {
    const { baseId } = req.params;
    const { useMega, useGigantamax, regionalForms } = req.body;

    const pokemon = await pokemonService.fetchPokemonWithForm(Number(baseId), {
      useMega,
      useGigantamax,
      regionalForms,
    });

    res.json(pokemon);
  } catch (error) {
    console.error('Error fetching pokemon with form:', error);
    res.status(500).json({ message: 'Error fetching pokemon with form' });
  }
};
