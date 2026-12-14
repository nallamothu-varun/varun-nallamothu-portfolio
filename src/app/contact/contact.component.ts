import { NgFor } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Channel {
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly icon: string;
  readonly external: boolean;
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [NgFor],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  readonly email = 'varun.nallamothu25@gmail.com';

  readonly channels: readonly Channel[] = [
    {
      label: 'Email',
      value: this.email,
      href: `mailto:${this.email}`,
      icon: 'fa-solid fa-envelope',
      external: false,
    },
    {
      label: 'Phone',
      value: '+91 7893395129',
      href: 'tel:+917893395129',
      icon: 'fa-solid fa-phone',
      external: false,
    },
    {
      label: 'LinkedIn',
      value: 'varun-nallamothu',
      href: 'https://www.linkedin.com/in/varun-nallamothu/',
      icon: 'fa-brands fa-linkedin-in',
      external: true,
    },
  ];

  trackByLabel(_: number, channel: Channel): string {
    return channel.label;
  }
}
