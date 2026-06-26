import { Component } from '@angular/core';
import {QuizTableComponent} from "../quiz-table/quiz-table.component";
import {MatAnchor} from '@angular/material/button';
import {RouterLink} from '@angular/router';

@Component({
    selector: 'app-espace-prof',
    imports: [
        QuizTableComponent,
        MatAnchor,
        RouterLink
    ],
    templateUrl: './espace-prof.component.html',
    styleUrl: './espace-prof.component.scss'
})
export class EspaceProfComponent {

}
