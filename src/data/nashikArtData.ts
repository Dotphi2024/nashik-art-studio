export interface HeroSlide {
  id: number;
  image: string;
  tagLine: string;
  title: string;
  text: string;
  ctaHref: string;
}

export interface ArtworkItem {
  id: number;
  image: string;
  title: string;
  medium: string;
  size: string;
  artistName: string;
  artistHref: string;
  price: number;
  likes: number;
  views: number;
  addToCartHref: string;
}

export interface GenreItem {
  id: number;
  title: string;
  icon: string;
  href: string;
}

export interface EventTab {
  key: "current" | "upcoming" | "past";
  number: string;
  label: string;
  message: string;
}

export interface FunFactItem {
  id: string;
  count: string;
  suffix?: string;
  label: string;
  sublabel: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  designation: string;
  image: string;
  text: string;
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  href: string;
}

export interface AdItem {
  id: number;
  image: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  current?: boolean;
  children?: { label: string; href: string }[];
}

export const ASSETS = {
  logo: "https://nashikartfoundation.com/demo/assets/images/resources/logo.png",
  sideMenuLogo:
    "https://nashikartfoundation.com/demo/assets/img/cf25711a78d50f5bbd02238215066038.png",
  aboutImage1:
    "https://nashikartfoundation.com/demo/assets/img/45FLKV_qIbTR5_VpfdL3_lVcMe6_416706.jpg",
  aboutImage2:
    "https://nashikartfoundation.com/demo/assets/img/Y3I2ch_t2SgU7_4JNgXW_3cw8iM_626123.jpg",
  videoPoster:
    "https://nashikartfoundation.com/demo/assets/img/0d29c44b8daacb4ff66d78312bd200dd.jpg",
  videoUrl: "https://www.youtube.com/watch?v=H3uc-lPhXN0",
  youtubeEmbedUrl: "https://www.youtube.com/embed/H3uc-lPhXN0?autoplay=1",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", current: true },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Us", href: "/about" },
      {
        label: "Vision/Mission",
        href: "https://nashikartfoundation.com/demo/home/vision_mission",
      },
      {
        label: "History",
        href: "https://nashikartfoundation.com/demo/home/history",
      },
    ],
  },
  {
    label: "Membership",
    href: "/membership",
  },
  {
    label: "Artists",
    href: "/artists",
  },
  {
    label: "Gallery",
    href: "/gallery",
    children: [
      {
        label: "Gallery",
        href: "/gallery",
      },
      {
        label: "Videos",
        href: "https://nashikartfoundation.com/demo/all-videos/0/0",
      },
    ],
  },
  {
    label: "Blog",
    href: "/blog",
    children: [
      {
        label: "English Blog",
        href: "https://nashikartfoundation.com/demo/all_english_blog",
      },
      {
        label: "Marathi Blog",
        href: "https://nashikartfoundation.com/demo/all_marathi_blog",
      },
    ],
  },
  {
    label: "Events",
    href: "/events",
    children: [
      {
        label: "Virtual Events",
        href: "https://nashikartfoundation.com/demo/Virtual-event",
      },
      {
        label: "Events",
        href: "https://nashikartfoundation.com/demo/event-news",
      },
      {
        label: "Local Events",
        href: "https://nashikartfoundation.com/demo/local-event",
      },
      {
        label: "Weekly Events",
        href: "https://nashikartfoundation.com/demo/weekly-event",
      },
      {
        label: "Monthly Events",
        href: "https://nashikartfoundation.com/demo/monthly-event",
      },
      {
        label: "Yearly Events",
        href: "https://nashikartfoundation.com/demo/yearly-event",
      },
      {
        label: "Memorable Events",
        href: "https://nashikartfoundation.com/demo/memorable-event",
      },
      {
        label: "News Events",
        href: "https://nashikartfoundation.com/demo/news-event",
      },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    image:
      "https://nashikartfoundation.com/demo/assets/img/banner/a5022ec924fb407771ce9523c8c8382b.jpg",
    tagLine: "!",
    title: ".",
    text: ".",
    ctaHref: "#collections",
  },
  {
    id: 2,
    image:
      "https://nashikartfoundation.com/demo/assets/img/banner/bdf267f3972451193d7e26ed0519a5b4.jpg",
    tagLine: "Art Promotion!",
    title: "World’s Leading Museum of History Over 2.3 k Collection.",
    text: "Let Your Inner Light Grow With the Silence of History.",
    ctaHref: "#collections",
  },
  {
    id: 4,
    image:
      "https://nashikartfoundation.com/demo/assets/img/banner/91d71d0fabe66acea9647fafbe8034ff.jpg",
    tagLine: "Art Education!",
    title: "Discover the Treasures of Indian Soil .",
    text: "US Based Historical & Art Musium Founded By Jorge Mckey in 1969.",
    ctaHref: "#about",
  },
  {
    id: 6,
    image:
      "https://nashikartfoundation.com/demo/assets/img/banner/a799a18cef03bb3f9918e1ba68fec83e.jpg",
    tagLine: "Art Conservation !",
    title: "One of the Finest Collections of Indian Sculpture Art.",
    text: "Through November 12 (Tuesday) - 18 (Monday), 2019..",
    ctaHref: "#events",
  },
];

