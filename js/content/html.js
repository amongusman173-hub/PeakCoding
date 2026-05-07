// html.js — HTML course (interactive)

const HTMLCourse = {
  id: 'html',
  name: 'HTML Fundamentals',
  icon: '🌐',
  description: 'Learn HTML structure and semantics from scratch',
  difficulty: 'beginner',
  estimatedHours: 2,
  modules: [
    {
      id: 'html-basics',
      name: 'HTML Basics',
      lessons: [
        {
          id: 'html-what', title: 'What is HTML?', description: 'Introduction to HTML',
          exercises: [
            { type: 'read-and-run', question: 'HTML structures web pages. Run this to see it rendered!',
              explanation: 'HTML (HyperText Markup Language) uses **tags** to define structure. Tags come in pairs: `<tag>` opens, `</tag>` closes.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html>\n<head><title>My First Page</title></head>\n<body>\n  <h1>Hello, HTML!</h1>\n  <p>This is a paragraph.</p>\n  <p>HTML structures <strong>web pages</strong>.</p>\n</body>\n</html>' },
            { type: 'multiple-choice', question: 'What does HTML stand for?',
              options: ['Hyper Text Markup Language','High Tech Modern Language','Home Tool Markup Language','Hyperlink Text Method Language'],
              correctAnswer: 0, hint: 'Hyper Text Markup Language.' },
            { type: 'code-writing', question: 'Create a basic HTML page with a heading "Welcome to HTML".',
              language: 'html', starterCode: '<!DOCTYPE html>\n<html>\n<head><title>My Page</title></head>\n<body>\n  <!-- Add your heading here -->\n</body>\n</html>',
              checkFunction: (code) => code.includes('<h1>') || code.includes('<h2>'),
              hint: 'Add <h1>Welcome to HTML</h1> inside the body.' },
          ]
        },
        {
          id: 'html-headings', title: 'Headings & Paragraphs', description: 'h1-h6, p, strong, em',
          exercises: [
            { type: 'read-and-run', question: 'Headings and paragraphs are the most common HTML elements. Run this!',
              explanation: 'h1 is the biggest heading, h6 the smallest. `<strong>` makes text bold (important), `<em>` makes it italic (emphasis).',
              language: 'html',
              starterCode: '<h1>Main Title</h1>\n<h2>Section Title</h2>\n<h3>Subsection</h3>\n<p>This is a regular paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>\n<p>You can also use <b>b</b> and <i>i</i> tags, but strong and em are preferred.</p>' },
            { type: 'code-writing', question: 'Create an h1 "My Blog" and a paragraph with some text.',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<h1>') && code.includes('<p>'),
              hint: '<h1>My Blog</h1>\n<p>Welcome to my blog!</p>' },
            { type: 'code-writing', question: 'Write a paragraph where one word is bold and one is italic.',
              language: 'html', starterCode: '',
              checkFunction: (code) => (code.includes('<strong>') || code.includes('<b>')) && (code.includes('<em>') || code.includes('<i>')),
              hint: '<p>This is <strong>bold</strong> and <em>italic</em>.</p>' },
          ]
        },
        {
          id: 'html-links', title: 'Links & Images', description: 'a href and img src',
          exercises: [
            { type: 'read-and-run', question: 'Links and images are essential HTML elements. Run this!',
              explanation: '`<a href="url">text</a>` creates a link. `<img src="url" alt="description">` embeds an image. The `alt` attribute is important for accessibility.',
              language: 'html',
              starterCode: '<a href="https://example.com">Visit Example.com</a>\n<br>\n<a href="https://example.com" target="_blank">Open in new tab</a>\n<br><br>\n<img src="https://via.placeholder.com/200x100" alt="A placeholder image">' },
            { type: 'code-writing', question: 'Create a link to https://example.com with text "Click here".',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<a') && code.includes('href') && code.includes('example.com'),
              hint: '<a href="https://example.com">Click here</a>' },
            { type: 'code-writing', question: 'Add an image with src="photo.jpg" and alt="A photo".',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<img') && code.includes('alt='),
              hint: '<img src="photo.jpg" alt="A photo">' },
          ]
        },
        {
          id: 'html-lists', title: 'Lists', description: 'ul, ol, and li',
          exercises: [
            { type: 'read-and-run', question: 'HTML has two types of lists. Run this!',
              explanation: '`<ul>` is an unordered list (bullets). `<ol>` is an ordered list (numbers). Both use `<li>` for items.',
              language: 'html',
              starterCode: '<h3>Shopping List (unordered)</h3>\n<ul>\n  <li>Apples</li>\n  <li>Bananas</li>\n  <li>Mangoes</li>\n</ul>\n\n<h3>Steps (ordered)</h3>\n<ol>\n  <li>Open the editor</li>\n  <li>Write HTML</li>\n  <li>See the result</li>\n</ol>' },
            { type: 'code-writing', question: 'Create an unordered list with 3 of your favorite foods.',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<ul>') && (code.match(/<li>/g) || []).length >= 3,
              hint: '<ul>\n  <li>Pizza</li>\n  <li>Sushi</li>\n  <li>Tacos</li>\n</ul>' },
          ]
        },
        {
          id: 'html-forms', title: 'Forms', description: 'form, input, button',
          exercises: [
            { type: 'read-and-run', question: 'Forms collect user input. Run this!',
              explanation: 'Forms use `<input>` for text fields, `<button>` for submission. The `type` attribute changes the input behavior.',
              language: 'html',
              starterCode: '<form>\n  <label for="name">Name:</label>\n  <input type="text" id="name" placeholder="Enter your name"><br><br>\n  \n  <label for="email">Email:</label>\n  <input type="email" id="email" placeholder="Enter your email"><br><br>\n  \n  <label>\n    <input type="checkbox"> I agree to the terms\n  </label><br><br>\n  \n  <button type="submit">Submit</button>\n</form>' },
            { type: 'code-writing', question: 'Create a form with a text input and a submit button.',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<form>') && code.includes('<input') && code.includes('submit'),
              hint: '<form>\n  <input type="text" placeholder="Your name">\n  <button type="submit">Submit</button>\n</form>' },
          ]
        },
        {
          id: 'html-semantic', title: 'Semantic HTML', description: 'header, nav, main, footer',
          exercises: [
            { type: 'read-and-run', question: 'Semantic HTML gives meaning to your structure. Run this!',
              explanation: 'Semantic tags like `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` tell browsers and screen readers what each section is for.',
              language: 'html',
              starterCode: '<header>\n  <h1>My Website</h1>\n  <nav>\n    <a href="#">Home</a> |\n    <a href="#">About</a> |\n    <a href="#">Contact</a>\n  </nav>\n</header>\n\n<main>\n  <article>\n    <h2>My First Post</h2>\n    <p>This is the article content.</p>\n  </article>\n</main>\n\n<footer>\n  <p>&copy; 2024 My Website</p>\n</footer>' },
            { type: 'code-writing', question: 'Create a page structure with header, main, and footer.',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<header>') && code.includes('<main>') && code.includes('<footer>'),
              hint: '<header>Header</header>\n<main>Main content</main>\n<footer>Footer</footer>' },
          ]
        },
      ]
    },
    {
      id: 'html-intermediate',
      name: 'Intermediate HTML',
      lessons: [
        {
          id: 'html-tables', title: 'Tables', description: 'table, tr, th, td',
          exercises: [
            { type: 'read-and-run', question: 'HTML tables display data in rows and columns. Run this!',
              explanation: '`<table>` wraps everything. `<tr>` is a row. `<th>` is a header cell. `<td>` is a data cell.',
              language: 'html',
              starterCode: '<table border="1" style="border-collapse:collapse;padding:8px;">\n  <tr>\n    <th>Name</th>\n    <th>Age</th>\n    <th>City</th>\n  </tr>\n  <tr>\n    <td>Alice</td>\n    <td>30</td>\n    <td>New York</td>\n  </tr>\n  <tr>\n    <td>Bob</td>\n    <td>25</td>\n    <td>London</td>\n  </tr>\n</table>' },
            { type: 'code-writing', question: 'Create a 2-column table with headers "Name" and "Score", and 2 data rows.',
              language: 'html', starterCode: '',
              checkFunction: (code) => code.includes('<table>') && code.includes('<th>') && (code.match(/<tr>/g) || []).length >= 3,
              hint: '<table><tr><th>Name</th><th>Score</th></tr><tr><td>Alice</td><td>95</td></tr></table>' },
          ]
        },
        {
          id: 'html-meta', title: 'Meta Tags & SEO', description: 'Head metadata',
          exercises: [
            { type: 'read-and-run', question: 'Meta tags go in the head and affect SEO and display. Run this!',
              explanation: 'Meta tags provide metadata about the page. The viewport meta tag is essential for mobile responsiveness.',
              language: 'html',
              starterCode: '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="A page about HTML meta tags">\n  <meta name="author" content="Your Name">\n  <title>Meta Tags Example</title>\n</head>\n<body>\n  <h1>Check the page source to see the meta tags!</h1>\n</body>\n</html>' },
            { type: 'code-writing', question: 'Add a viewport meta tag and a description meta tag to a basic HTML page.',
              language: 'html', starterCode: '<!DOCTYPE html>\n<html>\n<head>\n  <!-- Add meta tags here -->\n  <title>My Page</title>\n</head>\n<body><h1>Hello</h1></body>\n</html>',
              checkFunction: (code) => code.includes('viewport') && code.includes('description'),
              hint: '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<meta name="description" content="My page">' },
          ]
        },
      ]
    },
  ]
};
