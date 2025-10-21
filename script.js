(function() {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", async function() {
    answer.textContent = "Loading..."
    await new Promise(resolve => setTimeout(resolve, 1000));
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        const listItems = array.map(post => `
          <li>
            <strong> ${post.title}</strong><br>
            <p> ${post.body}</p>
          </li>
        `).join('');
        answer.innerHTML = `<ul>${listItems}</ul>`;
      })
  })

  cw2.addEventListener("click", async function() {
    answer.textContent = "Loading..."
    await new Promise(resolve => setTimeout(resolve, 1000));
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => response.json())
      .then(data => {
        console.log(data)
        const title = data.title;
        const body = data.body;
        const listItems = `<li><strong>${title}</strong><p>${body}</p></li>`;
        answer.innerHTML = `<ul>${listItems}</ul>`;
      })
  })

  cw3.addEventListener("click", function() {
    //TODO
  })

})();