export const SPECIAL_COLLECTIONS: ArtworkItem[] = [
  {
    id: 15,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/ec1e6415f11b9dd2f3219c9699431688.jpg",
    title: "MS Machined Components",
    medium: "Photograph",
    size: "9x6",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 10,
    likes: 175,
    views: 11,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/15/image",
  },
  {
    id: 28,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/ba7e9329d85edcf6aa1ae9e81f9e7765.jpg",
    title: "123",
    medium: "Oil on Canvas",
    size: "20x10",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 300,
    likes: 135,
    views: 13,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/28/image",
  },
  {
    id: 3,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/39d739fcedd3306ad8f0adee0ae9f7e0.jpg",
    title: "Brushess",
    medium: "Test",
    size: "12",
    artistName: "",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/141",
    price: 500,
    likes: 10,
    views: 29,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/3/image",
  },
  {
    id: 27,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/145f5576c7b3aaaa2b865533e2e810e8.jpg",
    title: "ABC",
    medium: "Oil on Canvas",
    size: "15x20",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 500,
    likes: 35,
    views: 7,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/27/image",
  },
  {
    id: 29,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/4c41ab0d249543ed644ce7ddf1502175.jpg",
    title: "XYZ",
    medium: "Oil on Canvas",
    size: "20x10",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 300,
    likes: 7,
    views: 12,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/29/image",
  },
  {
    id: 30,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/c592f7d98c519decf5c14b86bb759adf.jpg",
    title: "EFG",
    medium: "Oil on Canvas",
    size: "20x12",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 250,
    likes: 35,
    views: 31,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/30/image",
  },
  {
    id: 31,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/e259ea0058cc32b66329e572eaa974ed.jpg",
    title: "KLM",
    medium: "Oil on Canvas",
    size: "20x12",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 300,
    likes: 116,
    views: 49,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/31/image",
  },
  {
    id: 17,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/2931eca690ec8edf155182a2889dc5d1.jpg",
    title: "Landscape",
    medium: "Digital Painting",
    size: "9x9",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 350,
    likes: 1,
    views: 11,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/17/image",
  },
  {
    id: 19,
    image:
      "https://nashikartfoundation.com/demo/assets/img/photo_gallery/photos/731bf0ed41c562f029539f40bd1bf441.jpg",
    title: "Boat",
    medium: "Digital Painting",
    size: "6x6",
    artistName: "Sachin Patil",
    artistHref: "https://nashikartfoundation.com/demo/home/artists/150",
    price: 500,
    likes: 88,
    views: 9,
    addToCartHref: "https://nashikartfoundation.com/demo/addToCart/19/image",
  },
];

export const GENRES: GenreItem[] = [
  {
    id: 73,
    title: "Photography",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/32c524fb0cc55486392be0e930b1c25e.png",
    href: "https://nashikartfoundation.com/demo/all_collection/73/0/0",
  },
  {
    id: 74,
    title: "Sketch",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/b6381fa3752da044925b82d0e68d9e40.png",
    href: "https://nashikartfoundation.com/demo/all_collection/74/0/0",
  },
  {
    id: 75,
    title: "Acrylic",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/bf4101c834a288a30421ccb4b79dff46.png",
    href: "https://nashikartfoundation.com/demo/all_collection/75/0/0",
  },
  {
    id: 76,
    title: "Oil Painting",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/dc0bdc890292031f237e5a31fb2d16db.png",
    href: "https://nashikartfoundation.com/demo/all_collection/76/0/0",
  },
  {
    id: 77,
    title: "Water Color",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/7fd9606560e88735b84abcfa141a865c.png",
    href: "https://nashikartfoundation.com/demo/all_collection/77/0/0",
  },
  {
    id: 78,
    title: "Sculpture",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/29d704124d9fe2de7bda73337584567b.png",
    href: "https://nashikartfoundation.com/demo/all_collection/78/0/0",
  },
  {
    id: 87,
    title: "Collage",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/2c726976c867fd42a2d62d60ac9e77ca.jpg",
    href: "https://nashikartfoundation.com/demo/all_collection/87/0/0",
  },
  {
    id: 91,
    title: "Digital Art Work",
    icon: "https://nashikartfoundation.com/demo/assets/img/photo_gallery/0c29009d15eb83dedbf85c65af4ea0a4.png",
    href: "https://nashikartfoundation.com/demo/all_collection/91/0/0",
  },
];

