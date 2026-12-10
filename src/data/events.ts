import { EventRow } from '../../src/components/EventRow';
import { router } from 'expo-router';

function openEvent(id: number) {
  router.push(`/events/${id}`);
}

export type CampusEvent = {
  id: number;
  title: string;
  date: string;
  place: string;
  seats: number;
};