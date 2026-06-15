import { Sora } from "next/font/google";
import Head from "next/head";

import Header from "../components/Header";
import Nav from "../components/Nav";
import TopLeftImg from "../components/TopLeftImg";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const Layout = ({ children }) => {
  return (
    <main className={`page bg-site text-white bg-cover bg-no-repeat ${sora.variable} font-sora relative`}>
      <Head>
        <title>Alok Chakraborty | Software Developer</title>
        <meta name="description" content="Portfolio of Alok Chakraborty — CS undergraduate building full-stack, Android, and AI-powered applications." />
        <meta name="keywords" content="alok chakraborty, full-stack developer, android developer, java, python, react, fastapi, ai, nlp, portfolio, kolkata" />
        <meta name="author" content="Alok Chakraborty" />
        <meta name="theme-color" content="#e68e2e" />
      </Head>

      <TopLeftImg />
      <Nav />
      <Header />

      {children}
    </main>
  );
};

export default Layout;
