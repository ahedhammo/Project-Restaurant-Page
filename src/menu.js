function menuPage() {
  const content = document.getElementById('content');

  const menuContainer = document.createElement('div');
  menuContainer.className = 'menu-container'

  const firstCard = document.createElement('div')
  firstCard.className = 'card'
  firstCard.textContent = "Neapolitan Pizza"

  const secondCard = document.createElement('div')
  secondCard.className = 'card'
  secondCard.textContent = "Roman Pizza"

  const thirdCard = document.createElement('div')
  thirdCard.className = 'card'
  thirdCard.textContent = "New York-Style Pizza"

  const fourthCard = document.createElement('div')
  fourthCard.className = 'card'
  fourthCard.textContent = "Chicago-Style Pizza"

  menuContainer.append(firstCard, secondCard, thirdCard, fourthCard);
  content.append(menuContainer)
}

export default menuPage;
