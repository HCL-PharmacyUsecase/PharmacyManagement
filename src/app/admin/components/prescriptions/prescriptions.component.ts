import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageEvent } from '@angular/material/paginator';
import { PrescriptionService } from '../../services/prescription.service';
import { Prescription, PrescriptionStatus, PRESCRIPTION_STATUS_OPTIONS, PRESCRIPTION_STATUS_COLORS } from '../../models/prescription';
import { DataTableColumn } from '../data-table/data-table.component';
import { ImagePreviewComponent } from '../image-preview/image-preview.component';

@Component({
  selector: 'app-prescriptions',
  templateUrl: './prescriptions.component.html',
  styleUrls: ['./prescriptions.component.css'],
})
export class PrescriptionsComponent implements OnInit {
  prescriptions: Prescription[] = [];
  totalCount = 0;
  loading = false;

  selectedStatus: string = '';
  searchQuery = '';
  pageSize = 10;
  pageIndex = 0;

  statusOptions = PRESCRIPTION_STATUS_OPTIONS;
  statusColors = PRESCRIPTION_STATUS_COLORS;

  // Rejection dialog state
  rejectingId: number | null = null;
  rejectionReason = '';

  @ViewChild('actionsTpl') actionsTpl!: TemplateRef<any>;

  columns: DataTableColumn[] = [
    { def: 'imageUrl', header: 'Prescription', width: '80px', sortable: false, align: 'center' },
    { def: 'patientName', header: 'Patient', sortable: true },
    { def: 'customerName', header: 'Customer', sortable: true },
    { def: 'doctorName', header: 'Doctor', sortable: true },
    { def: 'orderNumber', header: 'Order #', width: '140px', sortable: false },
    { def: 'status', header: 'Status', width: '120px', sortable: true, align: 'center' },
    { def: 'createdAt', header: 'Submitted', width: '120px', sortable: true },
  ];

  constructor(
    private prescriptionService: PrescriptionService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadPrescriptions();
  }

  loadPrescriptions(): void {
    this.loading = true;
    const params: any = {
      page: this.pageIndex + 1,
      pageSize: this.pageSize,
    };
    if (this.selectedStatus) params.status = this.selectedStatus;
    if (this.searchQuery) params.search = this.searchQuery;

    this.prescriptionService.getPrescriptions(params).subscribe({
      next: res => {
        this.prescriptions = res.items;
        this.totalCount = res.totalCount;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Failed to load prescriptions.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  onFilter(): void {
    this.pageIndex = 0;
    this.loadPrescriptions();
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedStatus = '';
    this.pageIndex = 0;
    this.loadPrescriptions();
  }

  onPageChange(event: PageEvent): void {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadPrescriptions();
  }

  previewImage(rx: Prescription): void {
    this.dialog.open(ImagePreviewComponent, {
      maxWidth: '90vw',
      maxHeight: '90vh',
      data: { imageUrl: rx.imageUrl, title: `Prescription - ${rx.patientName}` },
    });
  }

  approve(rx: Prescription): void {
    this.prescriptionService.approvePrescription(rx.id).subscribe({
      next: () => {
        rx.status = 'Approved';
        this.snackBar.open('Prescription approved.', 'Dismiss', { duration: 3000 });
      },
      error: () => this.snackBar.open('Failed to approve.', 'Dismiss', { duration: 4000 }),
    });
  }

  openRejectDialog(rx: Prescription): void {
    this.rejectingId = rx.id;
    this.rejectionReason = '';
  }

  cancelReject(): void {
    this.rejectingId = null;
    this.rejectionReason = '';
  }

  confirmReject(): void {
    if (!this.rejectingId || !this.rejectionReason.trim()) {
      this.snackBar.open('Please provide a rejection reason.', 'Dismiss', { duration: 3000 });
      return;
    }
    this.prescriptionService.rejectPrescription(this.rejectingId, this.rejectionReason.trim()).subscribe({
      next: () => {
        const rx = this.prescriptions.find(p => p.id === this.rejectingId);
        if (rx) {
          rx.status = 'Rejected';
          rx.rejectionReason = this.rejectionReason.trim();
        }
        this.snackBar.open('Prescription rejected.', 'Dismiss', { duration: 3000 });
        this.cancelReject();
      },
      error: () => {
        this.snackBar.open('Failed to reject.', 'Dismiss', { duration: 4000 });
      },
    });
  }

  getStatusChipClass(status: string): string {
    const map: Record<string, string> = {
      Pending: 'chip-pending',
      Approved: 'chip-approved',
      Rejected: 'chip-rejected',
      Expired: 'chip-expired',
    };
    return map[status] || '';
  }
}