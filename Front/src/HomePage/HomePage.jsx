import React, {useEffect} from 'react';
import { useState } from 'react'
import styles from './HomePage.module.scss'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';
import sectionPhoto from './Group 329.svg'
import KnowMore from './KnowMore.svg'
import Start from './Start.svg'
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import FAQ from "./FAQ/FAQ.jsx";


export default function HomePage() {
    const [reasons, setReasons] = useState([]);
    const [services, setServices] = useState([]);


    useEffect(() => {
        fetch('http://localhost:3000/api/reasons')
            .then(res => res.json())
            .then(data => setReasons(data))
            .catch(err => console.error('Ошибка загрузки reason',err));
    }, []);

    useEffect(() => {
        fetch('http://localhost:3000/api/services')
            .then(res => res.json())
            .then(data => setServices(data))
            .catch(err => console.error('Ошибка загрузки reason',err));
    }, []);


    const HomePageCards = async () => {
        try{
            const response = await fetch('http://localhost:3000/api/reasons')
            const data = await response.json()
            setReasons(data)
        }catch(err){
            console.error('Ошибка загрузки reasons:', err)
        }
    }
    return (
        <>

            <main>
                <section className={styles.heroSection}>
                    <div className={styles.divHeroSection}>
                        <div className={styles.firsteHeroSection}>
                            <h1><span className={styles.spanH1_1firsteHeroSection}>DIGITAL SOLUTIONS<img src={Start} alt=""/></span><span className={styles.spanH1_2firsteHeroSection}>THAT DRIVE SUCCESS</span></h1>
                        </div>
                        <div className={styles.secondHeroSection}>
                            <p>At NexGen, we believe in the transformative power of digital solutions. Our team of experts is dedicated to helping <br/> businesses like yours thrive in the fast-paced digital landscape.</p>
                        </div>
                        <div className={styles.container}>
                            <Swiper
                                modules={[Autoplay]}
                                slidesPerView="auto"
                                spaceBetween={0}
                                loop={true}
                                speed={3800}
                                autoplay={{
                                    delay: 0,
                                    disableOnInteraction: false,
                                    reverseDirection: true,
                                }}
                                allowTouchMove={false}
                                className={styles.swiper}
                                wrapperClass={styles.swiperWrapper}
                                style={{ direction: 'rtl' }}
                            >
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>MARKETING</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>WEBSITE DESIGN</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>BRANDING</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>WEBSITE DEVELOPMENT</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>MOBILE APP DEVELOPMENT</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>DIGITAL</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>MARKETING</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>WEBSITE DESIGN</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>BRANDING</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>WEBSITE DEVELOPMENT</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>MOBILE APP DEVELOPMENT</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                                <SwiperSlide className={styles.slide}>
                                    <span className={styles.text}>DIGITAL</span>
                                    <span className={styles.dot}>•</span>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                    <div className={styles.divHeroSection}>
                        <img src={sectionPhoto} alt=""/>
                    </div>
                    <div className={styles.divHeroSection}>
                        <div>
                            <p>CLIENTS</p>
                            <h1>200+</h1>
                        </div>
                        <div>
                            <p>PROJECTS</p>
                            <h1>280+</h1>
                        </div>
                        <div>
                            <p>HAPPY CLIENTS</p>
                            <h1>100%</h1>
                        </div>
                        <div>
                            <p>FOLLOWER</p>
                            <h1>430K</h1>
                        </div>
                        <div>
                            <p>Years Of Experience</p>
                            <h1>10+</h1>
                        </div>
                        <Link to="/Home">
                            <div>
                                <img src={KnowMore} alt=""/>
                                <p>KNOW MORE</p>
                            </div>
                        </Link>

                    </div>
                </section>
                <section className={styles.reasonsSection}>
                    <h2 className={styles.reasonsTitle}>
                        REASONS TO CHOOSE NEXGEN FOR YOUR DIGITAL JOURNEY
                    </h2>
                    <div className={styles.reasonsGrid}>
                        {reasons.map( item => (
                            <div key={item.id} className={styles.reasonCard}>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <a href={item.learn_more_url} className={styles.learnMore}>
                                    Learn More ↗
                                </a>
                            </div>
                        ))}
                    </div>
                </section>
                <section className={styles.ServicesSection}>
                    <h2 className={styles.ServicesTitle}>Our Services</h2>
                    <div className={styles.ServicesGrid}>
                        {services.map( Services => (
                            <div key={Services.id} className={styles.ServicesCard}>
                                <div className={styles.ServicesCards}>
                                    <img src={Services.icon} alt=""/>
                                    <h3>{Services.title}</h3>
                                    <a href={Services.learn_more_url} className={styles.learnMore}>
                                        Learn More ↗
                                    </a>
                                </div>
                                <p>{Services.opis}</p>
                                <p>{Services.price}</p>
                            </div>
                        ))}
                    </div>
                </section>


        </main>
        </>
    )
}