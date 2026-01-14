import Dog from './components/Dog'
import './App.css'
import { Canvas } from '@react-three/fiber'

const App = () => {
  return (
    <>
     <main>
      <div className="images">
        <img id='Tomorrowland' src="/111.png" />
        <img id="Navy" src="/222.png" alt="" />
        <img id="MSI" src="/333.png" alt="" />
        <img id="Phone" src="/444.png" alt="" />
        <img id="Center" src="/555.png" alt="" />
        <img id="Happy" src="/666.png" alt="" />
        <img id="Deepavali" src="/777.png" alt="" />
    </div>
      <Canvas id ="canvas-elem"
       style={{
        height: "100vh",
        width: "100vw",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1,
      }}>
       <Dog />
     </Canvas> 

     <section id="section1" >
      <nav>
        <div className="nav1">
          <h2>DogeshBro</h2>
        </div>
        <div className="nav2">
        <i className="ri-arrow-right-s-line"></i> Our Showreel
        </div>
        <div className="nav3">
          <i className="ri-menu-3-line"></i>
        </div>
      </nav>

      <div className="middle">
        <div className="left">
          <h1>
            I <br />Made <br />Mast <br />Chiz
          </h1>
        </div>
        <div className="right"></div>
      </div>

      <div className="bottom">
        <div className="left"></div>
        <div className="right">
          <p>DogeshBro is a multidisciplinary <br />
          creative web working at the intersection <br />
           of technology, design, and innovation. <br />
           <br />
          We build meaningful digital experiences that people remember <br />
          create work that connects with people, stands out in the market. </p>
        </div>
      </div>

      <div className="firstline"></div>
      <div className="secondline"></div>
     </section>
     <section id="section2" >
      <div className="titles">
        <div image-title="Tomorrowland" className="title">
          <small>2026 Ongoing</small>
          <h1>Tomorrowland</h1>
        </div>
        <div image-title="Navy" className="title">
          <small>2018 Today</small>
          <h1>Navy India</h1>
        </div>
        <div image-title="MSI" className="title">
          <small>2035 Ongoing</small>
          <h1>MSI Varanasi</h1>
        </div>
        <div image-title="Phone" className="title">
          <small>2025</small>
          <h1>This is Dogesh Phone</h1>
        </div>
        <div image-title="Center" className="title">
          <small>2028 Today</small>
          <h1>The DLF Center</h1>
        </div>
        <div image-title="Happy" className="title">
          <small>2022 Ongoing</small>
          <h1>Happy New Year</h1>
        </div>
        <div image-title="Deepavali" className="title">
          <small>2045</small>
          <h1>Happy Deepavali Everyone</h1>
        </div>
      </div>
     </section>
     <section id="section3" >
      <div className="top">
        <div className="left">
        <h2>
          i am Crafting <br />
          emotional <br />
          experiences aimed <br />
          at improving <br />
          results
        </h2>
      </div>
      <div className="right"></div>
      </div>
      <div className="bottom">
        <div className="left"></div>
        <div className="right"></div>
        <p>DogeshBro, I focus on building clean, scalable, and future-ready web solutions. From crafting intuitive user interfaces to developing high-performance applications, every project is approached with attention to detail, purpose, and clarity.</p>
        <p>DogeshBro is also driven by continuous learning and experimentation. The digital world evolves rapidly, and staying relevant means staying curious. I constantly explore new tools, frameworks, and creative techniques</p>
      </div>
     </section>
     </main>
    </>
  )
}

export default App
