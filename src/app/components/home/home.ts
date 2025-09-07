import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";

import { IMovies } from "../../interfaces/imovies";
import { Smovies } from "../../services/smovies";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-home",
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: "./home.html",
  styleUrls: ["./home.css"], // هنا الجمع
})
export class Home implements OnInit {
  constructor(private readonly movie: Smovies) {}
    moviesList: IMovies[] = [];
  
    ngOnInit(): void {
      this.getMoviesData();
    }
    getMoviesData(): void {
      this.movie.getMovies().subscribe({
        next: (res) => {
          console.log(res.results);
          this.moviesList=res.results
        },
        error(err) {
          console.log(err);
        },
      });
    }
}
