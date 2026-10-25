import { Request, Response } from 'express';
import { mockPlaces } from '../data/places.data';

export const getPlaces = (req: Request, res: Response) => {
  const { category, search } = req.query;
  let results = [...mockPlaces];

  if (category && typeof category === 'string' && category !== 'all') {
    results = results.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search && typeof search === 'string') {
    const q = search.toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  return res.json({
    success: true,
    total: results.length,
    places: results,
  });
};

export const getPlaceById = (req: Request, res: Response) => {
  const { id } = req.params;
  const place = mockPlaces.find((p) => p.id === id);

  if (!place) {
    return res.status(404).json({ success: false, message: 'Place not found' });
  }

  return res.json({
    success: true,
    place,
  });
};
