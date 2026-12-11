import TestimonialCard from './components/TestimonialCard'
import './App.css'

const user = {
            "name" : "Sarah Dole",
            "id" : "@sarahdole",
            "profileImg" : "/profile-thumbnail.png",
            "testimonial" : "I've been searching for high-quality abstract images for my design projects, and I'm thrilled to have found this platform. The variety and depth of creativity are astounding!"
            }

function App() {
  return (
    <div className="w-full h-screen flex items-center justify-center">
        <TestimonialCard user={user}/>
    </div>
  )
}

export default App
