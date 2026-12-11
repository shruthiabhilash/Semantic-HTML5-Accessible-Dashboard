
# Semantic HTML5 & Accessible Component Architecture

## Project Overview

This project is a multi-page enterprise dashboard developed using HTML5, CSS3, and JavaScript. It demonstrates semantic HTML structure, accessible navigation, reusable UI component examples, accessible forms, data tables, and modal dialogs.

## Live Website

[View the Enterprise Dashboard](https://shruthiabhilash.github.io/Semantic-HTML5-Accessible-Dashboard/)

## Features

- Multi-page dashboard with Overview, Dashboard, Users, and Reports pages.
- Semantic HTML5 elements such as `header`, `nav`, `main`, `aside`, `section`, and `footer`.
- Keyboard-accessible skip navigation links.
- Accessible user management table with captions and column headings.
- User registration form with associated labels, fieldsets, and validation.
- JavaScript form validation for required fields and email format.
- Accessible modal dialog using the HTML5 `dialog` element.
- Responsive CSS styling for different screen sizes.
- Visible keyboard focus indicators.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- GitHub Pages
- W3C Nu HTML Checker


## Project Structure

```text
Semantic-HTML5-Accessible-Dashboard/
├── index.html
├── pages/
│   ├── dashboard.html
│   ├── users.html
│   └── reports.html
├── css/
│   ├── style.css
│   └── components.css
├── js/
│   ├── main.js
│   ├── modal.js
│   └── validation.js
├── components/
│   ├── header.html
│   ├── sidebar.html
│   ├── accessible-table.html
│   └── accessible-form.html
├── assets/
├── screenshots/
│   ├── README.md
│   ├── mobile-320.png
│   ├── tablet-768.png
│   ├── laptop-1024.png
│   └── desktop-1440.png
└── README.md
```


## HTML Validation

The four main website pages were checked using the W3C Nu HTML Checker.
All four main HTML pages passed validation with zero errors and zero warnings

| Page | Validation Result |
|---|---|
| Overview | 0 errors, 0 warnings |
| Dashboard | 0 errors, 0 warnings |
| Users | 0 errors, 0 warnings |
| Reports | 0 errors, 0 warnings |

## Testing

The following manual tests were performed:

- Keyboard navigation and skip link.
- Help modal open and close functionality.
- Registration form empty-field validation.
- Invalid email validation.
- Successful form submission message.
## Responsive Design

The dashboard is designed to adapt to different screen sizes.

| Screen Type | Width Tested |
|---|---:|
| Mobile | 320px |
| Tablet | 768px |
| Laptop | 1024px |
| Desktop | 1440px |

Responsive screenshots are available in the `screenshots/` folder.
## Project Limitations

This is a front-end demonstration project. It uses sample dashboard information and does not include a backend, database, authentication system, or permanent user registration.

## Deployment

The project is hosted using GitHub Pages.

**Repository:** https://github.com/shruthiabhilash/Semantic-HTML5-Accessible-Dashboard

**Live Demo:** https://shruthiabhilash.github.io/Semantic-HTML5-Accessible-Dashboard/
- CSS design tokens using reusable variables for colors, typography, spacing, and border radius.
- Responsive layouts using CSS Flexbox and Grid.
- Responsive breakpoints for mobile, tablet, laptop, and desktop screens.
- Glassmorphism effects, soft shadows, and hover transitions.
- Light and dark theme CSS variables.


## RepoRadar – GitHub Repository Finder

RepoRadar is a dynamic web application that allows users to discover and explore GitHub repositories using the GitHub REST API.

### Features

- Search GitHub repositories using keywords.
- Real-time search filtering while typing.
- Category tabs for All, Java, Python, and JavaScript.
- Filter repositories by programming language.
- Sort repositories by stars, forks, and recently updated.
- Display repository details, including owner, description, stars, language, and forks.
- Add and remove favourite repositories.
- Save favourite repositories using Local Storage.
- Asynchronous API requests using async/await.
- Loading skeletons during API requests.
- Error handling with user-friendly error messages.
- Dynamic DOM updates without page reloads.
- Responsive design for different screen sizes.

### Technologies Used

- HTML5
- CSS3
- JavaScript ES6+
- JavaScript Modules
- Fetch API
- GitHub REST API
- Local Storage
- Async/Await

### Live Demo

[Open RepoRadar](https://shruthiabhilash.github.io/Semantic-HTML5-Accessible-Dashboard/pages/developer-explorer.html)

### Project Screenshots

**Repository Search Results**

![RepoRadar Search](screenshots/repo-search.png)

**Favourite Repositories**

![RepoRadar Favourites](screenshots/repo-favourites.png)

**Mobile Responsive View**

![RepoRadar Mobile](screenshots/repo-mobile375.png)

