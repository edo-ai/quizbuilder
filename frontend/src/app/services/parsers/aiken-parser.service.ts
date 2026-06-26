import {Injectable} from '@angular/core';
import {Question, Quiz, Answer} from '../../models/Quiz';


@Injectable({
  providedIn: 'root'
})
export class AikenParserService {

  constructor() {
  }

  parseAiken(aikenString: string): Quiz | null {
    try {
      const lines = aikenString.split("\n").map(line => line.trim()).filter(line => line !== "");
      const quiz: Quiz = {
        groups:[],
        id: 1,
        name: "",
        category: {
          id: 1,
          name: "",
        },
        questions: []
      };
      let currentQuestion: Question | null = null;
      let answersCurrentQuestion: [string, string][] = [];

      for (const line of lines) {
        // Nom du quiz
        if (/^NAME[.)]/.test(line)) {
          quiz.name = line.split(/NAME[.)]/)[1].trim();
        }
        // Category du quiz
        else if (/^CATEGORY[.)]/.test(line)) {
          quiz.category.name = line.split(/CATEGORY[.)]/)[1].trim();
        }
        // Un des choix de réponse
        else if (/^[A-Z]\.|^[A-Z]\)/.test(line)) {
          const [, letter, text] = line.match(/^([A-Z])\.\s*(.*)$/) || line.match(/^([A-Z])\)\s*(.*)$/) || [];
          answersCurrentQuestion.push([letter.trim(), text.trim()]);
          if (currentQuestion) {
            currentQuestion.answers.push({
              id: currentQuestion.answers.length + 1,
              name: text,
              is_correct: false
            });
          }
        }
        // Les réponses correctes
        else if (line.startsWith("ANSWERS:")) {
          const answers = line.split("ANSWERS:")[1].split(",").map((line) => line.trim());
          if (currentQuestion) {
            // Marquer les réponses correctes en comparant avec `answers`
            answersCurrentQuestion.forEach(([key, text]) => {
              if (answers.includes(key)) {
                const matchingResponse = currentQuestion!.answers.find(reponse => reponse.name === text);
                if (matchingResponse) {
                  matchingResponse.is_correct = true;
                }
              }
            });
          }
        }
        // Nouvelle question
        else {
          // Si la question est déjà remplie, c'est que l'on a finit la question precedente
          if (currentQuestion) {
            quiz.questions.push(currentQuestion);
            answersCurrentQuestion = []
          }
          currentQuestion = {
            id: quiz.questions.length + 1,
            regen: false,
            name: line,
            answers: []
          };
        }
      }
      if (currentQuestion) {
        quiz.questions.push(currentQuestion);
      }
      return quiz
    } catch (error) {
      console.error('Erreur lors du parsing JSON:', error);
      return null;
    }
  }
}
