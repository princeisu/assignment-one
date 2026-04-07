import BodyKitchenAnalogy from './components/BodyKitchenAnalogy'
import Header from './components/Header'

function App() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="app">
      <Header />
      <main className="hero">
        <h1>My AI Journey Begins</h1>
        <p>Welcome to my  first Vite + React learning project.</p>
        <h2 className="year"> Current Year: {currentYear}</h2>
        <BodyKitchenAnalogy/>
      </main>
    </div>
  )
}

export default App
