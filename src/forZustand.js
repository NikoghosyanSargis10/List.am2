import { create } from 'zustand';
import { db } from './fireBase';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';

export const useCounterStore = create((set, get) => ({
  fav: [],

  toggleFav: async (item) => {
    const currentFav = get().fav;
    const isAlreadyFav = currentFav.some((favItem) => favItem.id === item.id);

    if (isAlreadyFav) {
      set({ fav: currentFav.filter((favItem) => favItem.id !== item.id) });
      await deleteDoc(doc(db, 'favorites', String(item.id)));
    } else {
      set({ fav: [...currentFav, item] });
      await setDoc(doc(db, 'favorites', String(item.id)), item);
    }
  },

  fetchFavs: async () => {
    const querySnapshot = await getDocs(collection(db, 'favorites'));
    const favData = querySnapshot.docs.map((doc) => doc.data());
    set({ fav: favData });
  },
}));
