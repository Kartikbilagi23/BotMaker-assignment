import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Events from './components/Events'
import Journey from './components/Journey'
import FeaturePage from './components/FeaturePage'
import Disciplines from './components/Discipline'
import Whyregister from './components/Whyregister'
import Footer from "./components/Footer"

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Events/>
      <Journey/>
      <FeaturePage/>
      <Disciplines/>
      <Whyregister/>
      <Footer/>
    </div>
  )
}

export default App