# 🌍 Wanderly — Tour & Travel Website

Wanderly is a modern, responsive **Tour & Travel website** built with React.js. It allows users to explore popular destinations, browse tour packages, search and filter tours, and submit booking requests.

The project was created as a frontend React project to practice and demonstrate modern web development concepts such as reusable components, React Router, state management, responsive design, forms, and dynamic data rendering.

## ✨ Features

* 🏠 Modern and responsive home page
* 🗺️ Popular travel destinations
* ✈️ Tour and travel packages
* 🔍 Destination and tour search
* 🎯 Tour filtering and sorting
* 📱 Fully responsive design
* 🧭 Multi-page navigation with React Router
* ❤️ "Why Choose Us" section
* ⭐ Customer reviews and ratings
* 📩 Contact form
* 📝 Tour booking form
* ✅ Form validation
* 📧 Newsletter subscription section
* 📱 Responsive mobile navigation
* 🎨 Modern UI with hover effects and animations
* ♻️ Reusable React components

## 🛠️ Technologies Used

### Frontend

* **React.js**
* **JavaScript / TypeScript**
* **Vite**
* **HTML5**
* **CSS3**

### Libraries

* **React Router DOM** — Client-side routing
* **React Hooks** — State and component logic

## 📂 Project Structure

```text
wanderly/
│
├── public/
│   └── images/
│
├── src/
│   │
│   ├── components/
│   │   ├── Navbar
│   │   ├── Hero
│   │   ├── DestinationCard
│   │   ├── TourCard
│   │   ├── ReviewCard
│   │   ├── BookingForm
│   │   └── Footer
│   │
│   ├── pages/
│   │   ├── Home
│   │   ├── Destinations
│   │   ├── Tours
│   │   ├── About
│   │   └── Contact
│   │
│   ├── data/
│   │   ├── destinations
│   │   ├── tours
│   │   └── reviews
│   │
│   ├── App
│   ├── App.css
│   └── main
│
├── package.json
├── vite.config
└── README.md
```

> File names may vary slightly depending on the final project configuration.

## 🚀 Getting Started

Follow these steps to run Wanderly locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/wanderly-travel-website.git
```

### 2. Navigate to the project

```bash
cd wanderly-travel-website
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL shown in your terminal, usually:

```text
http://localhost:5173
```

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🧭 Website Pages

### 🏠 Home

The homepage introduces Wanderly and includes:

* Hero section
* Destination search
* Popular destinations
* Featured tours
* Why choose us
* How it works
* Customer reviews
* Newsletter subscription

### 🗺️ Destinations

Users can browse available destinations and use search and filtering functionality to find suitable places.

### ✈️ Tours

Users can explore available tour packages and filter them based on different criteria such as destination, duration, and price.

### ℹ️ About

Provides information about Wanderly, its mission, vision, and travel services.

### 📩 Contact

Users can contact Wanderly through a responsive contact form.

## 📱 Responsive Design

Wanderly is designed to work across different screen sizes:

* 📱 Mobile
* 📱 Tablet
* 💻 Laptop
* 🖥️ Desktop

The interface adapts the layout, navigation, cards, images, and forms according to the screen size.

## 🧠 React Concepts Demonstrated

This project demonstrates several important React concepts:

### Components

The UI is divided into reusable components instead of keeping everything inside one file.

### Props

Information such as destination and tour details is passed between components using props.

### State

React state is used for interactive features such as:

* Search
* Filters
* Forms
* Navigation menus
* Booking interactions

### Array Mapping

Destination, tour, and review data are dynamically rendered using JavaScript's `.map()` method.

### Conditional Rendering

Different UI elements are displayed depending on the current application state.

### React Router

React Router is used to navigate between different pages without completely reloading the website.

## 🔮 Future Improvements

Possible future improvements include:

* 🔐 User authentication
* 👤 User profiles
* 💳 Online payment integration
* 🗄️ Backend and database
* 📊 Admin dashboard
* ❤️ Favorite destinations
* 📜 Booking history
* 📧 Email booking confirmation
* 🌐 Real-time destination data through an API
* 🗺️ Interactive maps
* 🌙 Dark mode
* 🌍 Multi-language support

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/new-feature
```

3. Make your changes.
4. Commit your changes.

```bash
git commit -m "Add new feature"
```

5. Push the branch.

```bash
git push origin feature/new-feature
```

6. Open a Pull Request.

## 📄 License

This project is created for educational and portfolio purposes.

You are free to modify and improve the project for your own learning and portfolio.

## 👩‍💻 Author

**Laraib Khan**

Built with ❤️ using React.js and modern web development technologies.

---

### ⭐ If you like this project

Give the repository a ⭐ on GitHub and feel free to explore, modify, and improve the project!

