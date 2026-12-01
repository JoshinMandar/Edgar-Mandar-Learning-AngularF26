import {
  afterNextRender, Component, computed, effect, ElementRef, inject, input, untracked, viewChild,
} from '@angular/core';
import {
  AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { carList } from '../service/car';
import { MatSnackBar } from '@angular/material/snack-bar';
export function notBlank(control: AbstractControl): ValidationErrors | null {
  const v = control.value;
  return typeof v === 'string' && v.length > 0 && v.trim().length === 0
    ? { blank: true }
    : null;
}

export const nameNotSameAsMake: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const name = group.get('name')?.value?.trim().toLowerCase();
  const make = group.get('carModel')?.value?.trim().toLowerCase();
  return name && make && name === make ? { nameSameAsMake: true } : null;
};

@Component({
  selector: 'app-car-form',
  imports: [ReactiveFormsModule, RouterLink, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './car-form.html',
  styleUrl: './car-form.css',
})
export class CarForm {
  private fb = inject(FormBuilder);
  private service = inject(carList);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);
  private firstField = viewChild<ElementRef<HTMLInputElement>>('firstField');

  id = input<string>();
  protected isEdit = computed(() => this.id() !== undefined);

  countries = ['Japan', 'USA', 'Germany', 'Korea', 'Italy'];

  form = this.fb.nonNullable.group(
    {
      vin: ['', [Validators.minLength(5)]],
      name: ['', [Validators.required, notBlank]],
      madeIn: ['Japan'],
      carModel: ['Toyota'],
      colour: ['black'],
      features: this.fb.nonNullable.array<string>([]),
    },
    { validators: nameNotSameAsMake },
  );

  get features() {
    return this.form.controls.features;
  }

  addFeature(value = '') {
    this.features.push(
      this.fb.nonNullable.control(value, [Validators.required, notBlank]),
    );
  }

  removeFeature(index: number) {
    this.features.removeAt(index);
  }

  private editingCar = computed(() => {
    const rawId = this.id();
    if (rawId === undefined) return undefined;
    return this.service.carList().find(c => c.id === Number(rawId));
  });

  constructor() {
    afterNextRender(() => {
      this.firstField()?.nativeElement.focus();
    });
    effect(() => {
      const car = this.editingCar();
      if (!car) return;
      untracked(() => {
        this.form.patchValue({
          vin: car.vin ?? '',
          name: car.name,
          madeIn: car.madeIn ?? '',
          carModel: car.carModel,
          colour: car.colour ?? '',});
        this.features.clear();
        car.features?.forEach(f => this.addFeature(f));
      });
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    const rawId = this.id();

    if (rawId !== undefined) {
      const id = Number(rawId);
      this.service.updateCar({ id, ...value });
      this.snackBar.open('Car updated', 'OK', { duration: 2000 });
      this.router.navigate(['/cars', id]);
    } else {
      const list = this.service.carList();
      const id = Math.min(0, ...list.map(c => c.id)) - 1;
      this.service.addCar({ id, ...value });
      this.snackBar.open('Car added', 'OK', { duration: 2000 });
      this.form.reset();
      this.features.clear();
    }
  }
}
