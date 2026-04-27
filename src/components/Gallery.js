function Gallery() {
  const images = [
    {
      before: "https://images.unsplash.com/photo-1581578731548-c64695cc6952",
      after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
    },
    {
      before: "https://images.unsplash.com/photo-1599423300746-b62533397364",
      after: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c"
    }
  ];

  return (
    <div id="gallery" className="section">
      <h2>Before & After Work</h2>

      {images.map((img, i) => (
        <div key={i}>
          <img src={img.before} alt="before" />
          <img src={img.after} alt="after" />
        </div>
      ))}
    </div>
  );
}

export default Gallery; 