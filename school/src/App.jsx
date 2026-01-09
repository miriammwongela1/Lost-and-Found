import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import './App.css'
import Header from './Components/Header'
import Banner from "./Components/Banner";
import AboutUs from "./Components/About";
import Services from "./Components/Services";
import More from "./Components/More";
import Footer from "./Components/Footer";
import SignupForm from "./Components/SignpForm";


function App() {
 
  return (
    <Router>
    <Header />
    

    <Routes>
         <Route path="/" element={
          <>
            <Banner title="Welcome to the Lost and Found App" />
            <AboutUs />
            <Services />
          </>
        } />   
         <Route path="/about" element={
          <>
          <Banner title="Get to know us" />
         <More />
         </>} />
         <Route path="/more" element={
          <>
          <Banner title="Get to know us" />
          <More />
          </>
         } />
         <Route path="/services" element={
          <>
          <Banner title="What we Provide" />
          <Services />
          </>
        }/>
          <Route path ="/signup" element={<SignupForm/>} />
    </Routes>  
    <Footer />  
     </Router>
  )
}

export default App
