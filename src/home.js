console.log("Pizza")

import pizzaImg from "./pizza.jpg";

function homePage() {
  const content = document.getElementById('content');

  const mainLeft = document.createElement('div');
  mainLeft.className = 'main-left';

  const phoneNumber = document.createElement('p');
  phoneNumber.textContent = "092-658-4520";

  const headLine = document.createElement('h1');
  headLine.textContent = "My Pizza Restaurant";

  const description = document.createElement('p');
  description.textContent = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Placeat provident totam illo quasi est recusandae eligendi consequuntur nostrum, nihil velit ullam tenetur. Saepe itaque consectetur officia sequi odio, ab eos.zz";

  const orderBtn = document.createElement('button');
  orderBtn.textContent = "Order Now";

  mainLeft.append(phoneNumber, headLine, description, orderBtn);

  const mainRight = document.createElement('div');
  mainRight.className = 'main-right';

  const imgElement = document.createElement('img');
  imgElement.src = pizzaImg;
  imgElement.alt = 'pizza img'
  mainRight.appendChild(imgElement)

  content.append(mainLeft, mainRight)
}

export default homePage;
