
import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { ProdutosComponent } from './produtos/produtos';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProdutosComponent],
  template: `<app-produtos></app-produtos>`
})
export class App {}

bootstrapApplication(App);
