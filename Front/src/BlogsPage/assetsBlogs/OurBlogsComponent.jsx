import {useEffect, useState} from "react";
import styles from "./Blogs.module.scss";
import {Link} from "react-router-dom";
import BlogPost from "../OneBlogs/Blogs.jsx";
// import {Link} from "react-router-dom";


export const OurBlogs = () => {
    const [activeTab, setActiveTab] = useState('design');
    const [blogs, setBlogs] = useState([]);

    const fetchData = async (category) => {
        let endpoint = '';
        if (category === 'design') endpoint = 'http://localhost:3000/api/design';
        if (category === 'business') endpoint = 'http://localhost:3000/api/business';
        if (category === 'development') endpoint = 'http://localhost:3000/api/development';

        const response = await fetch(endpoint);
        const result = await response.json();
        setBlogs(result);

    };

    useEffect(() => {
        fetchData(activeTab);
    }, [activeTab]);

    const firstItem = blogs[0];
    const restItems = blogs.slice(1, 4);

        // <div className={styles.main}>
        //     <div className={styles.title}>
        //         <h1>OUR BLOGS</h1>
        //
        //         <div className={styles.buttonBlogs}>
        //             <button onClick={() => setActiveTab('design')}>Дизайн</button>
        //             <button onClick={() => setActiveTab('business')} >Бизнес</button>
        //             <button onClick={() => setActiveTab('development')} >Разработка</button>
        //         </div>
        //     </div>
        //
        //
        //     <div className={styles.mapcont}>
        //         {blogs.map((item, index) => (
        //             <div key={item.id} >
        //                 <img src={item.image} alt=""/>
        //                 <h2>{item.title}</h2>
        //
        //                 {(item.category || item.read_time || item.author) && (
        //                     <div className={styles.categorBlogs} >
        //                         {item.category && <span>Category: <strong>{item.category}</strong></span>}
        //                         {item.read_time && <span style={{ marginLeft: 15 }}>Read Time: <strong>{item.read_time}</strong></span>}
        //                         {item.author && <span style={{ marginLeft: 15 }}>Author: <strong>{item.author}</strong></span>}
        //                     </div>
        //                 )}
        //
        //                 <p>
        //                     {item.description}
        //                 </p>
        //
        //                 <div>
        //                     <button >↗ READ FULL BLOG</button>
        //                     {item.published_date && (
        //                         <p >
        //                             Published Date: <strong>{item.published_date}</strong>
        //                         </p>
        //                     )}
        //                 </div>
        //             </div>
        //         ))}
        //     </div>
        // </div>
        // <div style={{ width: '98%', height:'95%',  display: 'flex', alignItems: 'center',flexDirection: 'column', justifyContent: 'space-between' }}>
        //     <div style={{ width: '100%', height: '163px', display: 'flex', justifyContent: 'space-between', alignItems:'center' , backgroundColor: 'rgba(26, 26, 26, 1)', marginBottom: '80px', padding:'30', borderRadius:'20px'}}>
        //         <h1 style={{ fontSize:'4.8rem', color:'white', width:'380px', display:'flex', justifyContent:'center' }}>OUR BLOGS</h1>
        //
        //         <div className={styles.buttonBlogs} style={{ display: 'flex', justifyContent: 'center', gap: 15,  }}>
        //             <button onClick={() => setActiveTab('design')}>Design</button>
        //             <button onClick={() => setActiveTab('business')}>Business</button>
        //             <button onClick={() => setActiveTab('development')}>Development</button>
        //         </div>
        //     </div>
        //

            {/* Grid с областями */}
        {/*    <div style={{*/}
        {/*        display: 'grid',*/}
        {/*        gridTemplateColumns: '1fr 1fr 1fr',*/}
        {/*        gridTemplateAreas: `*/}
        {/*  "top top top"*/}
        {/*  "bottom1 bottom2 bottom3"*/}
        {/*`,*/}
        {/*        gap: 30*/}
        {/*    }}>*/}
        {/*        /!* Верхний блок *!/*/}
        {/*        {firstItem && (*/}
        {/*            <div style={{*/}
        {/*                gridArea: 'top',*/}

        {/*                display: 'flex', justifyContent: 'space-between',*/}
        {/*                borderRadius: 12*/}
        {/*            }}>*/}
        {/*                <img style={{background:'rgba(15, 15, 15, 1)'}} src={firstItem.image} alt=""/>*/}
        {/*                <div style={{width:'66%',height:'100%', background: 'rgba(26, 26, 26, 1)', borderRadius:'20px', display:'flex', justifyContent:'center', alignItems: 'center', }}>*/}
        {/*                    <div style={{width:'95%',height:'90%',}}>*/}
        {/*                        <h2 style={{fontSize:'3rem', color:'white'}}>{firstItem.title}</h2>*/}
        {/*                        <div style={{width:'614px',height:'47px' ,color:'white', display:'flex', justifyContent:'spaceEvenly', alignItems: 'center'}}>*/}
        {/*                            <p style={{fontSize:'1.8rem', width: 'auto',*/}
        {/*                                height: '63px',*/}
        {/*                                padding: '18px 24px',*/}
        {/*                                backgroundColor: 'rgba(31, 31, 31, 1)',*/}
        {/*                                borderRadius: '12px',*/}
        {/*                                textAlign: 'center',*/}
        {/*                                fontWeight: '600',*/}
        {/*                                textDecoration: 'none',*/}
        {/*                                color: 'grey',*/}
        {/*                                border: 'none'*/}
        {/*                            }}> <span>Category:</span> {firstItem.category}</p>*/}
        {/*                            <p style={{fontSize:'1.8rem', width: 'auto',*/}
        {/*                                height: '63px',*/}
        {/*                                padding: '18px 24px',*/}
        {/*                                backgroundColor: 'rgba(31, 31, 31, 1)',*/}
        {/*                                borderRadius: '12px',*/}
        {/*                                textAlign: 'center',*/}
        {/*                                fontWeight: '600',*/}
        {/*                                textDecoration: 'none',*/}
        {/*                                color: 'grey',*/}
        {/*                                border: 'none'}}> <span>Read Time:</span> {firstItem.read_time}</p>*/}
        {/*                            <p style={{fontSize:'1.8rem', width: 'auto',*/}
        {/*                                height: '47px',*/}
        {/*                                padding: '10px 16px',*/}
        {/*                                backgroundColor: 'rgba(31, 31, 31, 1)',*/}
        {/*                                borderRadius: '12px',*/}
        {/*                                textAlign: 'center',*/}
        {/*                                textDecoration: 'none',*/}
        {/*                                color: 'grey',*/}
        {/*                                border: 'none',*/}
        {/*                                display:'flex'}}> <span>Author:</span> {firstItem.author}</p>*/}
        {/*                        </div>*/}
        {/*                        <p>{firstItem.description}</p>*/}
        {/*                        <button>READ FULL BLOG</button>*/}
        {/*                    </div>*/}

        {/*                </div>*/}

        {/*            </div>*/}
        {/*        )}*/}

        {/*        /!* Нижние блоки *!/*/}
        {/*        {restItems.map((item, index) => (*/}
        {/*            <div key={item.id} style={{*/}
        {/*                gridArea: `bottom${index + 1}`,*/}
        {/*                background: 'rgba(26, 26, 26, 1)',*/}
        {/*                padding: 20,*/}
        {/*                borderRadius: 12,*/}
        {/*                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'*/}
        {/*            }}>*/}
        {/*                <img src={restItems.image} alt=""/>*/}
        {/*                <h3>{item.title}</h3>*/}
        {/*                <p>{item.description}</p>*/}
        {/*                <button>READ FULL BLOG</button>*/}
        {/*            </div>*/}
        {/*        ))}*/}
        {/*    </div>*/}
        {/*</div>*/}
  return (
    <div className={styles.container}>
        <div className={styles.titleBlogs}>
            <h1 className={styles.title}>OUR BLOGS</h1>
            <div className={styles.tabs}>
                <button
                    className={`${styles.tabButton} ${activeTab === 'design' ? styles.activeTab : ''}`} onClick={() => setActiveTab('design')}>Design</button>
                <button
                    className={`${styles.tabButton} ${activeTab === 'business' ? styles.activeTab : ''}`} onClick={() => setActiveTab('business')}>business</button>
                <button
                    className={`${styles.tabButton} ${activeTab === 'development' ? styles.activeTab : ''}`} onClick={() => setActiveTab('development')}>development</button>
            </div>
        </div>


      <div className={styles.blogGrid}>
        {firstItem && (
          <div className={styles.heroWrapper}>

              <div className={styles.heroImageWrapper}>
                <img
                  src={firstItem.image} alt={firstItem.title} className={styles.heroImage}/>
              </div>

              <div className={styles.heroContent}>
                  <h2 className={styles.heroTitle}>{firstItem.title}</h2>
                <div className={styles.meta}>
                  <span className={styles.metaItem}>Category • {firstItem.category}</span>
                    <span className={styles.metaItem}>Read Time • {firstItem.read_time}</span>
                  <span className={styles.metaItem}>Author • {firstItem.author}</span>
                </div>
                <p className={styles.heroDescription}>{firstItem.description}</p>
                <div className={styles.heroBottom}>
                  <Link className={styles.readButton} to='/BlogPost'>
                    <span className={styles.arrow}>↗</span>READ FULL BLOG</Link>
                  <p className={styles.date}>Published Date<span>7TH FEBRUARY 2023</span>
                  </p>
                </div>
              </div>

          </div>
        )}

        {restItems.map((item) => (
          <div key={item.id} className={styles.blogCard}>
            <div className={styles.cardImageWrapper}>
              <img
                src={item.image} alt={item.title} className={styles.cardImage}/>
            </div>
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDescription}>{item.description}</p>
              <button className={styles.readButton}>
                <span className={styles.arrow}>↗</span>READ FULL BLOG
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

