// src/components/HobbiesSection.tsx
import Image from "next/image";
import { Music, Play } from "lucide-react";
import { hobbies } from "@/data/hobbies";

export default function HobbiesSection() {
  return (
    <section id="hobbies" className="py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl font-semibold tracking-tight">My Hobbies</h2>
        <p className="mt-2 text-emerald-100/75 max-w-xl">
          What I&apos;m working on when I&apos;m not writing code.
        </p>

        <div className="mt-8 grid gap-6">
          {hobbies.map((hobby) => (
            <article
              key={hobby.title}
              className="rounded-2xl border border-neutral-700 bg-neutral-900/60 p-5 md:p-6 hover:border-emerald-500/60 transition"
            >
              <div className="md:flex md:gap-8">
                <div className="md:flex-1">
                  <h3 className="flex items-center gap-2 text-xl font-semibold text-emerald-50">
                    <Music size={20} className="text-emerald-400" />
                    {hobby.title}
                  </h3>

                  <p className="mt-2 text-sm text-emerald-100/75">
                    {hobby.description}
                  </p>

                  <p className="mt-4 text-xs uppercase tracking-[0.15em] text-emerald-400">
                    Skills
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {hobby.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 rounded-full bg-neutral-800 text-[11px] text-emerald-100/75"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* SONGS */}
                {hobby.songs && (
                  <div className="mt-6 md:mt-0 grid grid-cols-2 gap-4 md:w-80 shrink-0">
                    {hobby.songs.map((song) => (
                      <a
                        key={song.title}
                        href={song.spotify}
                        target="_blank"
                        rel="noreferrer"
                        className="group block"
                      >
                        <div className="relative overflow-hidden rounded-lg border border-neutral-700 group-hover:border-emerald-500/60 transition">
                          <Image
                            src={song.cover}
                            width={640}
                            height={640}
                            alt={`Cover art for ${song.title}`}
                            className="w-full h-auto transition duration-300 group-hover:scale-105"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition">
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500 text-neutral-950 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition">
                              <Play size={20} fill="currentColor" />
                            </span>
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-emerald-50">
                          {song.title}
                        </p>
                        <p className="text-xs text-emerald-400 group-hover:text-emerald-300">
                          Listen on Spotify
                        </p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
