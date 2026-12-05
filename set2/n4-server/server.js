// Name: Maribel Frianeza
// Section: IV-BSIT B 
// Activity: N4 - My Node.js Server


const http = require('http');

const PORT = 8000;

//format
function send(res, statusCode, html) {
  res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
}

const server = http.createServer((req, res) => {
  // This will ignore any query string (like for example the "/about?x=1 -> /about")
  const path = req.url.split('?')[0];

// This will display the home page
  if (path === '/') {
    send(res, 200, `
      <h1>HI, welcome to my server!</h1>
      <p>Name: Maribel Frianeza</p>
      <p>Section: IV-BSIT B</p>
      <p>Address: San Gabriel Street, Bonuan Boquig Dagupan City, Pangasinan</p>
    `);
// And this will display the about
  } else if (path === '/about') {
    send(res, 200, `
      <h1>About Me</h1>
      <p>Hi guys, My name is Maribel Frianeza. I am a fourth-year BSIT student and I am learning backend development with Node.js. Kinda hard to understand but as long as i have a guide maybe i can manage to finish the task</p>
    `);
// and then this will display the contact
  } else if (path === '/contact') {
    send(res, 200, `
      <h1>Contact</h1>
      <p>Email: maribelfrianeza16@gmail.com</p>
      <p>GitHub: github.com/feyychann</p>
    `);
// Lastly this will display the error
  } else {
    send(res, 404, `
      <h1>404</h1>
      <p>Page not found</p>
    `);
  }
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
