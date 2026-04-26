const countryForm = document.querySelector('#country-form');
const countryInput = document.querySelector('#country-input');
const statusMessage = document.querySelector('#status-message');

const countryFlag = document.querySelector('#country-flag');
const countryName = document.querySelector('#country-name');
const countryCapital = document.querySelector('#country-capital');
const countryPopulation = document.querySelector('#country-population');
const countryRegion = document.querySelector('#country-region');
const countrySubregion = document.querySelector('#country-subregion');
const countryCurrency = document.querySelector('#country-currency');
const countryLanguages = document.querySelector('#country-languages');

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle('error', isError);
}

function formatCurrencies(currencies) {
  if (!currencies) return 'Not available';

  return Object.values(currencies)
    .map((currency) => currency.name)
    .join(', ');
}

function formatLanguages(languages) {
  if (!languages) return 'Not available';

  return Object.values(languages).join(', ');
}

function updateCountryCard(country) {
  countryName.textContent = country.name.common;
  countryCapital.textContent = country.capital?.[0] || 'Not available';
  countryPopulation.textContent = country.population.toLocaleString();
  countryRegion.textContent = country.region || 'Not available';
  countrySubregion.textContent = country.subregion || 'Not available';
  countryCurrency.textContent = formatCurrencies(country.currencies);
  countryLanguages.textContent = formatLanguages(country.languages);

  countryFlag.src = country.flags.png;
  countryFlag.alt = country.flags.alt || `Flag of ${country.name.common}`;
}

async function loadCountry(countrySearchTerm) {
  const cleanedSearchTerm = countrySearchTerm.trim();

  if (!cleanedSearchTerm) {
    setStatus('Please enter a country name.', true);
    countryInput.focus();
    return;
  }

  setStatus('Loading country information...');

  try {
    const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(cleanedSearchTerm)}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Country not found.');
    }

    const data = await response.json();
    const country = data[0];

    updateCountryCard(country);
    setStatus(`Showing results for ${country.name.common}.`);
    countryInput.value = '';
    countryInput.focus();
  } catch (error) {
    console.error(error);
    setStatus('Country not found. Try another spelling or country name.', true);
  }
}

countryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  loadCountry(countryInput.value);
});
