import { Component, OnInit } from "@angular/core";
import { Smovies } from "../../services/smovies";
import { IMovies } from "../../interfaces/imovies";

@Component({
  selector: "app-movies",
  imports: [],
  templateUrl: "./movies.html",
  styleUrl: "./movies.css",
})
export class Movies implements OnInit {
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
