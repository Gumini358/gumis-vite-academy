import { setupDateCalculator } from './dateCalculator.js';
import { format, differenceInCalendarDays, addDays, subDays, addMonths, subMonths, addYears, subYears } from 'date-fns'
import { nb } from 'date-fns/locale'

import { garage, cars, filteredCars } from './garage.js'
import { welcome } from './welcome.js'
import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'
// Formaterer dagens dato på norsk

const today = new Date();

const formattedDate = format(today, 'EEEE d. MMMM yyyy', {
    locale: nb
});
// Beregner datoen for tre måneder siden

const lastThreeMonths = subMonths(today, 3);

const formattedLastThreeMonths = format(lastThreeMonths, 'EEEE d. MMMM yyyy', {
    locale: nb
});

// Beregner datoen om to år

const nextTwoYears = addYears(today, 2);

const formattedNextTwoYears = format(nextTwoYears, 'EEEE d. MMMM yyyy', {
    locale: nb
});

// Beregner datoen for to år siden

const lastTwoYears = subYears(today, 2);

const formattedLastTwoYears = format(lastTwoYears, 'EEEE d. MMMM yyyy', {
    locale: nb
});

// Beregner datoen om tre måneder

const nextThreeMonths = addMonths(today, 3);

const formattedNextThreeMonths = format(nextThreeMonths, 'EEEE d. MMMM yyyy', {
    locale: nb
});

// Beregner datoen for syv dager siden

const lastWeek = subDays(today, 7);

const formattedLastWeek = format(lastWeek, 'EEEE d. MMMM yyyy', {
    locale: nb
});

// Beregner antall dager frem til julaften

const christmas = new Date(2026, 11, 24);

const daysUntilChristmas = differenceInCalendarDays(
    christmas,
    today
);
// Beregner datoen om syv dager

const nextWeek = addDays(today, 7);

const formattedNextWeek = format(nextWeek, 'EEEE d. MMMM yyyy', {
    locale: nb
});
document.querySelector('#app').innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
    <img src="${viteLogo}" class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>RAFAL VITE ACADEMY</h1>
    <p>${formattedDate}</p>
    <p>Det er ${daysUntilChristmas} dager til julaften.</p>
    <p>Datoen om syv dager er ${formattedNextWeek}</p>
    <p>For syv dager siden var det ${formattedLastWeek}.</p>
    <p>Om tre måneder er det ${formattedNextThreeMonths}.</p>
    <p>For tre måneder siden var det ${formattedLastThreeMonths}.</p>
    <p>Om to år er det ${formattedNextTwoYears}.</p>
    <p>For to år siden var det ${formattedLastTwoYears}.</p>

    <section class="date-calculator">

    <h2>RAFAL DATE CALCULATOR</h2>

    <p>Beregn datoer enkelt og raskt</p>
<label for="start-date">Velg dato</label>

<input type="date" id="start-date">
<label for="amount">Antall</label>

<input type="number" id="amount" min="0" step="1" value="7">

<label for="unit">Tidsenhet</label>

<select id="unit">
    <option value="days">Dager</option>
    <option value="months">Måneder</option>
    <option value="years">År</option>
</select>
<label for="operation">Operasjon</label>
    <select id="operation">
        <option value="add">Legg til (+)</option>
        <option value="sub">Trekk fra (-)</option>
    </select>
    <button type="button" id="calculate-date">
        Beregn dato
    </button>

    <div class="date-result">
        <h3>Resultat</h3>
        <p id="date-result" aria-live="polite">Ingen beregning ennå</p>
    </div>
</section>
    <p>${welcome('Rafal')}</p>
    ${cars.map(car => `<p>${garage(car)}</p>`).join('')}
    <h2>Filtered Cars (start with T)</h2>
    ${filteredCars.map(car => `<p>${garage(car)}</p>`).join('')}
  </div>
  <button id="counter" type="button" class="counter"></button>
</section>

<div class="ticks"></div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${viteLogo}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${javascriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

setupCounter(document.querySelector('#counter'));

setupDateCalculator();
