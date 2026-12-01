import {
    format,
    addDays,
    subDays,
    addMonths,
    subMonths,
    addYears,
    subYears
} from 'date-fns';

import { nb } from 'date-fns/locale';

// Initialiserer datokalkulatoren
export function setupDateCalculator() {

    const startDateInput = document.querySelector('#start-date');
    const amountInput = document.querySelector('#amount');
    const unitInput = document.querySelector('#unit');
    const operationInput = document.querySelector('#operation');
    const calculateButton = document.querySelector('#calculate-date');
    const resultElement = document.querySelector('#date-result');

    // Setter dagens dato som standard
    startDateInput.value = format(new Date(), 'yyyy-MM-dd');

    // Beregner ny dato
    function calculateDate() {

        const date = new Date(startDateInput.value + 'T12:00:00');
        const amount = Number(amountInput.value);
        const unit = unitInput.value;
        const operation = operationInput.value;

        let result;

        // Kontrollerer dato og antall
        if (
            !startDateInput.value ||
            Number.isNaN(date.getTime()) ||
            amountInput.value === '' ||
            !Number.isInteger(amount) ||
            amount < 0
        ) {
            resultElement.textContent =
                'Velg en gyldig dato og et gyldig antall.';
            return;
        }

        // Beregner dager
        if (unit === 'days') {
            if (operation === 'add') {
                result = addDays(date, amount);
            } else {
                result = subDays(date, amount);
            }
        }

        // Beregner måneder
        else if (unit === 'months') {
            if (operation === 'add') {
                result = addMonths(date, amount);
            } else {
                result = subMonths(date, amount);
            }
        }

        // Beregner år
        else if (unit === 'years') {
            if (operation === 'add') {
                result = addYears(date, amount);
            } else {
                result = subYears(date, amount);
            }
        }

        // Kontrollerer resultatet
        if (!result || Number.isNaN(result.getTime())) {
            resultElement.textContent =
                'Datoen er utenfor gyldig område.';
            return;
        }

        // Viser resultatet på norsk
        resultElement.textContent = format(
            result,
            'EEEE d. MMMM yyyy',
            { locale: nb }
        );
    }

    // Starter beregningen ved klikk
    calculateButton.addEventListener('click', calculateDate);
}