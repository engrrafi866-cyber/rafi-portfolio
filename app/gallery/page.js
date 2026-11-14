import PageLayout from "../../components/PageLayout";

export const metadata = {
  title: "Gallery",
  description: "Travel photographs and personal memories from Rajshahi."
};

const photos = [
  {
    src: "https://rafi984.wordpress.com/wp-content/uploads/2026/11/i-love-rajshahi-riverfront-01.jpg",
    title: "I Love Rajshahi – Riverfront Visit",
    category: "Travel & Memories",
    caption: "রাজশাহীর নদীতীরের পরিবেশে ‘I Love Rajshahi’ সাইনবোর্ডের সামনে একটি স্মরণীয় মুহূর্ত।",
    description: "রাজশাহীর নদীতীরবর্তী পরিবেশে ‘I Love Rajshahi’ সাইনবোর্ডের সামনে ধারণ করা একটি ভ্রমণ-স্মৃতি। শহরের পরিচিত পরিবেশ, খোলা আকাশ এবং নদীর পাশের দৃশ্য এই ছবিতে ফুটে উঠেছে।",
    alt: "A visitor standing in front of the I Love Rajshahi sign beside the riverside in Rajshahi."
  },
  {
    src: "https://rafi984.wordpress.com/wp-content/uploads/2026/11/i-love-rajshahi-sign-02.jpg",
    title: "I Love Rajshahi – City Sign",
    category: "Travel & Memories",
    caption: "‘I Love Rajshahi’—নিজ শহরের প্রতি ভালোবাসার একটি ছবি।",
    description: "রাজশাহীর ‘I Love Rajshahi’ সাইনবোর্ডের সামনে ধারণ করা দ্বিতীয় একটি ছবি। এটি শহরের প্রতি ভালোবাসা ও ব্যক্তিগত ভ্রমণ-স্মৃতির অংশ হিসেবে গ্যালারিতে রাখা হয়েছে।",
    alt: "A visitor standing beneath the large I Love Rajshahi sign."
  }
];

export default function GalleryPage() {
  return (
    <PageLayout
      eyebrow="PHOTOGRAPHS & MOMENTS"
      title="Gallery"
      intro="A growing collection of places, experiences, and personal memories."
    >
      <section className="gallery-intro">
        <span className="gallery-category">TRAVEL & MEMORIES</span>
        <h2>I Love Rajshahi</h2>
        <p>রাজশাহীর প্রতি ভালোবাসা আর নদীতীরের কিছু স্মরণীয় মুহূর্ত—এই অ্যালবামে রাখা হলো।</p>
      </section>

      <div className="gallery-grid">
        {photos.map((photo) => (
          <article className="gallery-card" key={photo.src}>
            <a
              className="gallery-image-link"
              href={photo.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open full-size image: ${photo.title}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width="864"
                height="1536"
                loading="lazy"
              />
              <span className="gallery-open-label">VIEW FULL IMAGE ↗</span>
            </a>
            <div className="gallery-card-copy">
              <span className="gallery-card-category">{photo.category}</span>
              <h3>{photo.title}</h3>
              <p className="gallery-caption">{photo.caption}</p>
              <p>{photo.description}</p>
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
