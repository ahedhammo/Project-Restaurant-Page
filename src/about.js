function aboutPage() {
  const content = document.getElementById('content');

  const aboutUsContainer = document.createElement('div')
  aboutUsContainer.className = 'about-us-container'

  const aboutUs = document.createElement('p')
  aboutUs.className = 'about-us'
  aboutUs.textContent = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Illo quaerat necessitatibus nemo veritatis quam consectetur unde rerum amet odio est."

  aboutUsContainer.append(aboutUs)

  content.append(aboutUsContainer)
}

export default aboutPage;
