import { Injectable } from '@angular/core';
import { Exercise } from './exercise.model';
import { Observable, Subscription, take } from 'rxjs';
import {
  addDoc,
  collection,
  collectionData,
  Firestore,
  Timestamp,
} from '@angular/fire/firestore';
import { UIService } from '../shared/ui.service';
import { Store } from '@ngrx/store';
import * as fromTraining from './training.reducer';
import * as UI from '../shared/ui.actions';
import * as Training from './training.actions';

@Injectable({ providedIn: 'root' })
export class TrainingService {
  // exerciseChanged = new Subject<Exercise | null>();
  // exercisesChanged = new Subject<Exercise[] | null>();
  // finishedExercisesChanged = new Subject<Exercise[]>();
  // private availableExercises: Exercise[] = [];
  // private runningExercise: Exercise | null = null;
  exercises$!: Observable<Exercise[]>;
  private fbSubs: Subscription[] = [];

  constructor(private db: Firestore, private uiService: UIService, private store: Store<fromTraining.State>) {}

  startExercise(selectedId: string) {
    // this.runningExercise =
    //   this.availableExercises.find((ex) => ex.id === selectedId) ?? null;
    // if (this.runningExercise) {
    //   this.exerciseChanged.next({ ...this.runningExercise });
    // } else {
    //   console.error('Selected exercise not found');
    // }
    this.store.dispatch(new Training.StartTraining(selectedId));
  }

  completeExercise() {
    this.store.select(fromTraining.getActiveTraining).pipe(take(1)).subscribe(ex => {
      if (ex) {
        this.addDataToDatabase({
          ...ex,
          date: new Date(),
          state: 'completed',
        });
        // this.runningExercise = null;
        // this.exerciseChanged.next(null);
        this.store.dispatch(new Training.StopTraining());
      } else {
        console.error('No running exercise to complete');
      }
    })

  }

  cancelExercise(progress: number) {
    this.store.select(fromTraining.getActiveTraining).pipe(take(1)).subscribe(ex => {
      if (ex) {
        this.addDataToDatabase({
          ...ex,
          duration: ex.duration * (progress / 100),
          calories: ex.calories * (progress / 100),
          date: new Date(),
          state: 'cancelled',
        });
        // this.runningExercise = null;
        // this.exerciseChanged.next(null);
        this.store.dispatch(new Training.StopTraining());
      } else {
        console.error('No running exercise to complete');
      }
    })

  }

  fetchAvailableExercises() {
    // this.uiService.loadingStateChanged.next(true);
    this.store.dispatch(new UI.StartLoading());
    const exercisesCollection = collection(this.db, 'availableExercises');
    this.exercises$ = collectionData(exercisesCollection, {
      idField: 'id',
    }) as Observable<Exercise[]>;

    this.fbSubs.push(
      this.exercises$.subscribe(
        (exercises: Exercise[]) => {
          // this.uiService.loadingStateChanged.next(false);
          this.store.dispatch(new UI.StopLoading());
          // this.availableExercises = exercises;
          // this.exercisesChanged.next([...this.availableExercises]);
          this.store.dispatch(new Training.SetAvailableTrainings(exercises));
        },
        (error) => {
          // this.uiService.loadingStateChanged.next(false);
          this.store.dispatch(new UI.StopLoading());
          this.uiService.showSnackbar(
            'Fetching exercises failed, please try again later.',
            'OK',
            5000
          );
          // this.exercisesChanged.next(null);
        }
      )
    );
  }

  fetchCompletedOrCancelledExercises() {
    const exercisesCollection = collection(this.db, 'finishedExercises');
    this.exercises$ = collectionData(exercisesCollection, {
      idField: 'id',
    }) as Observable<Exercise[]>;

    this.fbSubs.push(
      this.exercises$.subscribe((exercises: Exercise[]) => {
        exercises.forEach((exercise) => {
          if ((exercise as any).date instanceof Timestamp) {
            (exercise as any).date = (exercise as any).date.toDate();
          }
        });
        // this.finishedExercisesChanged.next(exercises);
        this.store.dispatch(new Training.SetFinishedTraining(exercises));
      })
    );
  }

  cancelSubscriptions() {
    this.fbSubs.forEach((sub) => sub.unsubscribe());
  }

  private addDataToDatabase(exercise: Exercise) {
    const exercisesCollection = collection(this.db, 'finishedExercises');
    return addDoc(exercisesCollection, exercise);
  }
}
