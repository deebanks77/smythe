import Image from "next/image";

const products = [
  ["Cashmere Cowl", "₦311,600", "/images/product-1.jpg"],
  ["Leather Tassel Belt", "₦311,600", "/images/product-2.jpg"],
  ["Wool Tailored Coat", "₦628,300", "/images/product-3.jpg"],
  ["Checked Flannel Jacket", "₦511,000", "/images/product-4.jpg"],
  ["Signature Silk Blouse", "₦248,000", "/images/product-5.jpg"],
  ["Evening Column Dress", "₦489,500", "/images/product-6.jpg"],
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="7" r="4" />
      <path d="M4.5 21c.8-5 3.3-7.5 7.5-7.5s6.7 2.5 7.5 7.5" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h14l-1.2 12H6.2L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      <circle cx="17.5" cy="20" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <a className="brand" href="#" aria-label="Smythe home">
          SMYTHE
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#">NEW ARRIVALS</a>
          <a href="#products">SHOP</a>
          <a href="#discover">SMYTHeHOUSE</a>
          <a href="#discover">DISCOVER</a>
        </nav>
        <div className="tools">
          <form className="search" role="search">
            <SearchIcon />
            <input aria-label="Search" placeholder="SEARCH" />
          </form>
          <button aria-label="Account">
            <PersonIcon />
          </button>
          <button className="bag" aria-label="Shopping bag">
            <BagIcon />
            <b>0</b>
          </button>
        </div>
      </header>

      <section className="edition">
        <div className="editionTabs">
          <b>Fall 2026</b>
          <a href="#products">Pre Fall 2026</a>
        </div>
        <div className="productRail">
          {products.map(([name, price, image]) => (
            <article className="productCard" key={name}>
              <a href="#">
                <img src={image} alt={name} />
              </a>
              <h2>{name}</h2>
              <p>{price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="holiday" id="discover">
        <img
          src="/images/hero.jpg"
          alt="Smythe Holiday 2026 campaign"
        />
        <div className="holidayCopy">
          <h1>Holiday 2026</h1>
          <div>
            <a href="#products">Shop Now</a>
            <a href="#discover">Explore the Lookbook</a>
          </div>
        </div>
      </section>

      <section className="storyTiles">
        <a href="#">
          <img src="/images/stores.jpg" alt="Our stores" />
          <strong>OUR STORES</strong>
        </a>
        <a href="#">
          <img src="/images/collab.jpg" alt="Smythe collaborations" />
          <strong>COLLABORATIONS</strong>
        </a>
      </section>

      <section className="gallery" id="products">
        <button className="galleryArrow left" aria-label="Previous">
          ‹
        </button>
        <div className="galleryTrack">
          {[
            "/images/product-2.jpg",
            "/images/product-5.jpg",
            "/images/collab.jpg",
            "/images/product-3.jpg",
            "/images/product-4.jpg",
          ].map((image, index) => (
            <img
              src={image}
              alt={`Smythe editorial ${index + 1}`}
              key={image}
            />
          ))}
        </div>
        <button className="galleryArrow right" aria-label="Next">
          ›
        </button>
      </section>

      <nav className="shopLinks" aria-label="Shopping links">
        {[
          "Shop Blazers",
          "The Art of Suiting",
          "Featured Collections",
          "Everyday Wardrobe",
          "More Ways to Shop",
        ].map((item) => (
          <a href="#products" key={item}>
            {item} <span>⌄</span>
          </a>
        ))}
      </nav>

      <footer>
        <div className="footerBrand">
          <div className="brand footerLogo">SMYTHE</div>
          <p>
            Perfecting the women&apos;s blazer since 2004. SMYTHE has grown into
            a multi-faceted fashion brand with a six sense for contemporary style.
          </p>
        </div>
        <div className="footerLinks">
          <h3>Company</h3>
          <a href="#">Our Story</a>
          <a href="#">Where to Buy SMYTHE</a>
          <a href="#">FAQ</a>
          <a href="#">Contact Us</a>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">Careers</a>
          <a href="#">Privacy Policy</a>
        </div>
        <form className="newsletter">
          <h3>Newsletter</h3>
          <label>
            <input
              aria-label="Email address"
              placeholder="Your email"
            />
            <button>SUBSCRIBE</button>
          </label>
        </form>
      </footer>
    </main>
  );
}
