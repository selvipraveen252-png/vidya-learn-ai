import { useSyncExternalStore } from 'react';
import { quizStore } from '@/data/quizStore';

export function useQuizzes() {
  return useSyncExternalStore(quizStore.subscribe, quizStore.getQuizzes);
}

export function useQuizAttempts() {
  return useSyncExternalStore(quizStore.subscribe, quizStore.getAttempts);
}
