import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-status-toggle',
  templateUrl: './status-toggle.component.html',
  styleUrls: ['./status-toggle.component.css'],
})
export class StatusToggleComponent {
  @Input() active: boolean = false;
  @Input() disabled: boolean = false;
  @Input() label: string = '';
  @Output() toggled = new EventEmitter<boolean>();

  onToggle(): void {
    if (!this.disabled) {
      this.toggled.emit(!this.active);
    }
  }
}