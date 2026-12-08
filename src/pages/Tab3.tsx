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

// JSON from the Week 14 WordPress /wp/v2/band endpoint (bundled locally to avoid CORS)
import bandsData from '../data/bands.json';
import type { BandItem } from '../data/wpTypes';
import './Tab3.css';

const bands = bandsData as BandItem[];

const Tab3: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Bands</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        {/* Large title shown while scrolling on iOS-style layouts */}
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Bands</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="endpoint-list">
          {bands.length === 0 ? (
            <IonText color="medium">
              <p>No bands found.</p>
            </IonText>
          ) : (
            // One card per band from bands.json
            bands.map((band) => (
              <IonCard key={band.id}>
                {/* Plain <img> so CSS height/object-fit keep text below the image */}
                {band.image_url ? (
                  <img
                    className="endpoint-card-image"
                    src={band.image_url}
                    alt={band.acf.band_name || band.title.rendered}
                  />
                ) : null}
                <IonCardHeader>
                  {/* ACF custom fields from WordPress */}
                  <IonCardSubtitle>Band · {band.acf.years_active.trim()}</IonCardSubtitle>
                  <IonCardTitle>{band.acf.band_name || band.title.rendered}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <p>
                    Most popular song: <strong>{band.acf.most_popular_song}</strong>
                  </p>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab3;
