import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Movie } from '../models/movie';
import { DurationPipe } from '../duration-pipe';
import { MovieData } from '../movie-data';

@Component({
  imports: [DurationPipe, FormsModule],
  selector: 'app-home-list',
  styleUrl: './home-list.css',
  templateUrl: './home-list.html',
})
export class HomeList implements OnInit {
  private movieData = inject(MovieData);

  movies = signal<Movie[]>([]);

  // Текущие значения полей поиска
  titleQuery = signal('');
  genreQuery = signal('');

  filteredMovies = computed(() => {
    const title = this.titleQuery().trim().toLowerCase();
    const genre = this.genreQuery().trim().toLowerCase();

    return this.movies().filter((movie) => {
      const matchesTitle = !title || movie.title?.toLowerCase().includes(title);
      const matchesGenre =
        !genre || (movie.genre ?? []).some((g) => g.toLowerCase().includes(genre));
      return matchesTitle && matchesGenre;
    });
  });

  private async getMovies(): Promise<void> {
    try {
      this.movies.set(await this.movieData.getMovies());
    } catch (error) {
      console.error('Error fetching movies:', error);
    }
  }

  ngOnInit(): void {
    this.getMovies();
  }
}
