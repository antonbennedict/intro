import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';

export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>I'm Anton, a third-year BSIT student at the University of the Assumption. I'm passionate about web development and constantly learning new technologies like React and Next.js.</p>

        <h2>When you think about a "perfect" website, are you more drawn to how it (UI/UX, animations, layouts) or how it (databases, user authentication, logic)? Explain why.</h2>
        <p>
          I am more inclined towards UI/UX, animations, and layout as I feel that the visualization aspect and interaction with the site play an important role in making a site successful. A good user interface helps in improving usability and giving a more interactive experience to users. Though, logic and database concepts play a very important role in making something functional, for me, a good visualization aspect can work wonders.
        </p>

        <h2>Are there specific technologies or frameworks you are eager to learn (e.g., React, Tailwind CSS, Node.js, Next.js)?</h2>
        <p>
         I'm particularly excited to dig deeper into Next.js and Tailwind CSS. Next.js makes building React applications with server-side rendering and static site generation much easier. Because of this, I would love to learn its advanced features a little bit more. Tailwind CSS is an amazing utility-first CSS framework; it allows for quick, responsive designs out of the box with very little effort.
        </p>

        <h2>What is one specific feature you’ve seen on a modern website that you’ve always wondered how to build?</h2>
        <p>
          I have often questioned how one can create an image gallery that can change images dynamically according to the preferences of the visitor using lazy loading to make it work efficiently in terms of performance. The functionality that images can load only when they are in view is a technology that I need to master.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}
