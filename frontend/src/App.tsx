import './App.css'
import { ErrorFallback } from './error/ErrorFallback.tsx';
import {MedicinesPage} from "./pages/MedicinesPage.tsx";
import { ErrorBoundary } from "react-error-boundary";

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
        <div style={{ padding: 24 }}>
          <h1>Pharmacy – Medicines</h1>
          <MedicinesPage />
      </div>
    </ErrorBoundary>
  )
}

export default App
