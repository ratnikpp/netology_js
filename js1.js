let userName = 'Vova';
let bonusBalance = 90;

if (userName === 'admin') {
    console.log('Администратор');
} else if (userName === '') {
    console.log('Гость');
} else if (bonusBalance > 5000) {
    console.log('Вип-клиент');
} else if (bonusBalance > 1000) {
    console.log('Постоянный покупатель');
}