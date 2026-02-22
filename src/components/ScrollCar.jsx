import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const ScrollCar = () => {
    const containerRef = useRef();
    const carRef = useRef();
    const laneBgRef = useRef();
    const laneTextRef = useRef();

    // Card refs
    const card1Ref = useRef();
    const card2Ref = useRef();
    const card3Ref = useRef();
    const card4Ref = useRef();

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: '+=3000',
                scrub: 1,
                pin: true,
                anticipatePin: 1,
            },
        });

        // 1. Move Car completely off screen
        tl.to(carRef.current, {
            x: () => window.innerWidth + 100,
            ease: 'none',
            duration: 1, // Explicit duration 1s to map correctly against card timings
        }, 0);

        // 2. Expand Green Background Lane into the middle of the car (covers the black padding gap)
        tl.to(laneBgRef.current, {
            width: () => window.innerWidth + 200 + 120, // 120px offset
            ease: 'none',
            duration: 1,
        }, 0);

        // 3. Expand Text Mask strictly before the car actual edge (prevents text ghosting through windshield)
        tl.to(laneTextRef.current, {
            width: () => window.innerWidth + 400, // No offset, ends at left edge
            ease: 'none',
            duration: 1,
        }, 0);

        // 4. Sequential Card Reveals
        // Timings adjusted to: 20%, 40%, 70%, 90% as per user request
        tl.fromTo(card1Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1 }, 0.20);
        tl.fromTo(card2Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1 }, 0.40);
        tl.fromTo(card3Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1 }, 0.70);
        tl.fromTo(card4Ref.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.1 }, 0.90);

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="dashboard-container">
            <div className="track-section">

                {/* Stat Cards */}
                <div ref={card1Ref} className="stat-card card-lime top-left">
                    <span className="stat-value">58%</span>
                    <span className="stat-label">Increase in pick up point use</span>
                </div>

                <div ref={card2Ref} className="stat-card card-blue bottom-left">
                    <span className="stat-value">23%</span>
                    <span className="stat-label">Decreased in customer phone calls</span>
                </div>

                <div ref={card3Ref} className="stat-card card-dark top-right">
                    <span className="stat-value">27%</span>
                    <span className="stat-label">Increase in pick up point use</span>
                </div>

                <div ref={card4Ref} className="stat-card card-orange bottom-right">
                    <span className="stat-value">40%</span>
                    <span className="stat-label">Decreased in customer phone calls</span>
                </div>

                {/* The Road */}
                <div className="road-wrapper">
                    <div className="track-bg">
                        <div ref={laneBgRef} className="progress-lane-bg"></div>
                        <div ref={laneTextRef} className="progress-lane-text">
                            <div className="welcome-text">WELCOME ITZFIZZ</div>
                        </div>
                    </div>

                    <div ref={carRef} className="car top-view">
                        <img src="/car.png" alt="Orange Sports Car" />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ScrollCar;
