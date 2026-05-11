import { loadGame } from './game';
import './styles/styles.scss';



export const waitForEvent = async <T extends EventTarget>(el: T, event: string): Promise<void> => {
  return new Promise((resolve) => {
    const cb = (e: Event): void => {
      e.stopPropagation();
      el.removeEventListener(event, cb);
      resolve();
    };
    el.addEventListener(event, cb);
  });
};



function startAd(): void {
  loadGame();
  void showStylesWithInstructions();
}

async function showStylesWithInstructions(): Promise<void> {
  const content = document.querySelector('.content');
  await waitForEvent(document.querySelector('.hand_bottom')!, 'animationend');
  const instructionDuration = 1700;
  setTimeout(() => {
    content?.classList.remove('showInstructions');
  }, instructionDuration);
}

document.addEventListener('DOMContentLoaded', startAd);
