export interface MovieItem {
  id: number;
  date: string;
  slug: string;
  status: string;
  type: 'movie';
  link: string;
  title: { rendered: string };
  acf: {
    movie_title: string;
    movie_image: number;
    synopsis: string;
    imdb_rating: string;
  };
  image_url?: string;
}

export interface BandItem {
  id: number;
  date: string;
  slug: string;
  status: string;
  type: 'band';
  link: string;
  title: { rendered: string };
  acf: {
    band_name: string;
    band_image: number;
    most_popular_song: string;
    years_active: string;
  };
  image_url?: string;
}
