import { Component, OnInit } from '@angular/core';
import { NewTrainingComponent } from './new-training/new-training.component';
import { PastTrainingComponent } from './past-training/past-training.component';
import { CurrentTrainingComponent } from './current-training/current-training.component';
import { Observable } from 'rxjs';
import { SharedModule } from '../shared/shared.module';
import { Store } from '@ngrx/store';
import * as fromTraining from './training.reducer';

@Component({
  selector: 'app-training',
  standalone: true,
  imports: [NewTrainingComponent, PastTrainingComponent, CurrentTrainingComponent, SharedModule,],
  templateUrl: './training.component.html',
  styleUrl: './training.component.css'
})
export class TrainingComponent implements OnInit{
  onGoingTraining$: Observable<boolean> | undefined;

  constructor( private store: Store<fromTraining.State>) {}

  ngOnInit(): void {
    this.onGoingTraining$ = this.store.select(fromTraining.getIsTraining);
  }

}
