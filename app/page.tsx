export default function Home() {

  const products = [
    { name: "Leather Bag", price: 1200, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3" },
    { name: "Hand Bag", price: 999, image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0" },
    { name: "Office Bag", price: 1499, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa" },
    { name: "Backpack", price: 799, image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519" },
    { name: "Stylish Bag", price: 1299, image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887" },
    { name: "Travel Bag", price: 1899, image: "https://images.unsplash.com/photo-1591348278863-a8fb3887e2aa" }
  ];

  return (
    <>
      {/* HEADER */}
      <header className="header">
        <div className="nav">
          <div className="logo">LOGO</div>

          <div className="menu">
            <span>SHOP</span>
            <span>SKILLS</span>
            <span>STORIES</span>
            <span>ABOUT</span>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Explore our latest collection</p>
      </section>

      {/* MAIN */}
      <div className="main">

        {/* SIDEBAR */}
        <aside className="sidebar">
          <h3>Filters</h3>
          <div className="filter-item">Category</div>
          <div className="filter-item">Price</div>
          <div className="filter-item">Brand</div>
          <div className="filter-item">Size</div>
        </aside>

        {/* PRODUCTS */}
        <section className="products">
          {products.map((item) => (
            <div className="card" key={item.name}>
              <img src={item.image} alt={`${item.name} product image`} />
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>
          ))}
        </section>

      </div>
    </>
  );
}