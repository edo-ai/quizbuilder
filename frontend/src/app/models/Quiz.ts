import {Group} from './Group';
import {Category} from './Category';

export interface Quiz {
  id: number;
  name: string;
  category: Category;
  questions: Question[],
  groups: Group[],
}

export interface Question {
  id: number | null;
  regen: boolean;
  name: string;
  answers: Answer[]
}

export interface Answer {
  id: number | null;
  name: string;
  is_correct: boolean;
}
