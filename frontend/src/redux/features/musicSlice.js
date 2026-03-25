import { createSlice } from "@reduxjs/toolkit";

const musicSlice = createSlice({
  name: "music",
  initialState: {
    songs: [],
    currentIndex: 0,
    currentSong: null,
    isPlaying: false,
  },
  reducers: {
    setSongs: (state, action) => {
      state.songs = action.payload;
    },
    setCurrentSong: (state, action) => {
      state.currentSong = action.payload;
      state.currentIndex = action.payload.index;
      state.isPlaying = true;
    },
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    playNext: (state) => {
      if (state.songs.length === 0) return;
      state.currentIndex = (state.currentIndex + 1) % state.songs.length;
      state.currentSong = state.songs[state.currentIndex];
    },

    playPrev: (state) => {
      if (state.songs.length === 0) return;
      state.currentIndex =
        (state.currentIndex - 1 + state.songs.length) % state.songs.length;
      state.currentSong = state.songs[state.currentIndex];
    },
  },
});

export const { setSongs, setCurrentSong, togglePlay, playNext, playPrev } =
  musicSlice.actions;

export default musicSlice.reducer;
