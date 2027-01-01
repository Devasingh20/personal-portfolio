# Deva Singh | Developer Portfolio

A responsive, single-page portfolio website built with **React**, **Vite** and **Tailwind CSS**. It presents my skills, education, projects and learning journey, and includes a working contact form powered by **EmailJS**.

**Live site:** [devasingh20.vercel.app](https://devasingh20.vercel.app/)

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [EmailJS Setup](#emailjs-setup)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [Author](#author)

## Features

- **Hero section** with introduction, resume download, social links and a scrolling skills marquee
- **About section** with biography, education, interests and categorized skills
- **Projects section** with screenshots, tech tags, live demo and GitHub links
- **Experience timeline** showing learning, projects and education
- **Contact form** that sends email directly from the browser, with success and error messages
- **Responsive layout** with a mobile menu
- **Dark theme** with glassmorphism cards, glow effects and animations

<img src="devasingh20-personal-portfolio-diagram.png" alt="Homepage" width="700">

## Tech Stack

| Purpose | Technology |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 8 |
| Linting | ESLint 10 |
| Styling | Tailwind CSS v4 |
| Icons | lucide-react, react-icons |
| Email service | @emailjs/browser |
| Fonts | Inter, Playfair Display (Google Fonts) |

## Getting Started

### 1. Install the prerequisites

- [Node.js](https://nodejs.org/) version 20.19+ (20.x), 22.13+ (22.x), or 24 and newer (npm is included)
- [Git](https://git-scm.com/)
- A code editor such as [VS Code](https://code.visualstudio.com/)

Check your installation:

```bash
node -v
npm -v
git --version
```

### 2. Get the code


**Option A: Clone (first-time download)**

```bash
git clone https://github.com/Devasingh20/personal-portfolio.git
cd personal-portfolio
```

**Option B: Pull (you already cloned it and want the latest changes)**

```bash
cd personal-portfolio
git pull
```

**Option C: Download without Git**

On the GitHub repository page, click **Code → Download ZIP**, extract it, and open a terminal in the extracted folder.

### 3. Install dependencies

Run this in the folder that contains `package.json`:

```bash
npm install
```

### 4. Add environment variables

Create a file named `.env` in the project root (next to `package.json`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The website runs without this file, but the contact form will show a configuration error. See [EmailJS Setup](#emailjs-setup) to get these values.

### 5. Start the development server

```bash
npm run dev
```

Open the address shown in the terminal, usually `http://localhost:5173`. Changes you save appear automatically. Press `Ctrl + C` to stop the server.

## EmailJS Setup

1. Create an account at [emailjs.com](https://www.emailjs.com/).
2. Under **Email Services**, add a service (for example, Gmail) and copy its **Service ID**.
3. Under **Email Templates**, create a template and copy its **Template ID**. Use these variables:

   ```text
   Name:    {{from_name}}
   Email:   {{from_email}}
   Message: {{message}}
   ```

4. Set the template's **Reply To** field to `{{from_email}}` so you can reply to visitors directly.
5. Copy your **Public Key** from the **Account** page.
6. Put all three values in `.env` and restart the development server.

> **Note:** Do not commit `.env`. Check that it is listed in `.gitignore`. Variables beginning with `VITE_` are included in the built website, so never store private secrets in them.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Project Structure

```text
.
├── public/
│   ├── projects/
│   │   ├── resumeiq.png
│   │   └── skillverse.png
│   ├── Deva-Singh-CV.pdf
│   ├── favicon.png
│   ├── hero-bg.jpg
│   └── profile-photo.jpg
├── src/
│   ├── components/
│   │   ├── AnimatedBorderButton.jsx
│   │   └── Button.jsx
│   ├── layout/
│   │   ├── Footer.jsx
│   │   └── Navbar.jsx
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Testimonials.jsx   # currently disabled
│   ├── App.jsx                # arranges the page sections
│   ├── index.css              # theme colors and animations
│   └── main.jsx               # application entry point
├── eslint.config.js       # lint rules
├── index.html
├── package.json
└── vite.config.js
```

The code imports files using `@/`, which points to `src/`. This alias is set in the Vite configuration.

## Customization

If you reuse this project for your own portfolio, replace all personal details with yours.

| What to change | Where |
| --- | --- |
| Name, headline, introduction, marquee skills | `src/sections/Hero.jsx` |
| Biography, education, skills, interests | `src/sections/About.jsx` |
| Projects and the "View All Projects" link | `src/sections/Projects.jsx` |
| Timeline entries | `src/sections/Experience.jsx` |
| Contact details and availability text | `src/sections/Contact.jsx` |
| Social links and copyright name | `src/layout/Footer.jsx`, `src/sections/Hero.jsx` |
| Logo and navigation links | `src/layout/Navbar.jsx`, `src/layout/Footer.jsx` |
| Colors and animations | `src/index.css` |
| Page title and social preview text | `index.html` |
| Photos, screenshots, resume, favicon | `public/` |

**Adding a project:** add an object to the `projects` array in `Projects.jsx` and put its image in `public/projects/`.

```js
{
    title: "Project name",
    description: "What the project does.",
    image: "/projects/my-project.png",
    tags: ["React", "Node.js"],
    link: "https://your-live-demo.com",
    github: "https://github.com/your-username/your-repo",
}
```

**Enabling testimonials:** the current entries are placeholder text. Replace them with real feedback first, then uncomment the import and `<Testimonials />` in `App.jsx`, and the navigation link in `Navbar.jsx`.

## Deployment

First, confirm that the production build works:

```bash
npm run build
npm run preview
```

The live site is hosted on Vercel. To deploy your own copy:

### Vercel or Netlify

1. Push your code to GitHub.
2. Import the repository into [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Add the three `VITE_EMAILJS_*` environment variables.
5. Deploy. Redeploy whenever you change these variables.

GitHub Pages also works, but a project site needs the `base` option in the Vite configuration, and the `/...` paths to files in `public/` must be updated to match.

## Contributing

1. Fork the repository.
2. Clone your fork and create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am "Add your feature"` (run `git add` first for new files).
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request.

## Troubleshooting

| Problem | Solution |
| --- | --- |
| `npm install` fails | Check your Node.js version and make sure you are in the folder with `package.json`. |
| Contact form says configuration is missing | Check the `.env` names and location, then restart the server. |
| Email is not delivered | Check the IDs, template variables and EmailJS dashboard logs. |
| Images or resume are missing | File names in `public/` must match exactly, including capital letters. |
| `Failed to resolve import "@/..."` | Check the `@` alias in the Vite configuration. |
| Port 5173 is busy | Use the alternative address Vite prints in the terminal. |

## Author

**Deva Singh**

- GitHub: [@Devasingh20](https://github.com/Devasingh20)
- LinkedIn: [Deva Singh](https://www.linkedin.com/in/deva-singh-687369418/)