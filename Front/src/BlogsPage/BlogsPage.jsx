import styles from "./assetsBlogs/Blogs.module.scss";

import {OurBlogs} from "./assetsBlogs/OurBlogsComponent.jsx"
export default function BlogsPage() {
    return (
        <>
        <main className={styles.HeroBlogs}>
            <OurBlogs/>
        </main>
        </>
    )
}