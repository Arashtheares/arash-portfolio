// src/data/hobbies.ts

export type Song = {
  title: string;
  spotify: string;
  cover: string;
};

export type Hobby = {
  title: string;
  description: string;
  skills: string[];
  songs?: Song[];
};

export const hobbies: Hobby[] = [
  {
    title: "Music Production",
    description:
      "I produce my own music from start to finish: making beats, recording vocals, and mixing and mastering the final tracks.",
    skills: [
      "FL Studio — beat making",
      "FL Studio — mixing & mastering",
      "Cubase — vocal recording",
    ],
    songs: [
      {
        title: "Thoughts",
        spotify: "https://open.spotify.com/track/0QnwcK1vIZEcIVcYmxtWhp",
        cover: "/hobbies/thoughts-cover.jpg",
      },
      {
        title: "Sigh",
        spotify: "https://open.spotify.com/track/5PIXSdJRrmpOYyMyLLWxcN",
        cover: "/hobbies/sigh-cover.jpg",
      },
    ],
  },
];
