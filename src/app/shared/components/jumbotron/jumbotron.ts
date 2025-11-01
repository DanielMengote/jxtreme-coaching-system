import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-jumbotron',
  imports: [],
  templateUrl: './jumbotron.html',
  styleUrl: './jumbotron.scss'
})
export class Jumbotron {

  title = input('Page title!');

}
