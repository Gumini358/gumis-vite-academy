
import { setupDateCalculator } from './dateCalculator.js';// Importerer funksjonen for datokalkulatoren

import {
    format,
    differenceInCalendarDays,
    addDays,
    subDays,
    addMonths,
    subMonths,
    addYears,
    subYears
} from 'date-fns';// Importerer nødvendige funksjoner fra date-fns

import { nb } from 'date-fns/locale';// Importerer norsk locale for date-fns
import { cars, filteredCars, setupGarageFilters } from './garage.js';// Importerer funksjoner og data for bilgarasjen
import { welcome } from './welcome.js';// Importerer funksjonen for velkomstmeldingen
import './style.css';// Importerer stilark for applikasjonen

// ========================================
// RAFAL VITE ACADEMY
// ========================================

// Formaterer dagens dato på norsk
const today = new Date();

const formattedDate = format(today, 'EEEE d. MMMM yyyy', {
    locale: nb
});

// Beregner datoen for tre måneder siden
const lastThreeMonths = subMonths(today, 3);

const formattedLastThreeMonths = format(
    lastThreeMonths,
    'EEEE d. MMMM yyyy',
    { locale: nb }
);

// Beregner datoen om to år
const nextTwoYears = addYears(today, 2);

const formattedNextTwoYears = format(
    nextTwoYears,
    'EEEE d. MMMM yyyy',
    { locale: nb }
);

// Beregner datoen for to år siden
const lastTwoYears = subYears(today, 2);

const formattedLastTwoYears = format(
    lastTwoYears,
    'EEEE d. MMMM yyyy',
    { locale: nb }
);

// Beregner datoen om tre måneder
const nextThreeMonths = addMonths(today, 3);

const formattedNextThreeMonths = format(
    nextThreeMonths,
    'EEEE d. MMMM yyyy',
    { locale: nb }
);

// Beregner datoen for syv dager siden
const lastWeek = subDays(today, 7);

const formattedLastWeek = format(
    lastWeek,
    'EEEE d. MMMM yyyy',
    { locale: nb }
);

// Beregner datoen om syv dager
const nextWeek = addDays(today, 7);

const formattedNextWeek = format(
    nextWeek,
    'EEEE d. MMMM yyyy',
    { locale: nb }
);

// Beregner antall dager frem til neste julaften
let christmas = new Date(today.getFullYear(), 11, 24);

if (differenceInCalendarDays(christmas, today) < 0) {
    christmas = new Date(today.getFullYear() + 1, 11, 24);
}

const daysUntilChristmas = differenceInCalendarDays(
    christmas,
    today
);

// ========================================
// BYGGER APPLIKASJONEN
// ========================================

document.querySelector('#app').innerHTML = `

<section id="center">

    <!-- Hovedoverskrift -->
    <header class="academy-header">
        <h1>RAFAL VITE ACADEMY</h1>
        <p>JavaScript • Vite • Date-fns</p>
        <p>${welcome('Rafal')}</p>
    </header>

    <!-- Datooversikt -->
    <section class="date-overview">

        <h2>Datooversikt</h2>

        <p>${formattedDate}</p>

        <p>Det er ${daysUntilChristmas} dager til julaften.</p>

        <p>Datoen om syv dager er ${formattedNextWeek}.</p>

        <p>For syv dager siden var det ${formattedLastWeek}.</p>

        <p>Om tre måneder er det ${formattedNextThreeMonths}.</p>

        <p>For tre måneder siden var det ${formattedLastThreeMonths}.</p>

        <p>Om to år er det ${formattedNextTwoYears}.</p>

        <p>For to år siden var det ${formattedLastTwoYears}.</p>

    </section>

    <!-- Datokalkulator -->
    <section class="date-calculator">

        <h2>RAFAL DATE CALCULATOR</h2>

        <p>Beregn datoer enkelt og raskt</p>

        <!-- Inndata for datokalkulatoren -->
<div class="calculator-grid">

    <div class="calculator-field">
        <label for="start-date">Velg dato</label>

        <input type="date" id="start-date">
    </div>

    <div class="calculator-field">
        <label for="amount">Antall</label>

        <input
            type="number"
            id="amount"
            min="0"
            step="1"
            value="7"
        >
    </div>

    <div class="calculator-field">
        <label for="unit">Tidsenhet</label>

        <select id="unit">
            <option value="days">Dager</option>
            <option value="months">Måneder</option>
            <option value="years">År</option>
        </select>
    </div>

    <div class="calculator-field">
        <label for="operation">Operasjon</label>

        <select id="operation">
            <option value="add">Legg til (+)</option>
            <option value="sub">Trekk fra (-)</option>
        </select>
    </div>

</div>

        <button type="button" id="calculate-date">
            Beregn dato
        </button>

        <div class="date-result">

            <h3>Resultat</h3>

            <p id="date-result" aria-live="polite">
                Ingen beregning ennå
            </p>

        </div>

    </section>

    <!-- Bilgarasje -->
    <section class="car-garage">

        <h2>RAFAL CAR GARAGE</h2>

        <p>Din digitale biloversikt</p>

        <div class="garage-stats">

            <p>Antall bilmerker: ${cars.length}</p>

            <p>Starter med T: ${filteredCars.length}</p>

        </div>

        <div id="car-grid"></div>

<!-- Søk og filtrering av bilmerker -->
<div class="garage-controls">

    <label for="car-search">Søk etter bilmerke</label>

    <input
        type="search"
        id="car-search"
        placeholder="Søk etter bilmerke..."
        autocomplete="off"
    >

    <div class="garage-filters">

        <button type="button" id="show-all" class="active">
            Alle bilmerker
        </button>

        <button type="button" id="show-filtered">
            Starter med T
        </button>

    </div>

    <p id="car-count" aria-live="polite"></p>

</div>

    </section>

    <!-- Bunntekst -->
    <footer class="academy-footer">

        <p>© ${today.getFullYear()} RAFAL VITE ACADEMY</p>

        <p>Utviklet med JavaScript og Vite</p>

    </footer>

</section>

`;

// ========================================
// INITIALISERER APPLIKASJONEN
// ========================================

// Starter datokalkulatoren
setupDateCalculator();// Initialiserer datokalkulatoren

// Starter søk og filtrering av bilmerker
setupGarageFilters();// Initialiserer søk og filtrering av bilmerker
