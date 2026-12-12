# <img src="./assets/image/continents.png" height="40"> Language Selection

An educational AngularJS and Bootstrap project demonstrating multilingual web applications and reusable form components.

## Features

- Seven languages with JSON-based translations and localized placeholders.
- Dynamic LTR/RTL layout and light/dark theme switching.
- Responsive navigation and lazy-loaded controllers and styles.
- Reusable form validation, first-error messages and field focusing.

## Requirements

- A local web server (localhost).
- The following repositories in the same parent directory as the project:
  - [components](https://github.com/odrya-keri-mako/components.git)
  - [common](https://github.com/odrya-keri-mako/common.git)

## Getting started

Place all three libraries in the document root of your web server, or in one of its subdirectories, then start the server and open it.  
[http://localhost/language/](http://localhost/language/)  
[http://localhost/<...>/language/](http://localhost/<...>/language/)

## Project structure

```text
common/              # Shared services, directives and resources
components/          # Third-party libraries
language/
├── assets/
│   ├── i18n/        # Language configuration and translations
│   └── image/       # Images and icons
├── css/             # Application and page styles
├── html/            # Components, layouts and page templates
├── js/
│   ├── controllers/ # Page and layout controllers
│   └── app.js       # Application configuration
├── index.html       # Entry point
└── README.md
```
