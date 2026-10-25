import { Request, Response } from 'express';
import { mockDefaultItinerary } from '../data/itineraries.data';
import { Itinerary } from '../types';

let savedItineraries: Itinerary[] = [mockDefaultItinerary];

export const getItinerary = (req: Request, res: Response) => {
  const { id } = req.params;
  const itinerary = savedItineraries.find((i) => i.id === id) || savedItineraries[0];

  return res.json({
    success: true,
    itinerary,
  });
};

export const saveItinerary = (req: Request, res: Response) => {
  const itineraryData: Itinerary = req.body;
  if (!itineraryData || !itineraryData.id) {
    return res.status(400).json({ success: false, message: 'Valid itinerary data required' });
  }

  const existingIdx = savedItineraries.findIndex((i) => i.id === itineraryData.id);
  if (existingIdx >= 0) {
    savedItineraries[existingIdx] = itineraryData;
  } else {
    savedItineraries.push(itineraryData);
  }

  return res.json({
    success: true,
    message: 'Itinerary saved to My Journeys',
    itinerary: itineraryData,
  });
};

export const replaceStop = (req: Request, res: Response) => {
  const { itineraryId, stopId } = req.params;
  const { newStop } = req.body;

  const itinerary = savedItineraries.find((i) => i.id === itineraryId) || savedItineraries[0];
  const stopIndex = itinerary.stops.findIndex((s) => s.id === stopId);

  if (stopIndex >= 0 && newStop) {
    itinerary.stops[stopIndex] = {
      ...itinerary.stops[stopIndex],
      ...newStop,
    };
  }

  return res.json({
    success: true,
    message: 'Stop successfully updated',
    itinerary,
  });
};
