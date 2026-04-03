import React, { useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export function BeforeAfterGallery() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    
    const container = event.currentTarget;
    const rect = container.getBoundingClientRect();
    
    let clientX;
    if ('touches' in event) {
      clientX = event.touches[0].clientX;
    } else {
      clientX = event.clientX;
    }
    
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-teal font-bold tracking-wider uppercase text-sm mb-3">Real Results</h2>
          <h3 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
            See the Difference
          </h3>
          <p className="text-lg text-gray-600">
            Slide to see the transformation. We take pride in our attention to detail and delivering a spotless clean every time.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div 
            className="relative h-[400px] md:h-[500px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none shadow-xl"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* After Image (Background) */}
            <div className="absolute inset-0 w-full h-full">
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
                alt="Clean kitchen" 
                className="w-full h-full object-cover"
                draggable="false"
              />
              <div className="absolute top-4 right-4 bg-brand-teal text-white px-3 py-1 rounded-md font-medium text-sm shadow-sm">
                After
              </div>
            </div>

            {/* Before Image (Foreground, clipped) */}
            <div 
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1584622781564-1d987f7333c1?q=80&w=2070&auto=format&fit=crop" 
                alt="Messy kitchen" 
                className="absolute inset-0 w-full h-full object-cover max-w-none"
                style={{ width: '100vw', maxWidth: '896px' }} // max-w-4xl is 896px
                draggable="false"
              />
              <div className="absolute top-4 left-4 bg-gray-800 text-white px-3 py-1 rounded-md font-medium text-sm shadow-sm">
                Before
              </div>
            </div>

            {/* Slider Handle */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.3)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-brand-teal">
                <ArrowLeftRight className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <p className="text-center text-sm text-gray-500 mt-4">
            Drag the slider to compare before and after.
          </p>
        </div>
      </div>
    </section>
  );
}
