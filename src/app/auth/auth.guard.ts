import { inject } from "@angular/core";
import { CanMatchFn } from "@angular/router";
import { Store } from "@ngrx/store";
import  * as fromRoot  from "../app.reducer";

export const authGuard: CanMatchFn = (route, state) => {
  const store = inject(Store<fromRoot.State>);

  return store.select(fromRoot.getIsAuth);
};
