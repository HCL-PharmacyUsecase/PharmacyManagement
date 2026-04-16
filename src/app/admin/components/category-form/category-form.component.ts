import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MedicineService } from '../../services/medicine.service';
import { Category, CategoryFormData } from '../../models/category';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css'],
})
export class CategoryFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CategoryFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { category?: Category },
    private medicineService: MedicineService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.isEdit = !!this.data.category;
    this.form = this.fb.group({
      name: [this.data.category?.name || '', [Validators.required, Validators.maxLength(100)]],
      description: [this.data.category?.description || '', [Validators.required, Validators.maxLength(500)]],
      imageUrl: [this.data.category?.imageUrl || '', [Validators.required]],
      isActive: [this.data.category?.isActive ?? true],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const formData: CategoryFormData = this.form.value;
    const request = this.isEdit
      ? this.medicineService.updateCategory(this.data.category!.id, formData)
      : this.medicineService.createCategory(formData);

    request.subscribe({
      next: () => {
        this.snackBar.open(
          `Category ${this.isEdit ? 'updated' : 'created'} successfully.`,
          'Dismiss',
          { duration: 3000 }
        );
        this.dialogRef.close(true);
      },
      error: () => {
        this.submitting = false;
        this.snackBar.open('Operation failed.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  get nameCtrl() { return this.form.get('name'); }
  get descCtrl() { return this.form.get('description'); }
  get imageCtrl() { return this.form.get('imageUrl'); }
}