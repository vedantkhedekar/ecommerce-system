import { Component } from '@angular/core';

import { RouterOutlet } from '@angular/router';

import { Header }
from '../../../shared/components/header/header/header';

import { Sidebar }
from '../../../shared/components/sidebar/sidebar/sidebar';

@Component({
  selector: 'app-main',

  standalone: true,

  imports: [
    RouterOutlet,
    Sidebar
  ],

  templateUrl: './main.html',

  styleUrl: './main.css'
})
export class Main {

}