import {Routes} from '@angular/router';
import {MainComponent} from './components/main/main.component';
import {QuizzComponent} from './components/espace-prof/quiz/quizz.component';
import {NewQuizComponent} from './components/espace-prof/quiz/new-quiz/new-quiz.component';
import {PageNotFoundComponent} from './components/page-not-found/page-not-found.component';
import {GroupsComponent} from './components/espace-prof/group/groups.component';
import {QuizComponent} from './components/quiz-table/quiz/quiz.component';
import {MyInfoComponent} from './components/my-info/my-info.component';
import {UpdateQuizComponent} from './components/espace-prof/quiz/update-quiz/update-quiz.component';

export const routes: Routes = [
  {
    path: '',
    component: MainComponent,
    data: { label: 'Accueil' }
  }
  , {
    path: 'login',
    component: MainComponent,
    data: { label: 'Login' }
  },
  {
    path: 'quizz',
    data: { label: 'Quizz' },
    children: [
      {
        path: '',
        component: QuizzComponent,
      },
      {
        path: 'new',
        component: NewQuizComponent,
        data: { label: 'Nouveau' }
      },
      {
        path: 'update/:id',
        component: UpdateQuizComponent,
        data: { label: 'Modification' }
      },
    ],
  },
  {
    path: 'groups',
    component: GroupsComponent,
    data: { label: 'Groupes' }
  },
  {
    path: 'info',
    component: MyInfoComponent,
    data: { label: 'Mes informations personnelles' }
  },
  {
    path: 'quiz/:id',
    component: QuizComponent,
    data: { label: 'Quiz' }
  },
  {path: '**', component: PageNotFoundComponent},

];