export const EVENT_TABS: EventTab[] = [
  {
    key: "current",
    number: "01.",
    label: "Current",
    message: "Due To Covid-19 Event Are Closed.",
  },
  {
    key: "upcoming",
    number: "02.",
    label: "Upcoming",
    message: "Due To Covid-19 Event Are Closed.",
  },
  {
    key: "past",
    number: "03.",
    label: "Past",
    message: "Due To Covid-19 Event Are Closed.",
  },
];

export const FUN_FACTS: FunFactItem[] = [
  {
    id: "exhibitions",
    count: "246",
    label: "Exhibitions",
    sublabel: "Has Been Held",
  },
  {
    id: "visitors",
    count: "93",
    suffix: "k",
    label: "Visitors",
    sublabel: "In Last Year",
  },
  {
    id: "awards",
    count: "106",
    label: "Awards",
    sublabel: "Have Received",
  },
  {
    id: "collections",
    count: "15",
    suffix: "k",
    label: "Collections",
    sublabel: "Of Art & Designs",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: "Calvin Curtis",
    designation: "California",
    image:
      "https://nashikartfoundation.com/demo/assets/img/feedback/f6e2718af6a774ac70aef00be8e137c0.jpg",
    text: "Wonderful Exhibit. Great presentation with a lot of interesting things I did not know about Egypt. There is always something to learn!",
  },
  {
    id: 2,
    name: "Tillie Buchanan",
    designation: "California",
    image:
      "https://nashikartfoundation.com/demo/assets/img/feedback/c365be59822b41bce4a283bf1ad19ec5.jpg",
    text: "Wonderful Exhibit. Great presentation with a lot of interesting things I did not know about Egypt. There is always something to learn!",
  },
  {
    id: 3,
    name: "Glen Ford",
    designation: "California",
    image:
      "https://nashikartfoundation.com/demo/assets/img/feedback/57935c3a51645dd5e2aec8799a98b396.jpg",
    text: "Wonderful Exhibit. Great presentation with a lot of interesting things I did not know about Egypt. There is always something to learn!",
  },
];

export const MARATHI_BLOGS: BlogPost[] = [
  {
    id: 3,
    title: "नदीच्या काठावर वसलेले",
    author: "Admin",
    category: "Press Release",
    date: "27.03.2024",
    excerpt:
      "गोदावरी नदीच्या काठावर वसलेले, सोमेश्वर मंदिर नाशिकमधील सर्वात प्राचीन पवित्र मंदिरांपैकी एक आहे. हे भगवान शिव यांना समर्पित आहे आणि ते नेत्रदीपक पार्श्वभूमी आणि शांत वातावरणासाठी प्रसिध्द आहे. येथे भगवान हनुमानाची एक मूर्ती...",
    image:
      "https://nashikartfoundation.com/demo/assets/img/blog_images/ab189447429f428f10fde0c309de0ffb.jpg",
    href: "https://nashikartfoundation.com/demo/marathi_blog_details/3",
  },
];

export const ADVERTISEMENTS: AdItem[] = [
  {
    id: 4,
    image:
      "https://nashikartfoundation.com/demo/assets/img/news_images/73bc00ef5278e853ec3e9fcd2951f8af.jpg",
    href: "https://nashikartfoundation.com/demo/advertisment_details/4",
  },
  {
    id: 3,
    image:
      "https://nashikartfoundation.com/demo/assets/img/news_images/0e2650c4875cff1db616cb6ecada5644.jpg",
    href: "https://nashikartfoundation.com/demo/advertisment_details/3",
  },
  {
    id: 2,
    image:
      "https://nashikartfoundation.com/demo/assets/img/news_images/9f3d777cdb56a68e1de7b0e1927d417d.jpg",
    href: "https://nashikartfoundation.com/demo/advertisment_details/2",
  },
  {
    id: 1,
    image:
      "https://nashikartfoundation.com/demo/assets/img/news_images/c8d1b1e6c3fbf03cf7fb48a897bc78e4.jpg",
    href: "https://nashikartfoundation.com/demo/advertisment_details/1",
  },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Gallery",
    href: "/gallery",
  },
  { label: "FAQ", href: "/faq" },
  {
    label: "Artists",
    href: "/artists",
  },
  {
    label: "News/Events",
    href: "/events",
  },
  { label: "Contact", href: "/contact" },
];
