import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { EditLock } from './service/edit-lock';
import { LoadingService } from './service/loading';
import { ErrorService } from './service/error';

@Component({
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
  imports: [
    RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule,
    MatIconModule, MatSidenavModule, MatListModule,
  ],
})
export class App {
  protected title = 'Car type';
  protected lock = inject(EditLock);
  protected loading = inject(LoadingService);
  protected errors = inject(ErrorService);
  private breakpoints = inject(BreakpointObserver);

  isHandset = toSignal(
    this.breakpoints.observe(Breakpoints.Handset).pipe(map((r) => r.matches)),
    { initialValue: false },
  );
}
 /* protected carList: Car []   = [
    {
      vin: '1234567890',
      name: 'Rav4',
      madeIn: 'Japan',
      carModel:'Toyota',
      colour: 'gray',
    },
    {
      vin: '1234567890',
      name: 'supra',
      madeIn: 'Japan',
      carModel:'Toyota',
      colour: 'blue',
    },
    {
      vin: '1234567890',
      name: 'Nissan GT R',
      madeIn: 'Japan',
      carModel:'Nissan',
      colour: 'white',
    },
    {
      vin: '1234567890',
      name: 'Raptor',
      madeIn: 'USA',
      carModel:'Ford',
      colour: 'black',
    },
    {
      vin: '1234567890',
      name: 'M5',
      madeIn: 'Germany',
      carModel:'bmw',
      colour: 'black',
    },
    {
      vin: '1234567890',
      name: 'Civic ',
      madeIn: 'Japan',
      carModel:'Honda',
      colour: 'Black',
    },
  ];
}*/
