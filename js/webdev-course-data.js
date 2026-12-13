// Auto-generated curriculum data for WEB DEVELOPMENT: ZERO TO ADVANCED
window.WEBDEV_COURSE_MODULES = [
  {
    "id": "webdev-01",
    "number": 1,
    "moduleName": "MODULE 1: Web Foundations & Semantic HTML5",
    "title": "1. How the Web Works: HTTP, DNS, Browsers & Client-Server Architecture",
    "duration": "20:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Trace what happens from typing a URL to rendering pixels in the browser",
      "Understand DNS resolution, TCP/TLS handshakes, and HTTP request/response cycles",
      "Distinguish client-side rendering from server-side responses and status codes"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 05:00",
        "topic": "DNS Lookup & IP Routing"
      },
      {
        "time": "05:00 – 10:00",
        "topic": "HTTP Methods (GET, POST, PUT, DELETE) & Status Codes"
      },
      {
        "time": "10:00 – 15:00",
        "topic": "Browser Parsing: HTML, CSS, JS & the Critical Rendering Path"
      },
      {
        "time": "15:00 – 20:00",
        "topic": "DevTools Network Tab Demo + Recap & Assignment"
      }
    ],
    "practicalDemo": "fetch('https://api.example.com/courses')\n  .then(res => console.log(res.status, res.headers.get('content-type')));\n// 200 OK -> application/json",
    "keyTakeaways": [
      "Browsers resolve domain names via DNS, open a connection, and exchange HTTP messages with servers.",
      "HTTP status codes (2xx, 3xx, 4xx, 5xx) tell the client whether a request succeeded, redirected, or failed."
    ],
    "assignment": "Open Browser DevTools > Network tab on any website and inspect the status code, method, and response headers of the main document request.",
    "questions": [
      {
        "q": "What is the primary role of DNS when you enter a URL in a browser?",
        "options": [
          "Translating a human-readable domain name into an IP address",
          "Compiling CSS into JavaScript",
          "Encrypting localStorage data",
          "Rendering SVG icons"
        ],
        "answer": 0
      },
      {
        "q": "Which HTTP status code range indicates a client-side request error such as 404 Not Found?",
        "options": [
          "200–299",
          "300–399",
          "400–499",
          "500–599"
        ],
        "answer": 2
      },
      {
        "q": "In client-server architecture, which HTTP method is typically used to retrieve data without modifying server state?",
        "options": [
          "POST",
          "GET",
          "DELETE",
          "PATCH"
        ],
        "answer": 1
      },
      {
        "q": "What is the primary focus of Lesson 1: 'How the Web Works: HTTP, DNS, Browsers & Client-Server Architecture'?",
        "options": [
          "Legacy floppy-disk formatting",
          "How the Web Works: HTTP, DNS, Browsers & Client-Server Architecture",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'How the Web Works: HTTP, DNS, Browsers & Client-Server Architecture'?",
        "options": [
          "Browsers resolve domain names via DNS, open a connection, and exchange HTTP messages with servers.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 1 important when building modern web applications?",
        "options": [
          "HTTP status codes (2xx, 3xx, 4xx, 5xx) tell the client whether a request succeeded, redirected, or failed.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-02",
    "number": 2,
    "moduleName": "MODULE 1: Web Foundations & Semantic HTML5",
    "title": "2. Semantic HTML5 Structure, Landmarks & Document Semantics",
    "duration": "22:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Structure web pages using semantic HTML5 elements instead of generic divs",
      "Use landmark tags like <header>, <nav>, <main>, <article>, <section>, and <footer>",
      "Understand how semantic markup improves accessibility and search indexing"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 05:00",
        "topic": "Document Outline: <!DOCTYPE html>, <head>, and <body>"
      },
      {
        "time": "05:00 – 11:00",
        "topic": "Semantic Landmarks (<header>, <nav>, <main>, <footer>)"
      },
      {
        "time": "11:00 – 16:00",
        "topic": "Heading Hierarchy (h1–h6), Lists, Figures & Tables"
      },
      {
        "time": "16:00 – 22:00",
        "topic": "Refactoring a Div-Soup Page + Recap & Assignment"
      }
    ],
    "practicalDemo": "<main>\n  <article>\n    <h1>Web Foundations</h1>\n    <p>Semantic tags give meaning to content.</p>\n  </article>\n</main>",
    "keyTakeaways": [
      "Semantic HTML communicates document structure to browsers, screen readers, and search engines.",
      "Use one clear <h1> per page or main section and avoid skipping heading levels."
    ],
    "assignment": "Build a clean blog post page using <header>, <nav>, <main>, <article>, <aside>, and <footer> without using <div> for layout landmarks.",
    "questions": [
      {
        "q": "Why should you prefer <nav>, <main>, and <article> over generic <div> tags?",
        "options": [
          "They provide built-in structural meaning for screen readers and search engines",
          "They automatically load React",
          "They disable CSS inheritance",
          "They bypass HTTPS"
        ],
        "answer": 0
      },
      {
        "q": "Which HTML5 element represents the dominant, unique content of the <body>?",
        "options": [
          "<aside>",
          "<main>",
          "<footer>",
          "<span>"
        ],
        "answer": 1
      },
      {
        "q": "How many <h1> elements are generally recommended as the primary page title?",
        "options": [
          "Zero",
          "One clear primary <h1>",
          "At least five",
          "One per paragraph"
        ],
        "answer": 1
      },
      {
        "q": "What is the primary focus of Lesson 2: 'Semantic HTML5 Structure, Landmarks & Document Semantics'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Semantic HTML5 Structure, Landmarks & Document Semantics",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Semantic HTML5 Structure, Landmarks & Document Semantics'?",
        "options": [
          "Semantic HTML communicates document structure to browsers, screen readers, and search engines.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 2 important when building modern web applications?",
        "options": [
          "Use one clear <h1> per page or main section and avoid skipping heading levels.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-03",
    "number": 3,
    "moduleName": "MODULE 1: Web Foundations & Semantic HTML5",
    "title": "3. Forms, Validation Attributes & Accessible Inputs",
    "duration": "24:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Build structured HTML forms with proper <label> associations",
      "Use native HTML5 input types (email, url, number, date) and validation attributes",
      "Handle form submission cleanly and provide helpful validation feedback"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Form Elements, Labels, Fieldsets & Legends"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Input Types & Native Validation (required, pattern, minlength)"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Accessible Error Messages & Focus Management"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Building a Registration Form + Recap & Assignment"
      }
    ],
    "practicalDemo": "<form>\n  <label for=\"email\">Email</label>\n  <input id=\"email\" type=\"email\" required autocomplete=\"email\">\n  <button type=\"submit\">Register</button>\n</form>",
    "keyTakeaways": [
      "Every form control must have an explicit <label for=\"...\"> or wrapping label for usability and screen readers.",
      "Client-side HTML5 validation improves UX, while server-side validation remains mandatory for security."
    ],
    "assignment": "Create a contact form with name, email, topic select, and message fields using native HTML5 validation and accessible labels.",
    "questions": [
      {
        "q": "How do you explicitly associate a <label> with an <input> element?",
        "options": [
          "Match the label's 'for' attribute to the input's 'id' attribute",
          "Use the same CSS class on both",
          "Place them in separate forms",
          "Set type='label' on the input"
        ],
        "answer": 0
      },
      {
        "q": "Which attribute prevents a form from submitting when an input is empty?",
        "options": [
          "placeholder",
          "required",
          "readonly",
          "tabindex"
        ],
        "answer": 1
      },
      {
        "q": "Why is server-side validation still necessary even when HTML5 validation is used?",
        "options": [
          "Client-side checks can be bypassed using DevTools or direct HTTP requests",
          "HTML5 validation only works in Firefox",
          "CSS disables required attributes",
          "Servers cannot read JSON"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 3: 'Forms, Validation Attributes & Accessible Inputs'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Forms, Validation Attributes & Accessible Inputs",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Forms, Validation Attributes & Accessible Inputs'?",
        "options": [
          "Every form control must have an explicit <label for=\"...\"> or wrapping label for usability and screen readers.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 3 important when building modern web applications?",
        "options": [
          "Client-side HTML5 validation improves UX, while server-side validation remains mandatory for security.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-04",
    "number": 4,
    "moduleName": "MODULE 1: Web Foundations & Semantic HTML5",
    "title": "4. Web Accessibility (a11y), ARIA Roles & SEO Fundamentals",
    "duration": "23:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Apply WCAG principles: Perceivable, Operable, Understandable, Robust",
      "Use keyboard navigation, focus indicators, alt text, and ARIA attributes properly",
      "Optimize metadata, Open Graph tags, and structured content for SEO"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Why Accessibility Matters & Keyboard-First Testing"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Alt Text, Color Contrast & Focus States"
      },
      {
        "time": "12:00 – 17:00",
        "topic": "When to Use ARIA (and the First Rule of ARIA)"
      },
      {
        "time": "17:00 – 23:00",
        "topic": "SEO Meta Tags & Lighthouse Audit Demo"
      }
    ],
    "practicalDemo": "<button type=\"button\" aria-expanded=\"false\" aria-controls=\"faq-1\">\n  Show Answer\n</button>",
    "keyTakeaways": [
      "Native HTML elements (<button>, <a>, <input>) already include keyboard and screen-reader behavior.",
      "Always provide descriptive alt attributes on informative images and maintain sufficient color contrast."
    ],
    "assignment": "Audit an existing webpage using keyboard-only navigation (Tab, Enter, Escape) and fix any missing alt text or focus outlines.",
    "questions": [
      {
        "q": "What is the First Rule of ARIA?",
        "options": [
          "Use native HTML elements instead of ARIA whenever possible",
          "Add role='button' to every div",
          "Remove all alt attributes",
          "Disable keyboard focus outlines"
        ],
        "answer": 0
      },
      {
        "q": "What should the alt attribute contain for a purely decorative image?",
        "options": [
          "A 50-word essay",
          "An empty string alt=\"\"",
          "The file size in bytes",
          "The CSS class name"
        ],
        "answer": 1
      },
      {
        "q": "Which keyboard key is primarily used to move focus forward between interactive elements?",
        "options": [
          "Tab",
          "Caps Lock",
          "Shift+F12",
          "Scroll Lock"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 4: 'Web Accessibility (a11y), ARIA Roles & SEO Fundamentals'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Web Accessibility (a11y), ARIA Roles & SEO Fundamentals",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Web Accessibility (a11y), ARIA Roles & SEO Fundamentals'?",
        "options": [
          "Native HTML elements (<button>, <a>, <input>) already include keyboard and screen-reader behavior.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 4 important when building modern web applications?",
        "options": [
          "Always provide descriptive alt attributes on informative images and maintain sufficient color contrast.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-05",
    "number": 5,
    "moduleName": "MODULE 2: Modern CSS3, Layouts & Responsive Design",
    "title": "5. CSS Box Model, Specificity, Cascade & Custom Properties",
    "duration": "24:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Master content, padding, border, margin, and box-sizing: border-box",
      "Calculate CSS specificity and understand how the cascade resolves conflicts",
      "Create maintainable themes using CSS custom properties (--variables)"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "The Box Model & box-sizing: border-box"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Cascade, Inheritance & Specificity Calculation"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "CSS Custom Properties (:root variables) & Units (rem, em, %)"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "Themeable Card Component Demo + Recap & Assignment"
      }
    ],
    "practicalDemo": ":root { --brand: #10b981; }\n*, *::before, *::after { box-sizing: border-box; }\n.card { padding: 1.5rem; border: 1px solid var(--brand); }",
    "keyTakeaways": [
      "Setting box-sizing: border-box makes element widths predictable by including padding and border.",
      "CSS custom properties allow dynamic theming and reduce duplicated color/spacing values."
    ],
    "assignment": "Create a reusable card component styled with :root CSS variables and rem units.",
    "questions": [
      {
        "q": "What does setting box-sizing: border-box do?",
        "options": [
          "Includes padding and border inside the element's declared width and height",
          "Removes all margins",
          "Centers text vertically",
          "Disables flexbox"
        ],
        "answer": 0
      },
      {
        "q": "Which selector has the highest CSS specificity?",
        "options": [
          "An ID selector (#header)",
          "A class selector (.card)",
          "An element selector (div)",
          "The universal selector (*)"
        ],
        "answer": 0
      },
      {
        "q": "Where are global CSS custom properties typically declared?",
        "options": [
          "Inside :root",
          "Inside <script>",
          "Inside alt attributes",
          "Inside package.json"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 5: 'CSS Box Model, Specificity, Cascade & Custom Properties'?",
        "options": [
          "Legacy floppy-disk formatting",
          "CSS Box Model, Specificity, Cascade & Custom Properties",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'CSS Box Model, Specificity, Cascade & Custom Properties'?",
        "options": [
          "Setting box-sizing: border-box makes element widths predictable by including padding and border.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 5 important when building modern web applications?",
        "options": [
          "CSS custom properties allow dynamic theming and reduce duplicated color/spacing values.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-06",
    "number": 6,
    "moduleName": "MODULE 2: Modern CSS3, Layouts & Responsive Design",
    "title": "6. Flexbox Mastery: Alignment, Wrapping & Component Layouts",
    "duration": "25:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand the main axis and cross axis in CSS Flexbox",
      "Align and distribute items using justify-content, align-items, and gap",
      "Build responsive navbars, toolbars, and equal-height card rows"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Flex Container vs. Flex Items & Flex Direction"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "justify-content, align-items & gap"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "flex-wrap, flex-grow, flex-shrink & flex-basis"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Responsive Navbar Build + Recap & Assignment"
      }
    ],
    "practicalDemo": ".navbar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}",
    "keyTakeaways": [
      "Flexbox excels at one-dimensional layouts (either a row or a column).",
      "Use the gap property for clean spacing between flex items instead of fragile margins."
    ],
    "assignment": "Build a responsive navigation bar with a logo on the left, links in the center, and a CTA button on the right using Flexbox.",
    "questions": [
      {
        "q": "Which CSS property aligns flex items along the main axis?",
        "options": [
          "justify-content",
          "align-items",
          "z-index",
          "box-sizing"
        ],
        "answer": 0
      },
      {
        "q": "What happens when flex-direction is changed from row to column?",
        "options": [
          "The main axis becomes vertical and the cross axis becomes horizontal",
          "All items become hidden",
          "Grid template areas activate",
          "Margins double"
        ],
        "answer": 0
      },
      {
        "q": "Which property allows flex items to wrap onto multiple lines when space runs out?",
        "options": [
          "flex-wrap: wrap",
          "overflow: hidden",
          "position: sticky",
          "display: inline"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 6: 'Flexbox Mastery: Alignment, Wrapping & Component Layouts'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Flexbox Mastery: Alignment, Wrapping & Component Layouts",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Flexbox Mastery: Alignment, Wrapping & Component Layouts'?",
        "options": [
          "Flexbox excels at one-dimensional layouts (either a row or a column).",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 6 important when building modern web applications?",
        "options": [
          "Use the gap property for clean spacing between flex items instead of fragile margins.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-07",
    "number": 7,
    "moduleName": "MODULE 2: Modern CSS3, Layouts & Responsive Design",
    "title": "7. CSS Grid Systems: 2D Page Architecture & Named Areas",
    "duration": "26:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Design two-dimensional layouts with rows and columns simultaneously",
      "Use repeat(), minmax(), auto-fit, and fr units for fluid grids",
      "Structure full-page dashboards using grid-template-areas"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Grid Tracks, fr Units & repeat()"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "Responsive Auto-Fit Grids with minmax()"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "Named Grid Areas for Page Layouts"
      },
      {
        "time": "19:00 – 26:00",
        "topic": "Dashboard Grid Demo + Recap & Assignment"
      }
    ],
    "practicalDemo": ".courses-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.25rem;\n}",
    "keyTakeaways": [
      "CSS Grid is ideal for two-dimensional page and card-grid architectures.",
      "repeat(auto-fit, minmax(280px, 1fr)) creates responsive grids without extra media queries."
    ],
    "assignment": "Create a 3-column course catalog grid that automatically collapses to 2 columns on tablets and 1 column on mobile.",
    "questions": [
      {
        "q": "What does the 'fr' unit represent in CSS Grid?",
        "options": [
          "A fraction of the available free space in the grid container",
          "Fixed pixel ratio",
          "Font relative height",
          "Frame rate"
        ],
        "answer": 0
      },
      {
        "q": "Which CSS Grid pattern creates responsive columns that wrap automatically based on minimum width?",
        "options": [
          "repeat(auto-fit, minmax(280px, 1fr))",
          "float: left",
          "position: absolute",
          "text-align: center"
        ],
        "answer": 0
      },
      {
        "q": "When should you choose CSS Grid over Flexbox?",
        "options": [
          "When you need two-dimensional control over both rows and columns at once",
          "When styling inline bold text",
          "When changing font-family",
          "Never"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 7: 'CSS Grid Systems: 2D Page Architecture & Named Areas'?",
        "options": [
          "Legacy floppy-disk formatting",
          "CSS Grid Systems: 2D Page Architecture & Named Areas",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'CSS Grid Systems: 2D Page Architecture & Named Areas'?",
        "options": [
          "CSS Grid is ideal for two-dimensional page and card-grid architectures.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 7 important when building modern web applications?",
        "options": [
          "repeat(auto-fit, minmax(280px, 1fr)) creates responsive grids without extra media queries.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-08",
    "number": 8,
    "moduleName": "MODULE 2: Modern CSS3, Layouts & Responsive Design",
    "title": "8. Responsive Design, Media Queries, Fluid Typography & Animations",
    "duration": "25:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Implement mobile-first breakpoints using @media (min-width: ...)",
      "Use clamp() for fluid typography and spacing across screen sizes",
      "Add smooth, accessible transitions and respect prefers-reduced-motion"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Viewport Meta Tag & Mobile-First Media Queries"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Fluid Typography with clamp() & Container Queries"
      },
      {
        "time": "12:00 – 19:00",
        "topic": "CSS Transitions, @keyframes & GPU-Friendly Properties"
      },
      {
        "time": "19:00 – 25:00",
        "topic": "Accessible Motion (prefers-reduced-motion) + Assignment"
      }
    ],
    "practicalDemo": "h1 { font-size: clamp(1.75rem, 3vw, 2.75rem); }\n@media (prefers-reduced-motion: reduce) {\n  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }\n}",
    "keyTakeaways": [
      "Mobile-first CSS starts with base mobile styles and enhances for larger viewports with min-width.",
      "Animate transform and opacity for smooth 60fps performance and honor prefers-reduced-motion."
    ],
    "assignment": "Make a landing page section responsive across mobile, tablet, and desktop with clamp() headings and subtle hover transitions.",
    "questions": [
      {
        "q": "Which HTML tag is required in <head> for responsive media queries to work properly on mobile devices?",
        "options": [
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
          "<meta charset=\"ascii\">",
          "<link rel=\"icon\">",
          "<base href=\"/\">"
        ],
        "answer": 0
      },
      {
        "q": "Which CSS properties are cheapest for the browser to animate smoothly?",
        "options": [
          "transform and opacity",
          "width and top",
          "margin and border-width",
          "font-size and height"
        ],
        "answer": 0
      },
      {
        "q": "What does the clamp(1rem, 2.5vw, 2rem) function do?",
        "options": [
          "Scales a value fluidly between a minimum of 1rem and maximum of 2rem",
          "Locks the font to 2.5px",
          "Hides overflow text",
          "Adds a drop shadow"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 8: 'Responsive Design, Media Queries, Fluid Typography & Animations'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Responsive Design, Media Queries, Fluid Typography & Animations",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Responsive Design, Media Queries, Fluid Typography & Animations'?",
        "options": [
          "Mobile-first CSS starts with base mobile styles and enhances for larger viewports with min-width.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 8 important when building modern web applications?",
        "options": [
          "Animate transform and opacity for smooth 60fps performance and honor prefers-reduced-motion.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-09",
    "number": 9,
    "moduleName": "MODULE 3: JavaScript Fundamentals & DOM Manipulation",
    "title": "9. Modern JavaScript (ES6+): Variables, Scope, Functions & Closures",
    "duration": "26:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Use const and let properly and understand block scope vs. function scope",
      "Write arrow functions, default parameters, and template literals",
      "Understand lexical closures and how functions retain access to outer state"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "const, let, Temporal Dead Zone & Data Types"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "Functions, Arrow Syntax & Lexical this"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "Closures & Private State Patterns"
      },
      {
        "time": "19:00 – 26:00",
        "topic": "Counter Closure Demo + Recap & Assignment"
      }
    ],
    "practicalDemo": "const createCounter = (start = 0) => {\n  let count = start;\n  return () => ++count;\n};\nconst next = createCounter(10); // next() -> 11",
    "keyTakeaways": [
      "Default to const for bindings that are not reassigned, and use let when reassignment is needed.",
      "Closures let inner functions remember variables from their outer lexical scope."
    ],
    "assignment": "Write a closure-based score tracker function in JavaScript that supports increment, reset, and getScore methods.",
    "questions": [
      {
        "q": "What is the difference between const and let in ES6+?",
        "options": [
          "const cannot be reassigned after initialization, while let can",
          "const makes objects deeply immutable forever",
          "let is globally scoped only",
          "There is no difference"
        ],
        "answer": 0
      },
      {
        "q": "What is a closure in JavaScript?",
        "options": [
          "A function bundled with references to its surrounding lexical environment",
          "A CSS border property",
          "A closing HTML tag",
          "A network timeout"
        ],
        "answer": 0
      },
      {
        "q": "Which syntax creates a template literal allowing embedded expressions?",
        "options": [
          "Backticks (`Hello ${name}`)",
          "Single quotes ('Hello ${name}')",
          "Double quotes (\"Hello ${name}\")",
          "Square brackets"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 9: 'Modern JavaScript (ES6+): Variables, Scope, Functions & Closures'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Modern JavaScript (ES6+): Variables, Scope, Functions & Closures",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Modern JavaScript (ES6+): Variables, Scope, Functions & Closures'?",
        "options": [
          "Default to const for bindings that are not reassigned, and use let when reassignment is needed.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 9 important when building modern web applications?",
        "options": [
          "Closures let inner functions remember variables from their outer lexical scope.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-10",
    "number": 10,
    "moduleName": "MODULE 3: JavaScript Fundamentals & DOM Manipulation",
    "title": "10. Arrays, Objects, Destructuring & Functional Methods",
    "duration": "25:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Transform and query arrays cleanly with map, filter, reduce, and find",
      "Extract properties and elements using object and array destructuring",
      "Copy and merge data immutably using spread (...) and rest syntax"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Object & Array Destructuring + Spread/Rest"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "map(), filter(), find(), some() & every()"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "reduce() for Aggregation & Grouping"
      },
      {
        "time": "19:00 – 25:00",
        "topic": "Filtering a Course Catalog Demo + Assignment"
      }
    ],
    "practicalDemo": "const completed = courses\n  .filter(({ completedModules, totalModules }) => completedModules >= totalModules)\n  .map(c => c.title);",
    "keyTakeaways": [
      "map, filter, and reduce return new values without mutating the original array.",
      "Destructuring and spread syntax make state updates concise and readable."
    ],
    "assignment": "Given an array of course objects, use filter and reduce to compute the average completion percentage of active courses.",
    "questions": [
      {
        "q": "Which array method creates a new array containing only elements that pass a test?",
        "options": [
          "filter()",
          "forEach()",
          "push()",
          "splice()"
        ],
        "answer": 0
      },
      {
        "q": "What does the spread operator (...) do in const copy = [...items]?",
        "options": [
          "Creates a shallow copy of the items array",
          "Deletes all items",
          "Sorts items alphabetically",
          "Converts items to a string"
        ],
        "answer": 0
      },
      {
        "q": "Which method is best suited for accumulating an array of numbers into a single total?",
        "options": [
          "reduce()",
          "find()",
          "includes()",
          "join()"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 10: 'Arrays, Objects, Destructuring & Functional Methods'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Arrays, Objects, Destructuring & Functional Methods",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Arrays, Objects, Destructuring & Functional Methods'?",
        "options": [
          "map, filter, and reduce return new values without mutating the original array.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 10 important when building modern web applications?",
        "options": [
          "Destructuring and spread syntax make state updates concise and readable.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-11",
    "number": 11,
    "moduleName": "MODULE 3: JavaScript Fundamentals & DOM Manipulation",
    "title": "11. DOM Selection, Event Delegation & Dynamic UI Updates",
    "duration": "26:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Query and update DOM elements safely using querySelector and textContent",
      "Attach event listeners efficiently using event delegation on parent containers",
      "Prevent XSS when rendering dynamic user data in the DOM"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "DOM Tree, querySelector & classList"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "Event Bubbling & Event Delegation Pattern"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "textContent vs. innerHTML & Escaping User Input"
      },
      {
        "time": "19:00 – 26:00",
        "topic": "Interactive Filterable List Demo + Assignment"
      }
    ],
    "practicalDemo": "listEl.addEventListener('click', (e) => {\n  const btn = e.target.closest('[data-item-id]');\n  if (!btn) return;\n  handleSelect(btn.dataset.itemId);\n});",
    "keyTakeaways": [
      "Event delegation attaches a single listener to a parent element instead of dozens of child listeners.",
      "Prefer textContent (or escaped HTML) over raw innerHTML for untrusted user strings."
    ],
    "assignment": "Build an interactive to-do list using event delegation to toggle and delete items dynamically.",
    "questions": [
      {
        "q": "Why is event delegation useful for dynamic lists?",
        "options": [
          "One listener on a parent handles clicks for current and future child elements",
          "It disables event bubbling",
          "It replaces CSS",
          "It prevents page reloads automatically"
        ],
        "answer": 0
      },
      {
        "q": "Why should you prefer textContent over innerHTML when inserting user-supplied text?",
        "options": [
          "textContent treats input as plain text and prevents HTML/script injection (XSS)",
          "innerHTML only works in Chrome",
          "textContent executes JavaScript faster",
          "innerHTML cannot render paragraphs"
        ],
        "answer": 0
      },
      {
        "q": "Which method finds the nearest ancestor matching a CSS selector?",
        "options": [
          "element.closest()",
          "element.parentAll()",
          "document.findUp()",
          "window.matchMedia()"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 11: 'DOM Selection, Event Delegation & Dynamic UI Updates'?",
        "options": [
          "Legacy floppy-disk formatting",
          "DOM Selection, Event Delegation & Dynamic UI Updates",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'DOM Selection, Event Delegation & Dynamic UI Updates'?",
        "options": [
          "Event delegation attaches a single listener to a parent element instead of dozens of child listeners.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 11 important when building modern web applications?",
        "options": [
          "Prefer textContent (or escaped HTML) over raw innerHTML for untrusted user strings.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-12",
    "number": 12,
    "moduleName": "MODULE 3: JavaScript Fundamentals & DOM Manipulation",
    "title": "12. Browser Storage (localStorage, sessionStorage) & Client-Side State",
    "duration": "22:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Persist structured JSON data in localStorage and sessionStorage",
      "Compare localStorage, sessionStorage, and cookies for different use cases",
      "Handle JSON parse errors and storage quota exceptions gracefully"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 05:00",
        "topic": "localStorage vs. sessionStorage vs. Cookies"
      },
      {
        "time": "05:00 – 11:00",
        "topic": "Serializing State with JSON.stringify & JSON.parse"
      },
      {
        "time": "11:00 – 17:00",
        "topic": "Defensive Try/Catch & Schema Versioning"
      },
      {
        "time": "17:00 – 22:00",
        "topic": "Persisting Course Progress Demo + Assignment"
      }
    ],
    "practicalDemo": "localStorage.setItem('edunova_prefs', JSON.stringify({ theme: 'emerald' }));\nconst prefs = JSON.parse(localStorage.getItem('edunova_prefs') || '{}');",
    "keyTakeaways": [
      "Web Storage only stores strings, so objects must be serialized with JSON.stringify.",
      "Never store sensitive secrets or unencrypted passwords in localStorage."
    ],
    "assignment": "Add persistent dark/light theme or filter state to a web page using localStorage with safe JSON parsing.",
    "questions": [
      {
        "q": "How long does data stored in localStorage persist?",
        "options": [
          "Across browser restarts until explicitly cleared",
          "Only until the tab is closed",
          "For 5 seconds",
          "Only during a single function call"
        ],
        "answer": 0
      },
      {
        "q": "What must you do before storing a JavaScript object in localStorage?",
        "options": [
          "Convert it to a string with JSON.stringify()",
          "Compile it with TypeScript",
          "Upload it to DNS",
          "Wrap it in a <style> tag"
        ],
        "answer": 0
      },
      {
        "q": "What should never be stored in client-side localStorage?",
        "options": [
          "Private API secrets or raw user passwords",
          "User UI theme preference",
          "Non-sensitive filter state",
          "Draft search text"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 12: 'Browser Storage (localStorage, sessionStorage) & Client-Side State'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Browser Storage (localStorage, sessionStorage) & Client-Side State",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Browser Storage (localStorage, sessionStorage) & Client-Side State'?",
        "options": [
          "Web Storage only stores strings, so objects must be serialized with JSON.stringify.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 12 important when building modern web applications?",
        "options": [
          "Never store sensitive secrets or unencrypted passwords in localStorage.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-13",
    "number": 13,
    "moduleName": "MODULE 4: Asynchronous JavaScript, APIs & TypeScript",
    "title": "13. Asynchronous JS: Event Loop, Promises & async/await",
    "duration": "27:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Understand how the call stack, task queue, and microtask queue work",
      "Create, chain, and combine Promises with Promise.all and Promise.allSettled",
      "Write readable async/await code with proper try/catch error handling"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Single-Threaded JS & The Event Loop"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "Promises: Pending, Fulfilled, Rejected"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "async/await, try/catch & Parallel Execution (Promise.all)"
      },
      {
        "time": "21:00 – 27:00",
        "topic": "Concurrent Data Loader Demo + Assignment"
      }
    ],
    "practicalDemo": "async function loadDashboard() {\n  try {\n    const [user, courses] = await Promise.all([fetchUser(), fetchCourses()]);\n    return { user, courses };\n  } catch (err) { console.error(err); }\n}",
    "keyTakeaways": [
      "async/await is syntactic sugar over Promises that makes asynchronous flow easier to read.",
      "Use Promise.all when independent async operations can run concurrently instead of sequentially."
    ],
    "assignment": "Write an async function that fetches two independent resources in parallel with Promise.all and handles failures gracefully.",
    "questions": [
      {
        "q": "What does an async function always return?",
        "options": [
          "A Promise",
          "A synchronous string",
          "An HTML element",
          "Undefined"
        ],
        "answer": 0
      },
      {
        "q": "Which Promise helper runs multiple promises in parallel and rejects if any single one rejects?",
        "options": [
          "Promise.all()",
          "Promise.resolve()",
          "Promise.delay()",
          "Promise.sync()"
        ],
        "answer": 0
      },
      {
        "q": "How do you handle rejected promises inside an async function?",
        "options": [
          "Wrap the await expression in a try / catch block",
          "Use a CSS media query",
          "Call console.clear()",
          "Reload the page"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 13: 'Asynchronous JS: Event Loop, Promises & async/await'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Asynchronous JS: Event Loop, Promises & async/await",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Asynchronous JS: Event Loop, Promises & async/await'?",
        "options": [
          "async/await is syntactic sugar over Promises that makes asynchronous flow easier to read.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 13 important when building modern web applications?",
        "options": [
          "Use Promise.all when independent async operations can run concurrently instead of sequentially.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-14",
    "number": 14,
    "moduleName": "MODULE 4: Asynchronous JavaScript, APIs & TypeScript",
    "title": "14. Working with REST APIs: Fetch, Headers, JSON & Error Handling",
    "duration": "26:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Send GET and POST requests with the browser Fetch API",
      "Check response.ok explicitly (since fetch only rejects on network errors)",
      "Render loading, empty, and error UI states cleanly"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "REST Principles, Endpoints & JSON Payloads"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "fetch() Options: method, headers, body"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "Handling HTTP Errors (res.ok) & Timeouts (AbortController)"
      },
      {
        "time": "19:00 – 26:00",
        "topic": "Live API Search Widget Demo + Assignment"
      }
    ],
    "practicalDemo": "const res = await fetch('/api/enroll', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ courseId: 'webdev-101' })\n});\nif (!res.ok) throw new Error(`HTTP ${res.status}`);",
    "keyTakeaways": [
      "fetch() does not reject on 404 or 500 responses; always check if (!res.ok).",
      "Always display clear loading, empty, and error states for network-driven UI."
    ],
    "assignment": "Build a search widget that fetches results from a public JSON API, shows a loading indicator, and handles network errors.",
    "questions": [
      {
        "q": "Why must you check response.ok when using fetch()?",
        "options": [
          "fetch() only rejects on network failures, not on HTTP 404 or 500 status codes",
          "response.ok parses JSON automatically",
          "fetch() returns XML by default",
          "It caches the response in DNS"
        ],
        "answer": 0
      },
      {
        "q": "Which header tells the server you are sending a JSON body in a POST request?",
        "options": [
          "Content-Type: application/json",
          "Accept-Language: en",
          "Cache-Control: public",
          "Host: localhost"
        ],
        "answer": 0
      },
      {
        "q": "Which browser API lets you cancel an in-flight fetch request?",
        "options": [
          "AbortController",
          "IntersectionObserver",
          "localStorage",
          "SpeechSynthesis"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 14: 'Working with REST APIs: Fetch, Headers, JSON & Error Handling'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Working with REST APIs: Fetch, Headers, JSON & Error Handling",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Working with REST APIs: Fetch, Headers, JSON & Error Handling'?",
        "options": [
          "fetch() does not reject on 404 or 500 responses; always check if (!res.ok).",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 14 important when building modern web applications?",
        "options": [
          "Always display clear loading, empty, and error states for network-driven UI.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-15",
    "number": 15,
    "moduleName": "MODULE 4: Asynchronous JavaScript, APIs & TypeScript",
    "title": "15. Modules, Bundlers (Vite), npm & Modern Tooling",
    "duration": "23:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Organize JavaScript into ES Modules using export and import",
      "Manage third-party packages and scripts with package.json and npm",
      "Understand what bundlers like Vite do: dev server, HMR, tree-shaking, and builds"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "ES Modules: Named vs. Default Exports"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "npm, package.json, Lockfiles & Semantic Versioning"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "How Vite Bundles, Minifies & Tree-Shakes Code"
      },
      {
        "time": "18:00 – 23:00",
        "topic": "Modularizing a Project Demo + Assignment"
      }
    ],
    "practicalDemo": "// math.js\nexport const clamp = (v, min, max) => Math.min(max, Math.max(min, v));\n// app.js\nimport { clamp } from './math.js';",
    "keyTakeaways": [
      "ES Modules keep codebases modular and enable bundlers to tree-shake unused exports.",
      "Lockfiles (package-lock.json / pnpm-lock.yaml) ensure reproducible dependency installs."
    ],
    "assignment": "Split a single-file script into ES modules (data.js, ui.js, main.js) and wire them with <script type=\"module\">.",
    "questions": [
      {
        "q": "Which attribute is required on a <script> tag to use static ES import/export syntax in the browser?",
        "options": [
          "type=\"module\"",
          "async=\"false\"",
          "lang=\"es6\"",
          "rel=\"import\""
        ],
        "answer": 0
      },
      {
        "q": "What is tree-shaking in modern web bundlers?",
        "options": [
          "Removing unused exported code from the final production bundle",
          "Sorting CSS rules alphabetically",
          "Restarting the database",
          "Compressing PNG images into GIFs"
        ],
        "answer": 0
      },
      {
        "q": "What is the purpose of package-lock.json?",
        "options": [
          "Locking exact dependency versions so installs are reproducible across machines",
          "Storing user passwords",
          "Configuring Apache redirects",
          "Defining HTML landmarks"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 15: 'Modules, Bundlers (Vite), npm & Modern Tooling'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Modules, Bundlers (Vite), npm & Modern Tooling",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Modules, Bundlers (Vite), npm & Modern Tooling'?",
        "options": [
          "ES Modules keep codebases modular and enable bundlers to tree-shake unused exports.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 15 important when building modern web applications?",
        "options": [
          "Lockfiles (package-lock.json / pnpm-lock.yaml) ensure reproducible dependency installs.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-16",
    "number": 16,
    "moduleName": "MODULE 4: Asynchronous JavaScript, APIs & TypeScript",
    "title": "16. TypeScript Essentials: Types, Interfaces & Type-Safe Code",
    "duration": "26:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Add static type annotations for primitives, arrays, objects, and functions",
      "Define reusable contracts with interface, type aliases, and union types",
      "Catch null/undefined bugs at compile time with strict mode"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Why TypeScript? Static Analysis Before Runtime"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "Interfaces, Type Aliases, Unions & Narrowing"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "Generics & Typing Async API Responses"
      },
      {
        "time": "19:00 – 26:00",
        "topic": "Typing a Course Model Demo + Assignment"
      }
    ],
    "practicalDemo": "interface Course {\n  id: string;\n  title: string;\n  completedModules: number;\n}\nconst pct = (c: Course, total: number): number => Math.round((c.completedModules / total) * 100);",
    "keyTakeaways": [
      "TypeScript catches type mismatches and missing properties during development rather than in production.",
      "Union types and type narrowing model real-world states like 'loading' | 'ready' | 'error' safely."
    ],
    "assignment": "Define TypeScript interfaces for a Course, Module, and QuizQuestion, and write a type-safe grading helper.",
    "questions": [
      {
        "q": "When does TypeScript perform type checking?",
        "options": [
          "At compile time (before the JavaScript runs in the browser)",
          "Only after the user logs out",
          "Inside CSS media queries",
          "During DNS lookup"
        ],
        "answer": 0
      },
      {
        "q": "What does a union type like 'loading' | 'ready' | 'error' express?",
        "options": [
          "The value must be one of those three exact string literals",
          "The value is an array of three numbers",
          "The variable is global",
          "The property is optional"
        ],
        "answer": 0
      },
      {
        "q": "What happens to TypeScript type annotations when compiled to JavaScript?",
        "options": [
          "They are erased so standard JavaScript can run in browsers or Node.js",
          "They are converted into HTML comments",
          "They are sent to Google Analytics",
          "They double the bundle size"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 16: 'TypeScript Essentials: Types, Interfaces & Type-Safe Code'?",
        "options": [
          "Legacy floppy-disk formatting",
          "TypeScript Essentials: Types, Interfaces & Type-Safe Code",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'TypeScript Essentials: Types, Interfaces & Type-Safe Code'?",
        "options": [
          "TypeScript catches type mismatches and missing properties during development rather than in production.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 16 important when building modern web applications?",
        "options": [
          "Union types and type narrowing model real-world states like 'loading' | 'ready' | 'error' safely.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-17",
    "number": 17,
    "moduleName": "MODULE 5: Frontend Frameworks & Full-Stack Architecture",
    "title": "17. Component-Driven UI & State Management Patterns (React)",
    "duration": "28:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Decompose complex interfaces into reusable, pure UI components",
      "Pass data down via props and manage local reactive state with hooks",
      "Understand declarative rendering vs. imperative DOM manipulation"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Component Thinking & JSX Syntax"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "Props, Composition & One-Way Data Flow"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "useState, Derived State & Lifting State Up"
      },
      {
        "time": "21:00 – 28:00",
        "topic": "Course Filter Component Demo + Assignment"
      }
    ],
    "practicalDemo": "function CourseCard({ title, pct, onStart }) {\n  return (\n    <article className=\"course-card\">\n      <h3>{title}</h3>\n      <button onClick={onStart}>Continue ({pct}%)</button>\n    </article>\n  );\n}",
    "keyTakeaways": [
      "UI is a pure function of state: update state, and the framework updates the DOM efficiently.",
      "Compute derived values (like completion percentage) during render instead of duplicating them in state."
    ],
    "assignment": "Design a CourseCard and CourseFilter component hierarchy showing where state should live.",
    "questions": [
      {
        "q": "In component-driven frameworks like React, how does data normally flow between parent and child components?",
        "options": [
          "Top-down via props",
          "Bottom-up via CSS variables",
          "Through global window.eval",
          "Via HTML <marquee> tags"
        ],
        "answer": 0
      },
      {
        "q": "Why should derived values (like filteredCourses) usually be computed during render rather than stored in separate state?",
        "options": [
          "It prevents state synchronization bugs and keeps a single source of truth",
          "State cannot store arrays",
          "Props are read-only only in CSS",
          "It disables JSX"
        ],
        "answer": 0
      },
      {
        "q": "Why are unique 'key' props important when rendering lists of components?",
        "options": [
          "They help the framework track which items changed, were added, or were removed",
          "They encrypt the list items",
          "They set the CSS z-index",
          "They trigger form submission"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 17: 'Component-Driven UI & State Management Patterns (React)'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Component-Driven UI & State Management Patterns (React)",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Component-Driven UI & State Management Patterns (React)'?",
        "options": [
          "UI is a pure function of state: update state, and the framework updates the DOM efficiently.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 17 important when building modern web applications?",
        "options": [
          "Compute derived values (like completion percentage) during render instead of duplicating them in state.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-18",
    "number": 18,
    "moduleName": "MODULE 5: Frontend Frameworks & Full-Stack Architecture",
    "title": "18. Routing, Forms & Data Fetching in Modern Web Apps",
    "duration": "26:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Implement client-side routing with nested layouts and URL parameters",
      "Synchronize external data cleanly with effects or query libraries",
      "Manage controlled forms, optimistic updates, and loading skeletons"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Client-Side Routing & History API"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "Dynamic Route Params (/courses/:courseId) & 404 Fallbacks"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "Data Fetching Lifecycle, Caching & Race Conditions"
      },
      {
        "time": "19:00 – 26:00",
        "topic": "Course Detail Route Demo + Assignment"
      }
    ],
    "practicalDemo": "// React Router style route\n<Routes>\n  <Route path=\"/\" element={<Dashboard />} />\n  <Route path=\"/courses/:id\" element={<CoursePlayer />} />\n</Routes>",
    "keyTakeaways": [
      "Client-side routing updates the URL and view without full-page reloads using the History API.",
      "Always clean up or cancel stale async requests when route parameters change quickly."
    ],
    "assignment": "Map out the routes for a learning portal (/login, /dashboard, /courses/:id, /profile) with protected route guards.",
    "questions": [
      {
        "q": "Which browser API enables Single-Page Applications to change the URL without triggering a full page reload?",
        "options": [
          "The History API (pushState / popstate)",
          "The Web Audio API",
          "The Canvas 2D API",
          "The Geolocation API"
        ],
        "answer": 0
      },
      {
        "q": "What does a dynamic route segment like /courses/:courseId allow?",
        "options": [
          "Matching any course ID in the URL and passing it as a parameter to the view",
          "Hardcoding 100 separate HTML files",
          "Blocking all POST requests",
          "Disabling browser back buttons"
        ],
        "answer": 0
      },
      {
        "q": "Why should stale fetch requests be cancelled or ignored when a user navigates quickly?",
        "options": [
          "To prevent older responses from overwriting newer UI state (race conditions)",
          "To increase server CPU usage",
          "To disable HTTPS",
          "To clear localStorage"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 18: 'Routing, Forms & Data Fetching in Modern Web Apps'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Routing, Forms & Data Fetching in Modern Web Apps",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Routing, Forms & Data Fetching in Modern Web Apps'?",
        "options": [
          "Client-side routing updates the URL and view without full-page reloads using the History API.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 18 important when building modern web applications?",
        "options": [
          "Always clean up or cancel stale async requests when route parameters change quickly.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-19",
    "number": 19,
    "moduleName": "MODULE 5: Frontend Frameworks & Full-Stack Architecture",
    "title": "19. Backend Fundamentals: Node.js, Express & RESTful Endpoints",
    "duration": "27:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Build an HTTP server and REST API using Node.js and Express",
      "Use middleware for JSON parsing, logging, authentication, and error handling",
      "Design clean, predictable REST endpoints with proper status codes"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Node.js Runtime & Server-Side Request Lifecycle"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "Express Routes, Params, Query Strings & Middleware"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "Centralized Error Handling & Input Validation"
      },
      {
        "time": "21:00 – 27:00",
        "topic": "Course Progress API Demo + Assignment"
      }
    ],
    "practicalDemo": "app.post('/api/progress', authMiddleware, async (req, res, next) => {\n  try {\n    const saved = await saveProgress(req.user.id, req.body);\n    res.status(200).json(saved);\n  } catch (err) { next(err); }\n});",
    "keyTakeaways": [
      "Middleware functions process requests in order and can short-circuit or pass control via next().",
      "Validate request bodies on the server and return consistent JSON error responses."
    ],
    "assignment": "Design GET /api/courses and POST /api/courses/:id/quiz-attempt endpoints with status codes and validation.",
    "questions": [
      {
        "q": "In Express.js, what is the role of the next() function in middleware?",
        "options": [
          "Passing control to the next middleware or error handler in the stack",
          "Restarting the Node.js server",
          "Closing the database permanently",
          "Redirecting the browser to Google"
        ],
        "answer": 0
      },
      {
        "q": "Which HTTP status code is most appropriate when a POST request creates a new resource?",
        "options": [
          "201 Created",
          "404 Not Found",
          "304 Not Modified",
          "502 Bad Gateway"
        ],
        "answer": 0
      },
      {
        "q": "Why should backend routes validate incoming req.body payloads?",
        "options": [
          "To reject malformed or malicious data before it reaches the database",
          "To make JSON files larger",
          "To bypass authentication",
          "To avoid using HTTPS"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 19: 'Backend Fundamentals: Node.js, Express & RESTful Endpoints'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Backend Fundamentals: Node.js, Express & RESTful Endpoints",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Backend Fundamentals: Node.js, Express & RESTful Endpoints'?",
        "options": [
          "Middleware functions process requests in order and can short-circuit or pass control via next().",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 19 important when building modern web applications?",
        "options": [
          "Validate request bodies on the server and return consistent JSON error responses.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-20",
    "number": 20,
    "moduleName": "MODULE 5: Frontend Frameworks & Full-Stack Architecture",
    "title": "20. Databases, Authentication (JWT/OAuth) & Input Sanitization",
    "duration": "28:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Model relational (SQL) and document (NoSQL/Firestore) data for web apps",
      "Understand session cookies, JWTs, OAuth 2.0, and password hashing",
      "Protect databases against SQL injection and unauthorized document access"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "SQL vs. NoSQL Data Modeling (Users, Courses, Progress)"
      },
      {
        "time": "07:00 – 14:00",
        "topic": "Password Hashing (bcrypt/argon2) & Auth Tokens (JWT/Sessions)"
      },
      {
        "time": "14:00 – 21:00",
        "topic": "Authorization Rules & Least-Privilege Access"
      },
      {
        "time": "21:00 – 28:00",
        "topic": "Parameterized Queries & Security Rules Demo"
      }
    ],
    "practicalDemo": "// Parameterized SQL prevents injection\nconst result = await db.query(\n  'SELECT id, title FROM courses WHERE dept = $1',\n  [department]\n);",
    "keyTakeaways": [
      "Never store plaintext passwords; always hash them with a slow, salted algorithm like bcrypt or argon2.",
      "Authentication verifies who you are; authorization verifies what resources you are allowed to access."
    ],
    "assignment": "Design a database schema for Students, Courses, and QuizAttempts, and write authorization rules so students can only edit their own progress.",
    "questions": [
      {
        "q": "How should user passwords be stored in a backend database?",
        "options": [
          "Hashed with a strong salted password-hashing algorithm such as bcrypt or argon2",
          "As plain text in a VARCHAR column",
          "In a public JSON file",
          "Base64 encoded in localStorage"
        ],
        "answer": 0
      },
      {
        "q": "What is the most effective defense against SQL Injection?",
        "options": [
          "Using parameterized queries / prepared statements",
          "Using larger font sizes",
          "Hiding the login button with CSS",
          "Disabling UTF-8"
        ],
        "answer": 0
      },
      {
        "q": "What is the difference between authentication and authorization?",
        "options": [
          "Authentication verifies identity; authorization checks permissions for a resource",
          "They are identical terms",
          "Authorization runs only in CSS",
          "Authentication deletes user accounts"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 20: 'Databases, Authentication (JWT/OAuth) & Input Sanitization'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Databases, Authentication (JWT/OAuth) & Input Sanitization",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Databases, Authentication (JWT/OAuth) & Input Sanitization'?",
        "options": [
          "Never store plaintext passwords; always hash them with a slow, salted algorithm like bcrypt or argon2.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 20 important when building modern web applications?",
        "options": [
          "Authentication verifies who you are; authorization verifies what resources you are allowed to access.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-21",
    "number": 21,
    "moduleName": "MODULE 6: Testing, Performance, Security & Deployment",
    "title": "21. Web Security Essentials: XSS, CSRF, CORS & HTTPS",
    "duration": "25:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Prevent Cross-Site Scripting (XSS) through output encoding and CSP",
      "Understand Cross-Site Request Forgery (CSRF) and SameSite cookies",
      "Configure CORS headers properly and enforce HTTPS in production"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Cross-Site Scripting (XSS) & Content Security Policy (CSP)"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "CSRF Tokens & SameSite Cookie Attributes"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Understanding CORS (Access-Control-Allow-Origin)"
      },
      {
        "time": "18:00 – 25:00",
        "topic": "Security Headers Checklist + Recap & Assignment"
      }
    ],
    "practicalDemo": "// Express security headers\nres.setHeader('X-Content-Type-Options', 'nosniff');\nres.cookie('sid', token, { httpOnly: true, secure: true, sameSite: 'lax' });",
    "keyTakeaways": [
      "HttpOnly cookies cannot be read by client-side JavaScript, reducing impact if XSS occurs.",
      "CORS is a browser security mechanism controlled by server response headers; never use '*' with credentials."
    ],
    "assignment": "Review a web app for innerHTML sinks, cookie flags (HttpOnly, Secure, SameSite), and strict CORS origins.",
    "questions": [
      {
        "q": "What does setting the HttpOnly flag on a cookie prevent?",
        "options": [
          "Client-side JavaScript from reading the cookie via document.cookie",
          "The browser from sending the cookie over HTTPS",
          "The server from setting headers",
          "CSS from loading"
        ],
        "answer": 0
      },
      {
        "q": "What is Cross-Site Scripting (XSS)?",
        "options": [
          "Injecting malicious scripts into web pages viewed by other users",
          "Using two CSS stylesheets",
          "Compressing images with WebP",
          "Connecting two databases"
        ],
        "answer": 0
      },
      {
        "q": "Where is CORS (Cross-Origin Resource Sharing) configured?",
        "options": [
          "On the server via HTTP response headers like Access-Control-Allow-Origin",
          "Inside HTML <title> tags",
          "In CSS :root variables",
          "In localStorage"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 21: 'Web Security Essentials: XSS, CSRF, CORS & HTTPS'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Web Security Essentials: XSS, CSRF, CORS & HTTPS",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Web Security Essentials: XSS, CSRF, CORS & HTTPS'?",
        "options": [
          "HttpOnly cookies cannot be read by client-side JavaScript, reducing impact if XSS occurs.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 21 important when building modern web applications?",
        "options": [
          "CORS is a browser security mechanism controlled by server response headers; never use '*' with credentials.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-22",
    "number": 22,
    "moduleName": "MODULE 6: Testing, Performance, Security & Deployment",
    "title": "22. Performance Optimization & Core Web Vitals (LCP, CLS, INP)",
    "duration": "25:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Measure Core Web Vitals: Largest Contentful Paint, Cumulative Layout Shift, Interaction to Next Paint",
      "Optimize images, fonts, and JavaScript bundles with lazy loading and code splitting",
      "Use HTTP caching headers and CDNs for fast global delivery"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "Core Web Vitals Explained (LCP, CLS, INP)"
      },
      {
        "time": "06:00 – 13:00",
        "topic": "Image Optimization (WebP/AVIF, width/height, loading='lazy')"
      },
      {
        "time": "13:00 – 19:00",
        "topic": "Code Splitting, Deferring Scripts & Caching"
      },
      {
        "time": "19:00 – 25:00",
        "topic": "Lighthouse Performance Audit Demo + Assignment"
      }
    ],
    "practicalDemo": "<img src=\"hero.webp\" width=\"1200\" height=\"675\" alt=\"Course banner\" fetchpriority=\"high\">\n<script src=\"analytics.js\" defer></script>",
    "keyTakeaways": [
      "Always specify width and height on images/videos to prevent Cumulative Layout Shift (CLS).",
      "Keep the critical rendering path lean by deferring non-essential scripts and splitting large bundles."
    ],
    "assignment": "Run Lighthouse on a web page and improve one LCP or CLS bottleneck.",
    "questions": [
      {
        "q": "What does Cumulative Layout Shift (CLS) measure?",
        "options": [
          "Unexpected visual movement of page elements while loading",
          "Server database query time",
          "Total number of CSS files",
          "Password strength"
        ],
        "answer": 0
      },
      {
        "q": "How can you prevent layout shift when images load?",
        "options": [
          "Specify explicit width and height (or aspect-ratio) on <img> elements",
          "Remove alt attributes",
          "Disable CSS Grid",
          "Use inline <font> tags"
        ],
        "answer": 0
      },
      {
        "q": "What does the 'defer' attribute do on a <script> tag?",
        "options": [
          "Downloads the script in parallel and executes it after HTML parsing completes",
          "Blocks HTML parsing immediately",
          "Deletes the script after 1 second",
          "Converts JS to Python"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 22: 'Performance Optimization & Core Web Vitals (LCP, CLS, INP)'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Performance Optimization & Core Web Vitals (LCP, CLS, INP)",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Performance Optimization & Core Web Vitals (LCP, CLS, INP)'?",
        "options": [
          "Always specify width and height on images/videos to prevent Cumulative Layout Shift (CLS).",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 22 important when building modern web applications?",
        "options": [
          "Keep the critical rendering path lean by deferring non-essential scripts and splitting large bundles.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-23",
    "number": 23,
    "moduleName": "MODULE 6: Testing, Performance, Security & Deployment",
    "title": "23. Automated Testing: Unit, Integration & End-to-End Workflows",
    "duration": "24:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Write fast unit tests for pure business logic and edge cases",
      "Test UI components and API integrations with realistic user interactions",
      "Verify critical end-to-end user journeys before deploying"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 06:00",
        "topic": "The Testing Pyramid: Unit, Integration & E2E"
      },
      {
        "time": "06:00 – 12:00",
        "topic": "Unit Testing Pure Functions & Edge Cases"
      },
      {
        "time": "12:00 – 18:00",
        "topic": "Integration Testing Forms, State & Mocked APIs"
      },
      {
        "time": "18:00 – 24:00",
        "topic": "E2E Course Flow Test Demo + Assignment"
      }
    ],
    "practicalDemo": "test('quiz requires 70% to pass', () => {\n  expect(calculateQuizPass(7, 10)).toBe(true);\n  expect(calculateQuizPass(6, 10)).toBe(false);\n});",
    "keyTakeaways": [
      "Test behavior and user outcomes rather than fragile internal implementation details.",
      "Include boundary cases (empty inputs, 0%, 70%, 100%, network failures) in your test suite."
    ],
    "assignment": "Write unit tests for a quiz grading function covering 0%, 69%, 70%, and 100% scores.",
    "questions": [
      {
        "q": "Which type of automated test verifies an entire user flow in a real browser?",
        "options": [
          "End-to-End (E2E) test",
          "CSS linter",
          "DNS lookup",
          "Minifier"
        ],
        "answer": 0
      },
      {
        "q": "Why are boundary test cases (such as 69% vs. 70% on a 70% pass threshold) valuable?",
        "options": [
          "They catch off-by-one bugs like > instead of >=",
          "They make builds slower",
          "They replace production servers",
          "They disable TypeScript"
        ],
        "answer": 0
      },
      {
        "q": "What should UI tests focus on primarily?",
        "options": [
          "User-visible behavior and outcomes rather than internal private variables",
          "Exact pixel colors of third-party ads",
          "Comment formatting",
          "File modification timestamps"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 23: 'Automated Testing: Unit, Integration & End-to-End Workflows'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Automated Testing: Unit, Integration & End-to-End Workflows",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Automated Testing: Unit, Integration & End-to-End Workflows'?",
        "options": [
          "Test behavior and user outcomes rather than fragile internal implementation details.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 23 important when building modern web applications?",
        "options": [
          "Include boundary cases (empty inputs, 0%, 70%, 100%, network failures) in your test suite.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  },
  {
    "id": "webdev-24",
    "number": 24,
    "moduleName": "MODULE 6: Testing, Performance, Security & Deployment",
    "title": "24. Final Project: Build, Bundle & Deploy a Full-Stack Web App",
    "duration": "30:00",
    "interactivePlayer": true,
    "videoCompleted": false,
    "quizPassed": false,
    "bestScore": null,
    "learningObjectives": [
      "Combine semantic HTML, responsive CSS, modular JS/TS, APIs, and persistence",
      "Configure environment variables, production builds, and CI/CD pipelines",
      "Deploy and verify your live web application in production"
    ],
    "topicBreakdown": [
      {
        "time": "00:00 – 07:00",
        "topic": "Capstone Architecture & Feature Checklist"
      },
      {
        "time": "07:00 – 15:00",
        "topic": "Production Build, Env Vars & Hosting (Firebase/Vercel/Cloud)"
      },
      {
        "time": "15:00 – 22:00",
        "topic": "Smoke Testing, Monitoring & Error Logging"
      },
      {
        "time": "22:00 – 30:00",
        "topic": "Capstone Walkthrough + Course Graduation Recap"
      }
    ],
    "practicalDemo": "// Production launch checklist\n// 1. npm run build -> zero errors\n// 2. Verify HTTPS, auth rules & env vars\n// 3. Run smoke tests on live URL",
    "keyTakeaways": [
      "A production web app pairs clean frontend UX with secure backend APIs, automated tests, and observability.",
      "Always verify environment variables, HTTPS, and core user flows immediately after deployment."
    ],
    "assignment": "Build and deploy a complete responsive web application with interactive state, persistence, and a README documenting its architecture.",
    "questions": [
      {
        "q": "What should you verify immediately after deploying a web application to production?",
        "options": [
          "Core user flows, HTTPS, console/network errors, and environment configuration",
          "Deleting all source code",
          "Disabling authentication",
          "Removing the viewport meta tag"
        ],
        "answer": 0
      },
      {
        "q": "What does a production build step typically do for a modern web app?",
        "options": [
          "Bundles, minifies, and optimizes assets for fast browser delivery",
          "Deletes all CSS files",
          "Disables caching",
          "Converts HTTPS to HTTP"
        ],
        "answer": 0
      },
      {
        "q": "Which combination best describes a production-ready full-stack web application?",
        "options": [
          "Accessible frontend UI, secure backend/persistence, automated tests, and monitored deployment",
          "Inline styles only with hardcoded secrets",
          "No error handling or validation",
          "Uncompressed 50MB images"
        ],
        "answer": 0
      },
      {
        "q": "What is the primary focus of Lesson 24: 'Final Project: Build, Bundle & Deploy a Full-Stack Web App'?",
        "options": [
          "Legacy floppy-disk formatting",
          "Final Project: Build, Bundle & Deploy a Full-Stack Web App",
          "Printer driver assembly",
          "Offline BIOS overclocking"
        ],
        "answer": 1
      },
      {
        "q": "Which key takeaway is emphasized in 'Final Project: Build, Bundle & Deploy a Full-Stack Web App'?",
        "options": [
          "A production web app pairs clean frontend UX with secure backend APIs, automated tests, and observability.",
          "Storing plaintext passwords in HTML",
          "Disabling all browser error handling",
          "Using <div> for every interactive button"
        ],
        "answer": 0
      },
      {
        "q": "Why is the concept in Lesson 24 important when building modern web applications?",
        "options": [
          "Always verify environment variables, HTTPS, and core user flows immediately after deployment.",
          "It removes the need for browsers",
          "It disables CSS styling",
          "It prevents UTF-8 characters"
        ],
        "answer": 0
      },
      {
        "q": "Where should private API keys and database secrets be stored in a web project?",
        "options": [
          "Inside client-side JavaScript files",
          "In server-side environment variables (.env)",
          "Inside public CSS comments",
          "In URL query parameters"
        ],
        "answer": 1
      },
      {
        "q": "Which practice helps ensure your web application works reliably across devices and after code changes?",
        "options": [
          "Testing responsive layouts, edge cases, and error states systematically",
          "Never testing on mobile viewports",
          "Ignoring console errors",
          "Removing all input validation"
        ],
        "answer": 0
      },
      {
        "q": "What is the minimum score required on this lesson quiz to unlock the next lesson?",
        "options": [
          "30%",
          "50%",
          "70%",
          "100%"
        ],
        "answer": 2
      },
      {
        "q": "If a student scores below 70% on this module quiz, what must they do?",
        "options": [
          "Skip directly to Lesson 24",
          "Re-watch the lesson completely before retaking the quiz",
          "Delete the course",
          "Edit the URL manually"
        ],
        "answer": 1
      }
    ]
  }
];
