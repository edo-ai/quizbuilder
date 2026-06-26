import {Component, inject, Input, OnInit} from '@angular/core';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {Quiz} from '../../models/Quiz';
import {MatAnchor} from "@angular/material/button";
import {RouterLink} from "@angular/router";
import {MatIcon} from '@angular/material/icon';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatOption, MatSelect} from '@angular/material/select';
import {Category} from '../../models/Category';


@Component({
  selector: 'app-quiz-table',
  imports: [MatTableModule, MatLabel, RouterLink, MatIcon, MatFormField, MatSelect, MatOption],
  templateUrl: './quiz-table.component.html',
  standalone: true,
  styleUrl: './quiz-table.component.scss'
})
export class QuizTableComponent implements OnInit {
  @Input() set dataSource(data: Quiz[]) {
    this._dataSource = data;
    this.tableDataSource = new MatTableDataSource(data);
    this.updateCategories();
  }

  private _dataSource: Quiz[] = [];
  tableDataSource = new MatTableDataSource<Quiz>([]);
  categories: Category[] = [];
  displayedColumns: string[] = ['name', 'categorie', 'nb_questions', 'faire_quizz'];

  ngOnInit() {
    this.updateCategories();
  }

  updateCategories() {
    // Extraire les catégories uniques en se basant sur l'ID
    this.categories = Array.from(
      new Map(this._dataSource.map(quiz => [quiz.category.id, quiz.category])).values()
    );
  }

  filterByCategory(categoryId: number | 'all') {
    if (categoryId === 'all') {
      this.tableDataSource.data = this._dataSource;
    } else {
      this.tableDataSource.data = this._dataSource.filter(quiz => quiz.category.id === categoryId);
    }
  }
}
