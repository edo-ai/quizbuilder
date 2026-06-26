import {Injectable} from '@angular/core';
import {Answer, Question, Quiz} from '../../models/Quiz';
import {Category} from '../../models/Category';

@Injectable({
  providedIn: 'root'
})
export class JsonParserService {

  constructor() {
  }

  parseJson(jsonString: string): Quiz | null {
    try {
      let quiz = JSON.parse(jsonString);
      const quizName = quiz.nom
      const categorieName = quiz.categorie
      let questions: Question[] = []

      for (let index_question in quiz.questions) {
        let choix = quiz.questions[index_question].choices;
        let choix_correct = quiz.questions[index_question].answers;

        const answers: Answer[] = Object.entries(choix).map(([key, value], index) => ({
          id: index + 1,
          name: value as string,
          is_correct: choix_correct.includes(key)
        }));

        const question: Question = {
          id: Number(index_question),
          regen: false,
          name: quiz.questions[index_question].question as string,
          answers: answers,
        }
        questions.push(question)
      }
      const categorie: Category = {
        id: 0,
        name: categorieName,
      }

      const quizObject: Quiz = {
        groups:[],
        id: 0,
        name: quizName,
        category: categorie,
        questions: questions
      }
      return quizObject;
    } catch (error) {
      console.error('Erreur lors du parsing JSON:', error);
      return null;
    }
  }
}
