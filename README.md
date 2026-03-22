# Scrollytelling Portfolio Website

This folder contains your next-gen scrollytelling portfolio, built with Next.js 14, Tailwind CSS, and Framer Motion.

## Setup Instructions
Since Node.js was not detected on your system, the files were generated manually for you. To run this project:

1. **Install Node.js**: If you haven't already, please install Node.js from https://nodejs.org/.
2. **Install Dependencies**: Open a terminal in this `portfolio/` folder and run:
   ```bash
   npm install
   ```
3. **Add Your Image Sequence**:
   Place your WebP images (e.g., `frame_00_delay-0.067s.webp`) into the `public/sequence/` folder. The `ScrollyCanvas` component is configured to look for 90 frames (`00` to `89`). If you have a different amount, adjust `FRAME_COUNT` in `components/ScrollyCanvas.tsx`.
4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
5. **View the Site**: Open [http://localhost:3000](http://localhost:3000) in your browser.

Enjoy customizing your high-performance portfolio!
