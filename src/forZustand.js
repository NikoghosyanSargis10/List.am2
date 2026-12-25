import { create } from 'zustand';
import { db } from './fireBase';
import { collection, addDoc, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';

export const useCounterStore = create((set, get) => ({
  fav: [],
  posts: [],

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

  fetchPosts: async () => {
    const querySnapshot = await getDocs(collection(db, 'posts'));
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    set({ posts: data });
  },

  addPost: async (newPost) => {
    const docRef = await addDoc(collection(db, 'posts'), newPost);
    set((state) => ({
      posts: [...state.posts, { id: docRef.id, ...newPost }],
    }));
  },
}));
