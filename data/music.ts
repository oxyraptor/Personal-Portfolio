export interface Track {
  id: string;
  title: string;
  artist: string;
  album?: string;
  src: string;
  artwork: string;
  duration?: number; // duration in seconds (optional metadata fallback)
}

export const defaultPlaylist: Track[] = [
  {
    id: "bin-tere",
    title: "Bin Tere",
    artist: "Vishal-Shekhar, Shafqat Amanat Ali, Sunidhi Chauhan",
    album: "I Hate Luv Storys",
    src: "/audio/Bin Tere_spotdown.org.mp3",
    artwork: "/artwork/Bin Tere_spotdown.org.jpg",
    duration: 339, // 5:39
  },
  {
    id: "in-dino",
    title: "In Dino",
    artist: "Pritam, Soham Chakraborty, Sayeed Quadri",
    album: "Life in a... Metro",
    src: "/audio/In Dino_spotdown.org.mp3",
    artwork: "/artwork/In Dino_spotdown.org.jpg",
    duration: 402, // 6:42
  },
  {
    id: "o-rangrez",
    title: "O Rangrez",
    artist: "Shankar-Ehsaan-Loy, Shreya Ghoshal, Javed Bashir",
    album: "Bhaag Milkha Bhaag",
    src: "/audio/O Rangrez_spotdown.org.mp3",
    artwork: "/artwork/O Rangrez_spotdown.org.jpg",
    duration: 385, // 6:25
  },
];
