import BookReader from "../../components/java-book/BookReader";
import Footer from "../../components/layout/Footer";
import Navbar from "../../components/layout/Navbar";
import "../../styles/javaBook.css";

function JavaBook() {
  return (
    <div className="site-wrapper java-book-site">
      <Navbar />

      <main className="java-book-main">
        <section className="java-book-intro">
          <span className="java-book-intro__label">
            Learn Java step by step
          </span>

          <h1>Read Practical Java Online</h1>

          <p>
            Learn Java through simple explanations,
            practical examples and interview-focused
            concepts. Turn each page just like a real
            book.
          </p>
        </section>

        <BookReader />
      </main>

      <Footer />
    </div>
  );
}

export default JavaBook;