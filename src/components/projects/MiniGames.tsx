import { miniGames } from '@/config/Projects';
import React from 'react';

export function MiniGames() {
  return (
    <section id="mini-games" className="space-y-4">
      <h2 className="text-lg font-semibold">Mini games</h2>
      <ul className="space-y-3">
        {miniGames.map((game) => (
          <li
            key={game.title}
            className="flex flex-col gap-1 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">{game.title}</span>{' '}
              - {game.description}
            </p>
            <div className="flex shrink-0 gap-4">
              <a
                href={game.live}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                Play
              </a>
              <a
                href={game.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-primary"
              >
                Source
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
