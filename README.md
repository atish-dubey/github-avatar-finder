# GitHub Avatar Finder

A modern, responsive web application built with React and Vite that enables users to search for GitHub profiles with real-time autocomplete functionality. The application provides an intuitive interface for discovering GitHub users, viewing their avatars, and accessing their complete profiles.


## Live Demo

[View Live Application](https://github-avatar-finder.vercel.app)

## Features

### Core Functionality
The application delivers a comprehensive GitHub user search experience through real-time autocomplete functionality. As users type GitHub usernames, the system dynamically fetches matching accounts from the GitHub API and displays them in an interactive dropdown interface. Each suggestion includes the user's avatar image and username for easy identification.

### User Interface
The interface features a clean, professional design that adapts seamlessly across desktop, tablet, and mobile devices. The application implements both light and dark theme modes with smooth transitions, ensuring optimal viewing comfort in different environments. Visual elements include rounded avatars, subtle hover effects, and elegant shadows that create a polished user experience.

### Search Capabilities
The search functionality incorporates intelligent debouncing to optimize API performance by limiting requests to meaningful user input. The system supports full keyboard navigation, allowing users to navigate suggestions using arrow keys and select items with Enter. Users can clear their search input instantly using the integrated clear button.

### Profile Management
Selected user profiles are displayed in detailed cards that include avatar images, usernames, and available biographical information. Avatar images are clickable and direct users to the complete GitHub profiles in new browser tabs. The application maintains a history of recent searches, storing the last five searched usernames for quick re-access.

### Technical Excellence
The application implements comprehensive error handling for network failures and invalid user queries. Loading states provide clear feedback during API requests, while graceful error messages inform users of any issues. The system maintains responsive performance across different device sizes and network conditions.



### Setup Process
### 1. Clone the Repository

```bash
git clone https://github.com/atish-dubey/github-avatar-finder.git
cd github-avatar-finder
````

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173)

---

## Project Structure

### Directory Organization
The project follows a modular architecture that separates concerns and promotes maintainability. The src directory contains all application source code, with components organized in a dedicated components directory and custom hooks in a hooks directory.

### Component Architecture
The SearchBox component handles all search functionality including autocomplete suggestions and keyboard navigation. The UserCard component manages profile display and external link navigation. The RecentSearches component maintains and displays search history, while ThemeToggle manages theme state transitions.

### Custom Hooks
The useGithubSearch hook encapsulates all API interaction logic including debouncing, error handling, and loading state management. The useTheme hook manages theme persistence and application throughout the component tree.

### Styling Structure
Global styles are defined in index.css using CSS custom properties for theme variables. The styling system implements a mobile-first responsive approach with breakpoints for tablet and desktop layouts.

## API Integration

### GitHub REST API
The application utilizes the GitHub REST API v3 for all user data retrieval. Search functionality leverages the search users endpoint with query parameters for username matching and result limiting.

### Rate Limiting
GitHub's API implements rate limiting of 60 requests per hour for unauthenticated requests. The application's debouncing strategy helps optimize API usage by reducing unnecessary requests during active typing sessions.

### Error Handling
Comprehensive error handling covers network failures, invalid user queries, and API rate limiting scenarios. Users receive clear feedback through dedicated error states and messaging.


## License

This project is licensed under the MIT License, which permits use, modification, and distribution with proper attribution. See the LICENSE file for complete terms and conditions.

## Acknowledgments

This application utilizes the GitHub REST API for all user data retrieval. The design implements modern web development best practices and accessibility considerations for optimal user experience across different devices and user needs.