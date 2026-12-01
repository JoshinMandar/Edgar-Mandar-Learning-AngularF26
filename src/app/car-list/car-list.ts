import { Component, computed, inject,signal} from '@angular/core';
import { Preferences, SortOrder } from '../service/preferences';
import {CarListItem, ContentEvent} from '../car-list-item/car-list-item';
import {carList} from '../service/car';
import {USER_TOKEN,} from '../app-token';
import { DecimalPipe } from '@angular/common';
import { Highligh } from '../directives/highligh';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    CarListItem,
    DecimalPipe,
    Highligh,
    MatPaginatorModule
  ],
  selector: 'app-car-list',
  styleUrl: './car-list.css',
  templateUrl: './car-list.html',
})

export class CarList {
 protected carList=inject(carList).carList;

 private service = inject(carList);
  private snackBar = inject(MatSnackBar);


  carEvent(event: ContentEvent): void {
    this.service.removeCar(event.id);
    this.snackBar.open('Car deleted', 'OK', { duration: 2000 });
  }

  protected readonly CarList = carList;
  protected blackCars = this.service.blackCars
  protected blackCarCount = this.service.blackCarCount
  protected config = inject(USER_TOKEN);
  protected isLoading = this.service.isLoading;
  protected error = this.service.error;

  private prefs = inject(Preferences);
  protected sortOrder = this.prefs.sortOrder;

  protected sortedCars = computed(() => {
    const list = this.carList();
    switch (this.sortOrder()) {
      case 'az': return [...list].sort((a, b) => a.name.localeCompare(b.name));
      case 'za': return [...list].sort((a, b) => b.name.localeCompare(a.name));
      default: return list;


    }
  });
  pageIndex = signal(0);
  pageSize = signal(10);

  onPage(e: PageEvent) {
    this.pageIndex.set(e.pageIndex);
    this.pageSize.set(e.pageSize);
  }

  protected pagedCars = computed(() => {
    const start = this.pageIndex() * this.pageSize();
    return this.sortedCars().slice(start, start + this.pageSize());
  });

    setSortOrder(value: string): void {
      this.prefs.setSortOrder(value as SortOrder);
      this.pageIndex.set(0);
    }
  }
