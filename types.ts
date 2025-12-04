export enum AppStep {
  OPENING = 'OPENING',
  INTRO = 'INTRO',
  MESSAGE = 'MESSAGE',
  DESERVE = 'DESERVE',
  WISHES = 'WISHES',
  GAMES_INTRO = 'GAMES_INTRO',
  GAME_1 = 'GAME_1',
  GAME_2 = 'GAME_2',
  GAME_3 = 'GAME_3',
  MOOD_CHECK = 'MOOD_CHECK',
  CLOSING = 'CLOSING'
}

export interface GameProps {
  onComplete: () => void;
}