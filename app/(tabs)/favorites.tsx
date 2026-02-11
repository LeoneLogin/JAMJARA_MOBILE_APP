import { Empty } from '@/ui/Empty';
import { Header } from '@/ui/Header';
import { Screen } from '@/ui/Screen';

export default function FavoritesScreen() {
  return (
    <Screen>
      <Header title="Favoris" />
      <Empty title="Aucun favori" description="Ajoutez des jobs pour les retrouver ici." />
    </Screen>
  );
}
