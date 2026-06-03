const calculateBtn = document.getElementById('calculateBtn');
const calcResults = document.getElementById('calcResults');
const calcError = document.getElementById('calcError');
const calcErrorMessage = document.getElementById('calcErrorMessage');

calculateBtn.addEventListener('click', function() {
    const earthWeightInput = document.getElementById('earthWeight');
    const earthAgeInput = document.getElementById('earthAge');
    const planetSelect = document.getElementById('planetSelect');

    const earthWeight = parseFloat(earthWeightInput.value);
    const earthAge = parseFloat(earthAgeInput.value);
    const selectedPlanet = planetSelect.value;

    calcResults.style.display = 'none';
    calcError.style.display = 'none';

    if (!earthWeight || !earthAge || !selectedPlanet || earthWeight <= 0 || earthAge <= 0) {
        calcErrorMessage.innerText = 'Please fill in all fields with valid positive values before calculating.';
        calcError.style.display = 'flex';
        return;
    }

    let gravityRatio;
    let orbitalYears;
    let planetDisplayName;
    let planetIcon;
    let planetFact;

    if (selectedPlanet === 'venus') {
        gravityRatio = 0.904;
        orbitalYears = 0.615;
        planetDisplayName = 'Venus';
        planetIcon = '🌕';
        planetFact = 'On Venus, you would feel slightly lighter than on Earth due to its lower surface gravity. However, because Venus orbits the Sun faster, you would age in planetary years much more rapidly — you have already lived more Venusian years than you might expect!';
    } else if (selectedPlanet === 'mars') {
        gravityRatio = 0.376;
        orbitalYears = 1.881;
        planetDisplayName = 'Mars';
        planetIcon = '🔴';
        planetFact = 'On the Red Planet, you would weigh less than 40% of your Earth weight — perfect for those ambitious Olympus Mons hikes! Since Mars takes nearly two Earth years to orbit the Sun, you would technically be younger in Martian years.';
    } else if (selectedPlanet === 'jupiter') {
        gravityRatio = 2.528;
        orbitalYears = 11.862;
        planetDisplayName = 'Jupiter';
        planetIcon = '🟠';
        planetFact = 'Jupiter\'s immense gravity means you would weigh over two and a half times your Earth weight — standing would be an extreme challenge! But the good news: one Jovian year spans nearly 12 Earth years, so in Jovian terms you are still very young.';
    } else {
        calcErrorMessage.innerText = 'Unknown planet selected. Please choose a valid destination.';
        calcError.style.display = 'flex';
        return;
    }

    const planetaryWeight = (earthWeight * gravityRatio).toFixed(2);
    const planetaryAge = (earthAge / orbitalYears).toFixed(2);

    document.getElementById('resultPlanetIcon').innerText = planetIcon;
    document.getElementById('resultPlanetName').innerText = 'Your Stats on ' + planetDisplayName;
    document.getElementById('resultWeight').innerText = planetaryWeight;
    document.getElementById('resultAge').innerText = planetaryAge;
    document.getElementById('resultFact').innerText = planetFact;

    calcResults.style.display = 'block';
});
