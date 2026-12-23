let bonusBalance = 500;
let purchases = 2;

let standardBonus = 10;
let increasedBonus = 20;
let frequentBonus = 5;

let bonusPercent = standardBonus;

if (bonusBalance > 5000) {
    bonusPercent = increasedBonus;
}

if (purchases > 1) {
    bonusPercent = bonusPercent + frequentBonus;
}

console.log('Процент от покупки: ' + bonusPercent);