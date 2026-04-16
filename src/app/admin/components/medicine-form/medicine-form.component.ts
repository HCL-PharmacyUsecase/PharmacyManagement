import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MedicineService } from '../../services/medicine.service';
import { Medicine, MedicineFormData } from '../../models/medicine';
import { Category } from '../../models/category';

@Component({
  selector: 'app-medicine-form',
  templateUrl: './medicine-form.component.html',
  styleUrls: ['./medicine-form.component.css'],
})
export class MedicineFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  submitting = false;
  categories: Category[] = [];

  dosageForms = [
    'Tablet', 'Capsule', 'Syrup', 'Injection', 'Cream', 'Ointment',
    'Drops', 'Inhaler', 'Powder', 'Gel', 'Patch', 'Suspension',
  ];

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<MedicineFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { medicine?: Medicine; categories: Category[] },
    private medicineService: MedicineService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.categories = this.data.categories;
    this.isEdit = !!this.data.medicine;

    this.form = this.fb.group({
      name: [this.data.medicine?.name || '', [Validators.required, Validators.maxLength(200)]],
      genericName: [this.data.medicine?.genericName || '', [Validators.required, Validators.maxLength(200)]],
      description: [this.data.medicine?.description || '', [Validators.required, Validators.maxLength(1000)]],
      manufacturer: [this.data.medicine?.manufacturer || '', [Validators.required, Validators.maxLength(200)]],
      price: [this.data.medicine?.price || null, [Validators.required, Validators.min(0.01)]],
      discountPrice: [this.data.medicine?.discountPrice || null, [Validators.min(0.01)]],
      stockQuantity: [this.data.medicine?.stockQuantity || 0, [Validators.required, Validators.min(0)]],
      dosageForm: [this.data.medicine?.dosageForm || '', Validators.required],
      strength: [this.data.medicine?.strength || '', [Validators.required, Validators.maxLength(50)]],
      categoryId: [this.data.medicine?.categoryId || null, Validators.required],
      imageUrl: [this.data.medicine?.imageUrl || '', [Validators.required]],
      requiresPrescription: [this.data.medicine?.requiresPrescription || false],
      isActive: [this.data.medicine?.isActive ?? true],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting = true;
    const formData: MedicineFormData = this.form.value;

    // Clear discountPrice if empty
    if (!formData.discountPrice) {
      formData.discountPrice = null;
    }

    const request = this.isEdit
      ? this.medicineService.updateMedicine(this.data.medicine!.id, formData)
      : this.medicineService.createMedicine(formData);

    request.subscribe({
      next: () => {
        this.snackBar.open(
          `Medicine ${this.isEdit ? 'updated' : 'created'} successfully.`,
          'Dismiss',
          { duration: 3000 }
        );
        this.dialogRef.close(true);
      },
      error: () => {
        this.submitting = false;
        this.snackBar.open('Operation failed. Please try again.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  cancel(): void {
    this.dialogRef.close(false);
  }

  get nameCtrl() { return this.form.get('name'); }
  get genericNameCtrl() { return this.form.get('genericName'); }
  get descriptionCtrl() { return this.form.get('description'); }
  get manufacturerCtrl() { return this.form.get('manufacturer'); }
  get priceCtrl() { return this.form.get('price'); }
  get stockCtrl() { return this.form.get('stockQuantity'); }
  get dosageFormCtrl() { return this.form.get('dosageForm'); }
  get strengthCtrl() { return this.form.get('strength'); }
  get categoryCtrl() { return this.form.get('categoryId'); }
  get imageUrlCtrl() { return this.form.get('imageUrl'); }
}