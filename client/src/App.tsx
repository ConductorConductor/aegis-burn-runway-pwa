/**
 * Terminal Reserve design reminder: Keep the application a calm, private command console.
 * The theme is intentionally fixed to OLED black; no light-mode toggle is offered.
 */
import { Toaster } from "@/components/ui/sonner";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <Toaster />
        <Home />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
