import { Component, OnInit } from "@angular/core";

import { IMovies } from "../../interfaces/imovies";
import { Smovies } from "../../services/smovies";
import { RouterLink } from "@angular/router";


@Component({
  selector: "app-about",
  imports: [RouterLink],

  templateUrl: "./about.html",
  styleUrl: "./about.css",
})
export class About implements OnInit {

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
