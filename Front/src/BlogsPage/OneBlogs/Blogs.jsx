import React from 'react';
import styles from './Blogs.module.scss'
import Start from '../../HomePage/Start.svg'

const BlogPost = () => {
    return (
        <>
            <div className={styles.blogPost}>
                <div className={styles.heroWrapper}>

                    {/* Левая часть */}
                    <div className={styles.firstHeroSection}>
                        <h1 className={styles.heroTitle}>

            <span className={styles.spanH1_1firsteHeroSection}>
              Mastering the Art

              <div className={styles.startProject}>
                <div className={styles.circleButton}>
                  <img
                      src={Start}
                      alt=""
                      className={styles.startIcon}
                  />
                </div>

              </div>
            </span>

                            <span className={styles.spanH1_2firsteHeroSection}>
              of Minimalistic Design
            </span>

                        </h1>
                    </div>

                    {/* Правая часть */}
                    <div className={styles.info}>

                        <div className={styles.infoItem}>
                            <div className={styles.infoLabel}>
                                AUTHOR
                            </div>

                            <div className={styles.infoValue}>
                                SOPHIA ROBERTS
                            </div>
                        </div>

                        <div className={styles.infoItem}>
                            <div className={styles.infoLabel}>
                                Published Date
                            </div>

                            <div className={styles.infoValue}>
                                25TH OCTOBER 2023
                            </div>
                        </div>

                        <div className={styles.infoItem}>
                            <div className={styles.infoLabel}>
                                Category
                            </div>

                            <div className={styles.infoValue}>
                                DESIGN
                            </div>
                        </div>

                        <div className={styles.infoItem}>
                            <div className={styles.infoLabel}>
                                Read Time
                            </div>

                            <div className={styles.infoValue}>
                                5 MINUTES
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <div className={styles.minimalismBlog}>



        {/* MAIN CONTENT */}
        <div className={styles.blogWrapper}>

            {/* LEFT CONTENT */}
            <div className={styles.blogContent}>

                {/* SECTION 1 */}
                <section className={styles.section}>

                    <h2 className={styles.sectionTitle}>
                        THE ESSENCE OF MINIMALISM IN DESIGN
                    </h2>

                    <div className={styles.sectionContent}>

                        <p className={styles.sectionParagraph}>
                            In the realm of design, the essence of minimalism lies in the deliberate choice to distill complexity
                            and convey a powerful message through simplicity. It's an art form that celebrates the beauty of space,
                            emphasizing the significance of each carefully chosen element. A minimalist design isn't about deprivation;
                            rather, it's a conscious decision to focus on the core, allowing the audience to engage with a visual
                            narrative that is both refined and impactful.
                        </p>

                        <p className={styles.sectionParagraph}>
                            As we explore the essence of minimalistic design, we uncover the subtle nuances that contribute to its allure.
                            The use of negative space, a hallmark of minimalism, creates breathing room within the composition, allowing
                            the viewer's gaze to rest and appreciate the inherent beauty of the design. The simplicity in form and color
                            becomes a canvas for expression, where every line and shade tells a story.
                        </p>

                        <p className={styles.sectionParagraph}>
                            At its core, minimalism in design challenges conventional notions, encouraging a shift from excess to essence.
                            It invites both creators and consumers to engage in a thoughtful dialogue with the visual elements.
                        </p>

                    </div>
                </section>

                {/* SECTION 2 */}
                <section className={styles.section}>

                    <h2 className={styles.sectionTitle}>
                        MINIMALISM BEYOND AESTHETICS
                    </h2>

                    <div className={styles.sectionContent}>

                        <p className={styles.sectionParagraph}>
                            Beyond its visually captivating exterior, minimalism is a design philosophy that permeates every aspect
                            of the creative process, extending its influence far beyond the surface.
                        </p>

                        <p className={styles.sectionParagraph}>
                            Minimalism, as a philosophy, challenges the notion that complexity is synonymous with sophistication.
                            It prompts designers to question the necessity of each element.
                        </p>

                    </div>
                </section>

                {/* SECTION 3 */}
                <section className={styles.section}>

                    <h2 className={styles.sectionTitle}>
                        PRACTICAL TIPS FOR MASTERING MINIMALISTIC DESIGN
                    </h2>

                    <div className={styles.sectionContent}>

                        <p className={styles.sectionParagraph}>
                            The journey to mastering minimalistic design involves a practical exploration of principles and techniques.
                        </p>

                        <p className={styles.sectionParagraph}>
                            Navigating the terrain of minimalistic design also involves a keen awareness of the power of negative space.
                        </p>

                        <p className={styles.sectionParagraph}>
                            Practical tips extend beyond the theoretical, delving into the day-to-day decisions that shape a minimalist design.
                        </p>

                    </div>
                </section>

            </div>

            {/* RIGHT SIDEBAR */}
            <div className={styles.rightSidebar}>

                {/* AUTHOR CARD */}
                <div className={styles.authorCard}>

                    <div className={styles.authorTop}>
                        <img
                            src="https://i.pravatar.cc/100"
                            alt=""
                            className={styles.authorAvatar}
                        />

                        <div>
                            <h4 className={styles.authorName}>
                                Wade Warren
                            </h4>

                            <p className={styles.authorRole}>
                                Art Director
                            </p>
                        </div>
                    </div>

                    <p className={styles.authorDescription}>
                        Crafting visual narratives that captivate and inspire,
                        weaving creativity into every chapter of the design journey.
                    </p>

                    <div className={styles.authorSocial}>
              <span className={styles.socialNick}>
                @wadewarren
              </span>

                        <span className={styles.socialArrow}>
                ↗
              </span>
                    </div>

                </div>

                {/* STATS CARD */}
                <div className={styles.statsCard}>

                    <div className={styles.statsItem}>
                        <div className={styles.statsLeft}>
                            ❤️
                        </div>

                        <div className={styles.statsRight}>
                            <p className={styles.statsTitle}>
                                LIKED BY
                            </p>

                            <p className={styles.statsNumber}>
                                2.6K
                            </p>
                        </div>
                    </div>

                    <div className={styles.statsItem}>
                        <div className={styles.statsLeft}>
                            ↗
                        </div>

                        <div className={styles.statsRight}>
                            <p className={styles.statsTitle}>
                                SHARED BY
                            </p>

                            <p className={styles.statsNumber}>
                                120
                            </p>
                        </div>
                    </div>

                </div>

            </div>

        </div>
        </div>
            <div>
                <div>
                    <div>
                        h2
                    </div>
                </div>
            </div>
            {/*{restItems.map((item) => (*/}
            {/*    <div key={item.id} className={styles.blogCard}>*/}
            {/*        <div className={styles.cardImageWrapper}>*/}
            {/*            <img*/}
            {/*                src={item.image} alt={item.title} className={styles.cardImage}/>*/}
            {/*        </div>*/}
            {/*        <div className={styles.cardContent}>*/}
            {/*            <h3 className={styles.cardTitle}>{item.title}</h3>*/}
            {/*            <p className={styles.cardDescription}>{item.description}</p>*/}
            {/*            <button className={styles.readButton}>*/}
            {/*                <span className={styles.arrow}>↗</span>READ FULL BLOG*/}
            {/*            </button>*/}
            {/*        </div>*/}
            {/*    </div>*/}
            {/*))}*/}


</>


    // <div className="blog-post">
        //     <div>
        //         <div className="firsteHeroSection">
        //             <h1><span className='spanH1_1firsteHeroSection'>DIGITAL SOLUTIONS<img src={Start} alt=""/></span><span className="spanH1_2firsteHeroSection">THAT DRIVE SUCCESS</span></h1>
        //         </div>
        //
        //         <div className="info">
        //             <div className="info-item">
        //                 <div className="info-label">AUTHOR</div>
        //                 <div className="info-value">SOPHIA ROBERTS</div>
        //             </div>
        //
        //             <div className="info-item">
        //                 <div className="info-label">Published Date</div>
        //                 <div className="info-value">25TH OCTOBER 2023</div>
        //             </div>
        //
        //             <div className="info-item">
        //                 <div className="info-label">Category</div>
        //                 <div className="info-value">DESIGN</div>
        //             </div>
        //
        //             <div className="info-item">
        //                 <div className="info-label">Read Time</div>
        //                 <div className="info-value">5 MINUTES</div>
        //             </div>
        //         </div>
        //     </div>
        //
        // </div>
    );
};

export default BlogPost;