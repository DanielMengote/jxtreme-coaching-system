import { Component } from '@angular/core';
import { Jumbotron } from "../../shared/components/jumbotron/jumbotron";

@Component({
  selector: 'app-about',
  imports: [Jumbotron],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

}
