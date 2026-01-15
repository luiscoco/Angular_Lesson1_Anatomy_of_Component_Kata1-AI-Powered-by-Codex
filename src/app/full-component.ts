import { Component } from '@angular/core';

@Component({
  selector: 'kata-full',
  standalone: true,
  template: `
    <section class="kata-full">
      <h2>Full component works</h2>
      <p>Class + template + selector = Angular component.</p>
    </section>
  `
})
export class FullComponent {}
