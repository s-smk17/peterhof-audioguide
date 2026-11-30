export type AudioStatus = 'ready' | 'loading' | 'playing' | 'paused' | 'ended' | 'notice' | 'blocked' | 'error';

export const audioStatusLabel: Record<AudioStatus, string> = {
  ready: 'ГОТОВО К ВОСПРОИЗВЕДЕНИЮ',
  loading: 'ЗАГРУЖАЕТСЯ',
  playing: 'СЕЙЧАС ИГРАЕТ',
  paused: 'НА ПАУЗЕ',
  ended: 'РАССКАЗ ЗАКОНЧИЛСЯ',
  notice: 'СЛУЖЕБНОЕ СООБЩЕНИЕ',
  blocked: 'НАЖМИТЕ ▶ ДЛЯ ЗВУКА',
  error: 'НЕ УДАЛОСЬ ВКЛЮЧИТЬ ЗАПИСЬ',
};
