import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonPage,
  IonText,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

// JSON from the Week 14 WordPress /wp/v2/movie endpoint (bundled locally to avoid CORS)
import moviesData from '../data/movies.json';
import type { MovieItem } from '../data/wpTypes';
import './Tab1.css';

const movies = moviesData as MovieItem[];

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Movies</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {/* Large title shown while scrolling on iOS-style layouts */}
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Movies</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="endpoint-list">
          {movies.length === 0 ? (
            <IonText color="medium">
              <p>No movies found.</p>
            </IonText>
          ) : (
            // One card per movie from movies.json
            movies.map((movie) => (
              <IonCard key={movie.id}>
                {/* Plain <img> so CSS height/object-fit keep text below the image */}
                {movie.image_url ? (
                  <img
                    className="endpoint-card-image"
                    src={movie.image_url}
                    alt={movie.acf.movie_title || movie.title.rendered}
                  />
                ) : null}
                <IonCardHeader>
                  {/* ACF custom fields from WordPress */}
                  <IonCardSubtitle>Movie · IMDb {movie.acf.imdb_rating}</IonCardSubtitle>
                  <IonCardTitle>{movie.acf.movie_title || movie.title.rendered}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <p>{movie.acf.synopsis}</p>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
