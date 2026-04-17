
import { startTransition, useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import { Route, Routes, useLocation } from 'react-router-dom';
import TransitionLayer from './components/TransitionLayer';
import ResidentDetail from './components/details/ResidentDetail';
import SmoothScrollProvider, { useLenis } from './components/SmoothScrollProvider';


function AppContent() {

  const lenisRef = useLenis();
  const contentWrapperRef = useRef(null)
  const bgRefs = useRef([]);
  const contentRefs = useRef([]);


  const addToRefs = (el, refArray) => {
    if (el && !refArray.current.includes(el)) {
      refArray.current.push(el);
    }
  };


  // page transitions
  const location = useLocation();

  const [displayLocation, setDisplayLocation] = useState(location);
  const [nextLocation, setNextLocation] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevIndex = useRef(window.history.state?.idx || 0);
  const [direction, setDirection] = useState(1);


  useEffect(() => {
    const currentIndex = window.history.state?.idx || 0;
    const newDirection = currentIndex > prevIndex.current ? 1 : currentIndex < prevIndex.current ? -1 : direction;
    prevIndex.current = currentIndex;

    if (location.pathname !== displayLocation.pathname && !isAnimating) {
      startTransition(() => {
        setDirection(newDirection);
        setNextLocation(location);
        setIsAnimating(true);
      });
    }
  }, [location, isAnimating, displayLocation, direction]);

  const renderRoutes = (loc) => (
    <Routes location={loc}>
      <Route path="/" element={<Home addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />} />
      <Route path="/about" element={<About addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />} />
      <Route path="/contact" element={<Contact addToRefs={addToRefs} bgRefs={bgRefs} contentRefs={contentRefs} />} />
      <Route path="/details" element={<ResidentDetail />} />
    </Routes>
  );

  return (
    <main className='w-full overflow-x-hidden'>
      <Navbar
        contentWrapperRef={contentWrapperRef}
        bgRefs={bgRefs}
        contentRefs={contentRefs}
      />

      <div ref={contentWrapperRef} >
        <div className="absolute inset-0">
          {renderRoutes(displayLocation)}
        </div>

        {/* TRANSITION LAYER */}
        {isAnimating && nextLocation && (
          <TransitionLayer
            key={nextLocation.pathname}
            direction={direction}
            onFinish={() => {
              lenisRef?.current?.scrollTo(0, { immediate: true });
              setDisplayLocation(nextLocation);
              setNextLocation(null);
              setIsAnimating(false);
            }}
          >
            {renderRoutes(nextLocation)}
          </TransitionLayer>
        )}
      </div>
    </main>
  );
}

function App() {
  return (
    <SmoothScrollProvider>
      <AppContent />
    </SmoothScrollProvider>
  );
}

export default App
