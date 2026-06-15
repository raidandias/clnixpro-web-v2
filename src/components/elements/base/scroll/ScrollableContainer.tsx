import React, { useRef, useState, useEffect } from "react";

type ScrollableContainerProps = {
  children: React.ReactNode;
  maxHeight?: number; // Prop opcional para altura máxima (em pixels)
};

const ScrollableContainer: React.FC<ScrollableContainerProps> = ({ children, maxHeight = 300 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(false);

  const checkScrollability = () => {
    const container = containerRef.current;
    if (container) {
      setIsScrollable(container.scrollHeight > container.clientHeight);
    }
  };

  const handleScroll = () => {
    const container = containerRef.current;
    if (container) {
      setIsAtBottom(container.scrollTop + container.clientHeight >= container.scrollHeight);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    checkScrollability();
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, [children]);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className={`space-y-4 overflow-y-auto overflow-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
        style={{ maxHeight: `${maxHeight}px` }}
      >
        {children}
      </div>
      {isScrollable && !isAtBottom && (
        <button
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce bg-blue-500 text-white rounded-full px-4 py-2"
          onClick={() => {
            containerRef.current?.scrollTo({
              top: containerRef.current.scrollHeight,
              behavior: "smooth",
            });
          }}
        >
          ↓
        </button>
      )}
    </div>
  );
};

export default ScrollableContainer;
