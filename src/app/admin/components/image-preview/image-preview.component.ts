import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface ImagePreviewData {
  imageUrl: string;
  title?: string;
}

@Component({
  selector: 'app-image-preview',
  templateUrl: './image-preview.component.html',
  styleUrls: ['./image-preview.component.css'],
})
export class ImagePreviewComponent {
  constructor(
    public dialogRef: MatDialogRef<ImagePreviewComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ImagePreviewData
  ) {}

  close(): void {
    this.dialogRef.close();
  }

  onImageError(event: any): void {
    event.target.src = 'assets/images/placeholder.png';
    event.target.alt = 'Image not available';
  }
}