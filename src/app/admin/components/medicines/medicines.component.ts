import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { MedicineService } from '../../services/medicine.service';
import { Medicine } from '../../models/medicine';
import { Category } from '../../models/category';
import { DataTableColumn } from '../data-table/data-table.component';
import { MedicineFormComponent } from '../medicine-form/medicine-form.component';
import { ImagePreviewComponent } from '../image-preview/image-preview.component';

@Component({
  selector: 'app-medicines',
  templateUrl: './medicines.component.html',
  styleUrls: ['./medicines.component.css'],
})
export class MedicinesComponent implements OnInit {
  medicines: Medicine[] = [];
  categories: Category[] = [];
  totalCount = 0;
  loading = false;

  // Filters
  searchQuery = '';
  selectedCategoryId: number | null = null;
  prescriptionFilter: string = '';
  activeFilter: string = '';

  // Pagination & Sort
  pageSize = 10;
  pageIndex = 0;
  sortBy = 'name';
  sortDir = 'asc';

  @ViewChild('actionsTpl') actionsTpl!: TemplateRef<any>;

  columns: DataTableColumn[] = [
    { def: 'imageUrl', header: 'Image', width: '70px', sortable: false, align: 'center' },
    { def: 'name', header: 'Medicine Name', sortable: true },
    { def: 'categoryName', header: 'Category', sortable: true },
    { def: 'price', header: 'Price', width: '110px', sortable: true, align: 'right' },
    { def: 'stockQuantity', header: 'Stock', width: '90px', sortable: true, align: 'center' },
    { def: 'toggle', header: 'Status', width: '130px', sortable: false, align: 'center' },
  ];

  constructor(
    private medicineService: MedicineService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadMedicines();
  }

  loadCategories(): void {
    this.medicineService.getAllActiveCategories().subscribe({
      next: data => this.categories = data,
    });
  }

  loadMedicines(): void {
    this.loading = true;
    const params: any = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
      sortBy: this.sortBy,
      sortDir: this.sortDir,
    };
    if (this.searchQuery) params.search = this.searchQuery;
    if (this.selectedCategoryId) params.categoryId = this.selectedCategoryId;
    if (this.prescriptionFilter) params.requiresPrescription = this.prescriptionFilter === 'yes';
    if (this.activeFilter) params.isActive = this.activeFilter === 'yes';

    this.medicineService.getMedicines(params).subscribe({
      next: res => {
        this.medicines = res.items;
        this.totalCount = res.totalCount;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Failed to load medicines.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  onSearch(): void {
    this.pageIndex = 0;
    this.loadMedicines();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCategoryId = null;
    this.prescriptionFilter = '';
    this.activeFilter = '';
    this.pageIndex = 0;
    this.loadMedicines();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadMedicines();
  }

  onSortChange(event: Sort): void {
    this.sortBy = event.active;
    this.sortDir = event.direction || 'asc';
    this.pageIndex = 0;
    this.loadMedicines();
  }

  openAddDialog(): void {
    const dialogRef = this.dialog.open(MedicineFormComponent, {
      width: '640px',
      maxHeight: '90vh',
      data: { categories: this.categories },
    });
    dialogRef.afterClosed().subscribe(saved => {
      if (saved) this.loadMedicines();
    });
  }

  openEditDialog(medicine: Medicine): void {
    const dialogRef = this.dialog.open(MedicineFormComponent, {
      width: '640px',
      maxHeight: '90vh',
      data: { medicine, categories: this.categories },
    });
    dialogRef.afterClosed().subscribe(saved => {
      if (saved) this.loadMedicines();
    });
  }

  deleteMedicine(medicine: Medicine): void {
    if (!confirm(`Are you sure you want to delete "${medicine.name}"?`)) return;
    this.medicineService.deleteMedicine(medicine.id).subscribe({
      next: () => {
        this.snackBar.open('Medicine deleted successfully.', 'Dismiss', { duration: 3000 });
        this.loadMedicines();
      },
      error: () => this.snackBar.open('Failed to delete medicine.', 'Dismiss', { duration: 4000 }),
    });
  }

  toggleStatus(medicine: Medicine): void {
    this.medicineService.toggleMedicineStatus(medicine.id, !medicine.isActive).subscribe({
      next: () => {
        medicine.isActive = !medicine.isActive;
        this.snackBar.open(
          `Medicine ${medicine.isActive ? 'activated' : 'deactivated'}.`,
          'Dismiss',
          { duration: 3000 }
        );
      },
      error: () => this.snackBar.open('Failed to update status.', 'Dismiss', { duration: 4000 }),
    });
  }

  previewImage(url: string, name: string): void {
    this.dialog.open(ImagePreviewComponent, {
      maxWidth: '90vw',
      maxHeight: '90vh',
      data: { imageUrl: url, title: name },
    });
  }

  formatPrice(price: number): string {
    return '₹' + price.toLocaleString('en-IN');
  }

  getStockClass(stock: number): string {
    if (stock === 0) return 'stock-out';
    if (stock <= 10) return 'stock-low';
    return 'stock-ok';
  }
}