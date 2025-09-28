const userChoiceSpan = document.getElementById('user-choice');
const computerChoiceSpan = document.getElementById('computer-choice');
const winnerText = document.getElementById('winner');

function play(userChoice) {
  const choices = ['taş', 'kağıt', 'makas'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  userChoiceSpan.textContent = emoji(userChoice);
  computerChoiceSpan.textContent = emoji(computerChoice);

  const winner = getWinner(userChoice, computerChoice);
  winnerText.textContent = `Sonuç: ${winner}`;
}

function getWinner(user, computer) {
  if (user === computer) return "Berabere!";
  if (
    (user === 'taş' && computer === 'makas') ||
    (user === 'kağıt' && computer === 'taş') ||
    (user === 'makas' && computer === 'kağıt')
  ) {
    return "Kazandın! 🎉";
  } else {
    return "Kaybettin 😢";
  }
}

function emoji(choice) {
  switch (choice) {
    case 'taş': return '🗿 Taş';
    case 'kağıt': return '📄 Kağıt';
    case 'makas': return '✂️ Makas';
    default: return '-';
  }
}
