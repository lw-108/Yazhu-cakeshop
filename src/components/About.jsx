import gsap from 'gsap';
import { SplitText } from 'gsap/all'
import { useGSAP } from '@gsap/react'

const About = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create('#about h2', {
      type: 'words'
    })
    
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#about',
        start: 'top center'
      }
    })
    
    scrollTimeline
      .from(titleSplit.words, {
        opacity: 0,
        duration: 1,
        yPercent: 100,
        ease: 'expo.out',
        stagger: 0.02
      })
      .from('.top-grid div, .bottom-grid div', {
        opacity: 0,
        duration: 1,
        ease: 'power1.inOut',
        stagger: 0.04,
      }, '-=0.5')
  })
  
  return (
    <div id="about">
      <div className="mb-16 md:px-0 px-5">
        <div className="content">
          
          <div className="md:col-span-8">
            <p className="badge">Freshly Baked Daily</p>
            <h2>
              Where every layer tells a story <span className="text-white">-</span>
              from batter to buttercream
            </h2>
          </div>
          
          <div className="sub-content">
            <p>
              Every cake we bake is crafted with love and precision — from the first mix of flour and sugar to the final swirl of frosting. 
              It’s that dedication that turns simple ingredients into unforgettable sweetness.
            </p>
            
            <div>
              <p className="md:text-3xl text-xl font-bold">
                <span>4.9</span>/5
              </p>
              <p className="text-sm text-white-100">
                Loved by 15,000+ happy customers
              </p>
            </div>
          </div>
          
        </div>
      </div>
      
      <div className="top-grid">
        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/chocolatecake.png" alt="Chocolate Cake" />
        </div>
        
        <div className="md:col-span-6">
          <div className="noisy" />
          <img src="/images/strawberrylayercake.png" alt="Strawberry Layer Cake" />
        </div>
        
        <div className="md:col-span-3">
          <div className="noisy" />
          <img src="/images/cupcake.png" alt="Cupcakes" />
        </div>
      </div>
      
      <div className="bottom-grid">
        <div className="md:col-span-8">
          <div className="noisy" />
          <img src="/images/weddingcake.png" alt="Wedding Cake" />
        </div>
        
        <div className="md:col-span-4">
          <div className="noisy" />
          <img src="/images/pastriesanddesserts.png" alt="Pastries and Desserts" />
        </div>
      </div>
      
    </div>
  )
}

export default About
