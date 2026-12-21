import Tile, { type TileData } from "./components/tile";
import Illustration from "./svgs/svg-illustration";
import Icon from "./svgs/svg-icon";
import MediaCard, { type MediaCardData } from "./components/media-card";
import MediaCard2, { type MediaCard2Data } from "./components/media-card2";
import FeatureCard, { type FeatureCardData } from "./components/feature-card";
import Logo, { type LogoData } from "./components/logo";
import MediaCard3, { type MediaCard3Data } from "./components/media-card3";
import Icon2 from "./svgs/svg-icon2";
import Icon3 from "./svgs/svg-icon3";
import Logo2, { type Logo2Data } from "./components/logo2";
import Logo3, { type Logo3Data } from "./components/logo3";
import MediaCard4, { type MediaCard4Data } from "./components/media-card4";
import MediaCard5, { type MediaCard5Data } from "./components/media-card5";
import Illustration2 from "./svgs/svg-illustration2";
import Icon4 from "./svgs/svg-icon4";
import Tile2, { type Tile2Data } from "./components/tile2";
import Tile3, { type Tile3Data } from "./components/tile3";
import Logo4, { type Logo4Data } from "./components/logo4";
import RotatingRole from "./components/rotating-role";
import { Tile_cids, MediaCard_cids, MediaCard2_cids, FeatureCard_cids, Logo_cids, MediaCard3_cids, Logo2_cids, Logo3_cids, Logo2_cids2, Logo3_cids2, Logo2_cids3, Logo3_cids3, Logo2_cids4, Logo3_cids4, MediaCard4_cids, MediaCard5_cids, Tile2_cids, Tile3_cids, Logo4_cids } from "./_cids";
import { Tile_styles, MediaCard_styles, MediaCard2_styles, FeatureCard_styles, MediaCard3_styles, MediaCard4_styles, MediaCard5_styles, Tile3_styles } from "./_styles";

const Tile_data: TileData[] = [
    { href: "/", description: "Home", description2: "Home" },
    { href: "/about", description: "About", description2: "About" },
    { href: "/projects", description: "Projects", description2: "Projects" },
    { href: "/blogs", description: "Blogs", description2: "Blogs" }
];
const MediaCard_data: MediaCardData[] = [
    { title: "1. ui/ux design", description: "Wireframing and prototyping", description2: "User Interface design for web and mobile apps", description3: "Usability testing and user feedback analysis", description4: "Interaction design and micro-animations" },
    { title: "2. Graphic Design", description: "Logo and brand identity design", description2: "Social media graphics and ad creatives", description3: "Infographics and data visualization", description4: "Custom illustrations and icons" },
    { title: "3. Web Design", description: "Responsive website design", description2: "Landing page design and optimization", description3: "Webflow development and customization", description4: "Website maintenance and updates" },
    { title: "4. Branding", description: "Brand strategy and identity development", description2: "Visual style guide creation", description3: "Typography and color scheme selection", description4: "Brand storytelling and messaging" }
];
const MediaCard2_data: MediaCard2Data[] = [
    { title: "1. ui/ux design", description: "Wireframing and prototyping", description2: "User Interface design for web and mobile apps", description3: "Usability testing and user feedback analysis", description4: "Interaction design and micro-animations" },
    { title: "2. Graphic Design", description: "Logo and brand identity design", description2: "Social media graphics and ad creatives", description3: "Infographics and data visualization", description4: "Custom illustrations and icons" },
    { title: "3. Web Design", description: "Responsive website design", description2: "Landing page design and optimization", description3: "Webflow development and customization", description4: "Website maintenance and updates" },
    { title: "4. Branding", description: "Brand strategy and identity development", description2: "Visual style guide creation", description3: "Typography and color scheme selection", description4: "Brand storytelling and messaging" }
];
const FeatureCard_data: FeatureCardData[] = [
    { title: "1,000", title2: "1,000", title3: "1,000", title4: "1,000", description: "Years of Experience", description2: "Years of Experience" },
    { title: "1,000", title2: "1,000", title3: "1,000", title4: "1,000", description: "Completed Projects", description2: "Completed Projects" },
    { title: "1,000+", title2: "1,000+", title3: "1,000+", title4: "1,000+", description: "Clients on Worldwide", description2: "Clients on Worldwide" }
];
const Logo_data: LogoData[] = [
    { href: "https://x.com/home", icon: <>
            <g color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))" weight="fill">
              <path d="M215,219.85a8,8,0,0,1-7,4.15H160a8,8,0,0,1-6.75-3.71l-40.49-63.63L53.92,221.38a8,8,0,0,1-11.84-10.76l61.77-68L41.25,44.3A8,8,0,0,1,48,32H96a8,8,0,0,1,6.75,3.71l40.49,63.63,58.84-64.72a8,8,0,0,1,11.84,10.76l-61.77,67.95,62.6,98.38A8,8,0,0,1,215,219.85Z" />
            </g>
            </> },
    { href: "https://www.instagram.com/", icon: <>
            <g color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))" weight="fill">
              <path d="M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z" />
            </g>
            </> },
    { href: "https://www.behance.net/", icon: <>
            <g color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))" weight="fill">
              <path d="M92,120H64V96H92a12,12,0,0,1,0,24Zm4,16H64v32H96a16,16,0,0,0,0-32Zm80-16a24,24,0,0,0-22.62,16h45.24A24,24,0,0,0,176,120Zm64-64V200a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V56A16,16,0,0,1,32,40H224A16,16,0,0,1,240,56ZM144,88a8,8,0,0,0,8,8h48a8,8,0,0,0,0-16H152A8,8,0,0,0,144,88Zm-16,64a32,32,0,0,0-14.13-26.53A28,28,0,0,0,92,80H56a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8H96A32,32,0,0,0,128,152Zm88-8a40,40,0,1,0-13.54,30,8,8,0,0,0-10.59-12,24,24,0,0,1-38.49-10H208A8,8,0,0,0,216,144Z" />
            </g>
            </> },
    { href: "https://dribbble.com/", icon: <>
            <g color="var(--token-a9f688eb-778b-4a71-929e-ebf8a014b4cf, rgb(48, 48, 48))" weight="fill">
              <path d="M93.27,36.86a4,4,0,0,1,.82-7.19,103.94,103.94,0,0,1,88.66,9.95,4,4,0,0,1,1,5.87,153.32,153.32,0,0,1-41.89,37A169.43,169.43,0,0,0,93.27,36.86ZM127.58,90a153,153,0,0,0-56-46.91,3.94,3.94,0,0,0-4,.33,104.41,104.41,0,0,0-38.34,52,4,4,0,0,0,3,5.16A152.34,152.34,0,0,0,64,104,151,151,0,0,0,127.58,90Zm103.8,26.69A103.81,103.81,0,0,0,202.19,55.2a4,4,0,0,0-6,.34,169.15,169.15,0,0,1-45.69,40.4,167.73,167.73,0,0,1,13.55,29.9A167.64,167.64,0,0,1,208,120,169.35,169.35,0,0,1,227,121.07,4,4,0,0,0,231.38,116.72Zm-62.91,24.5a167.7,167.7,0,0,1,4.45,38.47,168,168,0,0,1-4.11,36.85A4,4,0,0,0,174.5,221a104.25,104.25,0,0,0,56.57-79.25,4,4,0,0,0-3.49-4.49,152.44,152.44,0,0,0-59.11,4Zm-19.64-10.45a151.76,151.76,0,0,0-12.39-27.21A167,167,0,0,1,64,120a168.4,168.4,0,0,1-34.88-3.65,4,4,0,0,0-4.81,3.56q-.31,4-.32,8.09a103.72,103.72,0,0,0,33,75.91,4,4,0,0,0,6.15-.92A169,169,0,0,1,148.83,130.77ZM75.69,213.25a4,4,0,0,0,1.52,5.48,103.88,103.88,0,0,0,68.85,11.69,3.93,3.93,0,0,0,3.06-2.65,152.6,152.6,0,0,0,7.8-48.08,151.3,151.3,0,0,0-3.74-33.46A152.94,152.94,0,0,0,75.69,213.25Z" />
            </g>
            </> }
];
const MediaCard3_data: MediaCard3Data[] = [
    { id: "featured-project-1", id2: "summer-vibes-festival-campaign-project", href: "/projects/summer-vibes-festival-campaign", height: "800", imgSrc: "/assets/cloned/images/4f86653f4048.jpeg", srcSet: "/assets/cloned/images/fc40f3333c18.jpeg 512w, /assets/cloned/images/0252eb1cd85c.jpeg 1024w, /assets/cloned/images/4f86653f4048.jpeg 1200w", description: "Graphic Design", title: "Summer Vibes Festival Campaign", title2: "Summer Vibes Festival Campaign", description2: "Created promotional materials for the \"Summer Vibes Festival,\" including posters, flyers, and social media graphics.", description3: "Created promotional materials for the \"Summer Vibes Festival,\" including posters, flyers, and social media graphics." },
    { id: "featured-project-2", id2: "coral-spiral-abstract-project-1", href: "/projects/coral-spiral-abstract", height: "800", imgSrc: "/assets/cloned/images/ae9a9a6cdf77.jpg", srcSet: "/assets/cloned/images/de09e64a924b.jpg 512w, /assets/cloned/images/4470c7742191.jpg 1024w, /assets/cloned/images/ae9a9a6cdf77.jpg 1200w", description: "Branding", title: "Coral Spiral Abstract", title2: "Coral Spiral Abstract", description2: "Description: A visually striking 3D abstract artwork featuring a coral-colored spiral form with smooth, flowing curves and a soft pink gradient background, emphasizing modern digital aesthetics and organic geometry.", description3: "Description: A visually striking 3D abstract artwork featuring a coral-colored spiral form with smooth, flowing curves and a soft pink gradient background, emphasizing modern digital aesthetics and organic geometry." },
    { id: "featured-project-3", id2: "shopease-redesign-sprint-project-2", href: "/projects/shopease-redesign-sprint", height: "673", imgSrc: "/assets/cloned/images/dc77bea9d6d9.jpeg", srcSet: "/assets/cloned/images/b79f07270761.jpeg 512w, /assets/cloned/images/e0d2bf6f226d.jpeg 1024w, /assets/cloned/images/dc77bea9d6d9.jpeg 1200w", description: "UI / UX Design", title: "ShopEase Redesign Sprint", title2: "ShopEase Redesign Sprint", description2: "Redesigned the \"ShopEase\" e-commerce app to enhance user experience. Focused on simplifying navigation, optimizing the checkout process, and incorporating a sleek.", description3: "Redesigned the \"ShopEase\" e-commerce app to enhance user experience. Focused on simplifying navigation, optimizing the checkout process, and incorporating a sleek." }
];
const Logo2_data: Logo2Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo3_data: Logo3Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo2_data2: Logo2Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo3_data2: Logo3Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo2_data3: Logo2Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo3_data3: Logo3Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo2_data4: Logo2Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const Logo3_data4: Logo3Data[] = [
    {  },
    {  },
    {  },
    {  }
];
const MediaCard4_data: MediaCard4Data[] = [
    { title: "1.", title2: "What services do you offer?" },
    { title: "2.", title2: "How does the design process work?" },
    { title: "3.", title2: "How long does a project usually take?" },
    { title: "4.", title2: "What do I need to provide before starting a project?" },
    { title: "5.", title2: "Do you offer revisions?" },
    { title: "6.", title2: "How do I get started?" }
];
const MediaCard5_data: MediaCard5Data[] = [
    { title: "1.", title2: "What services do you offer?" },
    { title: "2.", title2: "How does the design process work?" },
    { title: "3.", title2: "How long does a project usually take?" },
    { title: "4.", title2: "What do I need to provide before starting a project?" },
    { title: "5.", title2: "Do you offer revisions?" },
    { title: "6.", title2: "How do I get started?" }
];
const Tile2_data: Tile2Data[] = [
    { disabled: true, selected: true, value: "", text: "Select…" },
    { value: "Branding", text: "Branding" },
    { value: "Web design", text: "Web design" },
    { value: "Web Design", text: "Web Design" },
    { value: "UI / UX", text: "UI / UX" }
];
const Tile3_data: Tile3Data[] = [
    { disabled: true, selected: true, value: "", text: "Select…" },
    { value: "Branding", text: "Branding" },
    { value: "Web design", text: "Web design" },
    { value: "Web Design", text: "Web Design" },
    { value: "UI / UX", text: "UI / UX" }
];
const Logo4_data: Logo4Data[] = [
    { href: "https://x.com/", icon: <>
            <g color="var(--token-861b2ae9-dee3-4143-a255-6faa9a39d943, rgb(255, 255, 255))" weight="fill">
              <path d="M215,219.85a8,8,0,0,1-7,4.15H160a8,8,0,0,1-6.75-3.71l-40.49-63.63L53.92,221.38a8,8,0,0,1-11.84-10.76l61.77-68L41.25,44.3A8,8,0,0,1,48,32H96a8,8,0,0,1,6.75,3.71l40.49,63.63,58.84-64.72a8,8,0,0,1,11.84,10.76l-61.77,67.95,62.6,98.38A8,8,0,0,1,215,219.85Z" />
            </g>
            </> },
    { href: "https://www.instagram.com/", icon: <>
            <g color="var(--token-861b2ae9-dee3-4143-a255-6faa9a39d943, rgb(255, 255, 255))" weight="fill">
              <path d="M176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24ZM128,176a48,48,0,1,1,48-48A48.05,48.05,0,0,1,128,176Zm60-96a12,12,0,1,1,12-12A12,12,0,0,1,188,80Zm-28,48a32,32,0,1,1-32-32A32,32,0,0,1,160,128Z" />
            </g>
            </> },
    { href: "https://www.behance.net/", icon: <>
            <g color="var(--token-861b2ae9-dee3-4143-a255-6faa9a39d943, rgb(255, 255, 255))" weight="fill">
              <path d="M92,120H64V96H92a12,12,0,0,1,0,24Zm4,16H64v32H96a16,16,0,0,0,0-32Zm80-16a24,24,0,0,0-22.62,16h45.24A24,24,0,0,0,176,120Zm64-64V200a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V56A16,16,0,0,1,32,40H224A16,16,0,0,1,240,56ZM144,88a8,8,0,0,0,8,8h48a8,8,0,0,0,0-16H152A8,8,0,0,0,144,88Zm-16,64a32,32,0,0,0-14.13-26.53A28,28,0,0,0,92,80H56a8,8,0,0,0-8,8v88a8,8,0,0,0,8,8H96A32,32,0,0,0,128,152Zm88-8a40,40,0,1,0-13.54,30,8,8,0,0,0-10.59-12,24,24,0,0,1-38.49-10H208A8,8,0,0,0,216,144Z" />
            </g>
            </> },
    { href: "https://dribbble.com/", icon: <>
            <g color="var(--token-861b2ae9-dee3-4143-a255-6faa9a39d943, rgb(255, 255, 255))" weight="fill">
              <path d="M93.27,36.86a4,4,0,0,1,.82-7.19,103.94,103.94,0,0,1,88.66,9.95,4,4,0,0,1,1,5.87,153.32,153.32,0,0,1-41.89,37A169.43,169.43,0,0,0,93.27,36.86ZM127.58,90a153,153,0,0,0-56-46.91,3.94,3.94,0,0,0-4,.33,104.41,104.41,0,0,0-38.34,52,4,4,0,0,0,3,5.16A152.34,152.34,0,0,0,64,104,151,151,0,0,0,127.58,90Zm103.8,26.69A103.81,103.81,0,0,0,202.19,55.2a4,4,0,0,0-6,.34,169.15,169.15,0,0,1-45.69,40.4,167.73,167.73,0,0,1,13.55,29.9A167.64,167.64,0,0,1,208,120,169.35,169.35,0,0,1,227,121.07,4,4,0,0,0,231.38,116.72Zm-62.91,24.5a167.7,167.7,0,0,1,4.45,38.47,168,168,0,0,1-4.11,36.85A4,4,0,0,0,174.5,221a104.25,104.25,0,0,0,56.57-79.25,4,4,0,0,0-3.49-4.49,152.44,152.44,0,0,0-59.11,4Zm-19.64-10.45a151.76,151.76,0,0,0-12.39-27.21A167,167,0,0,1,64,120a168.4,168.4,0,0,1-34.88-3.65,4,4,0,0,0-4.81,3.56q-.31,4-.32,8.09a103.72,103.72,0,0,0,33,75.91,4,4,0,0,0,6.15-.92A169,169,0,0,1,148.83,130.77ZM75.69,213.25a4,4,0,0,0,1.52,5.48,103.88,103.88,0,0,0,68.85,11.69,3.93,3.93,0,0,0,3.06-2.65,152.6,152.6,0,0,0,7.8-48.08,151.3,151.3,0,0,0-3.74-33.46A152.94,152.94,0,0,0,75.69,213.25Z" />
            </g>
            </> }
];

export default function Page() {
  return (
    <>
      <div className="h-screen block overflow-hidden" data-cid="n1" id="main">
        <div className="contents" data-cid="n2">
          <div className="h-screen flex relative flex-col [justify-content:flow-start] items-center content-center overflow-hidden bg-background" data-cid="n3">
            <div className="h-full block fixed top-0 inset-x-0 z-0 opacity-12 [mix-blend-mode:color-dodge] min-w-0 shrink-0 order-[-1000] overflow-hidden" data-cid="n4">
              <div className="h-full block absolute top-0 inset-x-0 [background-size:250px_auto]" style={{ backgroundImage: "url(\"/assets/cloned/images/2419a888c491.gif\")" }} data-cid="n5" />
            </div>
            <div className="w-57 h-14 block fixed top-5 left-[clamp(187.5px,_50%,_calc(100%_-_187.5px))] z-10 min-w-0 shrink-0 order-[-999] transform-[matrix(1,0,0,1,-114,0)] max-lg:w-[17.3125rem] max-lg:transform-[matrix(1,0,0,1,-138.5,0)]" data-cid="n6">
              <nav className="h-14 flex relative py-2 pr-5 pl-2.5 rounded-[28px] [justify-content:flow-end] items-center content-center overflow-hidden bg-clr-0 [backdrop-filter:blur(5px)] max-lg:pr-2.5 max-lg:flex-col max-lg:justify-center after:content-[''] after:block after:absolute after:inset-0 after:h-14 after:rounded-tl-[28px]" data-cid="n7" data-component="nav">
                <div className="h-10 flex relative justify-center items-center content-center shrink-0 gap-2.5 max-lg:self-stretch max-lg:gap-5" data-cid="n8">
                  <div className="w-[12.3125rem] h-10 block relative shrink-0" data-cid="n9">
                    <div className="h-10 flex relative justify-center items-center content-center gap-2.5" data-cid="n10">
                      <div className="w-10 block relative rounded-[99px] shrink-0 overflow-hidden aspect-square" data-cid="n11">
                        <div className="w-10 h-full block absolute top-0 rounded-[99px]" data-cid="n12">
                          <img className="w-full h-10 block rounded-[99px] overflow-clip object-cover aspect-[auto_117/117]" data-cid="n13" data-component="avatar" alt="Portfolio logo" height="117" src="/logo.png" width="117" />
                        </div>
                      </div>
                      <div className="h-6 flex relative justify-center items-center content-center shrink-0 gap-2.5" data-cid="n14">
                        <div className="w-[8.1875rem] h-6 block relative z-1 shrink-0" data-cid="n15">
                          <a className="h-6 flex relative [justify-content:flow-start] [align-items:flow-start] [align-content:flow-start] gap-2.5 overflow-hidden text-primary cursor-pointer max-lg:[overflow-x:initial] max-lg:[overflow-y:initial]" data-cid="n16" data-component="link" href="#contact">
                            <div className="w-[8.1875rem] h-6 flex relative flex-col [justify-content:flow-start] items-center content-center shrink-0 transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[65.5px_0px]" data-cid="n17">
                              <div className="w-[8.1875rem] h-6 flex relative flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap" data-cid="n18">
                                <p className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-base font-light leading-6 text-left" data-cid="n19">
                                  Available for work
                                </p>
                              </div>
                              <div className="w-[8.1875rem] h-6 flex relative flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap transform-[matrix3d(1,0,0,0,0,0,1,0,0,-1,0,0,0,0,0,1)] origin-[65.5px_0px] max-lg:hidden" data-cid="n20">
                                <p className="block text-accent [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-base font-light leading-6 text-left max-lg:hidden" data-cid="n21">
                                  Available for work
                                </p>
                              </div>
                            </div>
                          </a>
                        </div>
                        <div className="w-1.5 block relative rounded-[99px] shrink-0 overflow-hidden aspect-square bg-clr-1 2xl:order-[1]" data-cid="n22" />
                        <div className="w-10 h-10 block absolute top-3 left-36 z-1 opacity-0 min-w-0 rounded-[247.5%] shrink-0 overflow-hidden aspect-square bg-clr-1 transform-[matrix(1,0,0,1,-20,-20)] origin-[20px_20px] max-md:opacity-[0.259297] max-md:rounded-[443.015%] max-md:transform-[matrix(0.558671,0,0,0.558671,-20,-20)] md:max-lg:opacity-[0.014751] md:max-lg:rounded-[253.312%] md:max-lg:transform-[matrix(0.977055,0,0,0.977055,-20,-20)] 2xl:w-1.5 2xl:h-1.5 2xl:opacity-50 2xl:rounded-[1650%] 2xl:order-[2] 2xl:transform-[matrix(1,0,0,1,-3,-3)] 2xl:origin-[3px_3px]" data-cid="n23" />
                      </div>
                    </div>
                  </div>
                  <div className="hidden max-lg:w-10 max-lg:flex max-lg:relative max-lg:rounded-[99px] max-lg:justify-center max-lg:items-center max-lg:content-center max-lg:shrink-0 max-lg:overflow-hidden max-lg:aspect-square max-lg:bg-accent max-lg:cursor-pointer" data-cid="n24">
                    <div className="hidden max-lg:w-3 max-lg:h-0.5 max-lg:block max-lg:absolute max-lg:top-4 max-lg:z-1 max-lg:min-w-0 max-lg:shrink-0 max-lg:overflow-hidden max-lg:bg-background" data-cid="n25" />
                    <div className="hidden max-lg:w-3 max-lg:h-0.5 max-lg:block max-lg:absolute max-lg:bottom-4 max-lg:z-1 max-lg:min-w-0 max-lg:shrink-0 max-lg:overflow-hidden max-lg:bg-background" data-cid="n26" />
                  </div>
                </div>
                <div className="w-px h-10 flex relative opacity-0 justify-center items-center content-center shrink-0 gap-10 overflow-hidden max-lg:hidden" data-cid="n27">
                  <div className="flex relative justify-center items-center content-center shrink-0 gap-5 overflow-hidden max-lg:hidden" data-cid="n28">
                    {Tile_data.map((d, i) => <Tile key={i} d={d} cids={Tile_cids[i]} styles={Tile_styles[i]} />)}
                  </div>
                  <div className="w-29.5 h-10 block relative shrink-0 max-lg:hidden" data-cid="n57">
                    <a className="h-10 flex relative pt-[0.1875rem] pb-1 px-7.5 rounded-[99px] justify-center items-center content-center gap-2.5 overflow-hidden text-primary bg-color-001 cursor-pointer max-lg:hidden" data-cid="n58" data-component="link" href="#contact">
                      <div className="w-5 h-5 block absolute -bottom-5 -left-5 z-1 min-w-0 rounded-[99px] shrink-0 overflow-hidden aspect-square bg-accent max-lg:hidden" data-cid="n59" />
                      <div className="w-14.5 flex relative z-1 flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:hidden" data-cid="n60">
                        <p className="block text-background [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-base font-light leading-6 text-left max-lg:hidden" data-cid="n61">
                          Contact
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </nav>
            </div>
            <div className="h-[min-content] min-h-screen contents relative min-w-0 flex-col [justify-content:flow-start] items-center content-center bg-background" data-cid="n62">
              <div className="w-full h-screen flex relative flex-col justify-center items-center content-center shrink-0" data-cid="n63">
                <div className="w-320 h-screen flex relative inset-0 z-1 justify-center [align-items:flow-start] [align-content:flow-start] shrink-0 max-md:w-[23.4375rem] max-lg:absolute max-lg:min-w-0 max-lg:flex-col max-lg:right-auto max-lg:bottom-auto md:max-lg:w-192 2xl:w-480" data-cid="n64">
                  <div className="w-320 h-screen flex sticky top-0 z-1 justify-center items-center content-center grow shrink-0 basis-0 gap-2.5 overflow-hidden max-md:w-[23.4375rem] max-lg:grow-[initial] max-lg:basis-[initial] md:max-lg:w-192 2xl:w-480" data-cid="n65">
                    <div className="contents min-w-0 transform-[none] 2xl:w-85 2xl:h-119 2xl:flex 2xl:relative 2xl:justify-center 2xl:items-center 2xl:content-center 2xl:shrink-0 2xl:gap-2.5 2xl:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] 2xl:origin-[170px_238px]" data-cid="n66">
                      <div className="w-85 flex relative justify-center items-center content-center shrink-0 gap-2.5 transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.000833333,0,0,0,1)] origin-[170px_238px] max-lg:w-45 max-lg:origin-[90px_126px] 2xl:block 2xl:aspect-[0.714286/1] 2xl:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.0005,0,0,0,1)] 2xl:[justify-content:initial] 2xl:[align-items:initial] 2xl:[align-content:initial] 2xl:gap-[initial]" data-cid="n67">
                        <div className="w-85 h-119 block relative inset-0 shrink-0 aspect-[0.714286/1] transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,-0.0005,0,0,0,1)] origin-[170px_238px] max-lg:w-45 max-lg:h-63 max-lg:origin-[90px_126px] 2xl:absolute 2xl:top-59.5 2xl:left-42.5 2xl:rounded-[20px] 2xl:overflow-hidden 2xl:transform-[matrix3d(-1,0,0,0,0,1,0,0,-0.141667,-0.198333,-1,0.000833333,-170,-238,0,1)] 2xl:right-auto 2xl:bottom-auto" data-cid="n68">
                          <div className="w-85 h-119 block absolute top-59.5 left-42.5 rounded-[20px] shrink-0 overflow-hidden aspect-[0.714286/1] transform-[matrix3d(-1,0,0,0,0,1,0,0,-0.141667,-0.198333,-1,0.000833333,-170,-238,0,1)] origin-[170px_238px] max-lg:w-45 max-lg:h-63 max-lg:top-31.5 max-lg:left-22.5 max-lg:transform-[matrix3d(-1,0,0,0,0,1,0,0,-0.075,-0.105,-1,0.000833333,-90,-126,0,1)] max-lg:origin-[90px_126px] 2xl:top-0 2xl:left-0 2xl:transform-[none] 2xl:shrink-[initial] 2xl:[overflow-x:initial] 2xl:[overflow-y:initial] 2xl:aspect-[initial] 2xl:origin-[initial]" data-cid="n69">
                            <img className="hidden 2xl:w-full 2xl:h-119 2xl:block 2xl:rounded-[20px] 2xl:overflow-clip 2xl:object-cover" data-cid="n70" alt="Portrait of portfolio creator" height="1024" sizes="340px" src="/assets/cloned/images/hero-portrait.png" width="1024" />
                            <div className="h-full block absolute top-0 inset-x-0 rounded-[20px] 2xl:hidden" data-cid="n71">
                              <img className="w-full h-119 block rounded-[20px] overflow-clip object-cover max-lg:h-63 2xl:hidden" data-cid="n72" data-component="image" alt="Portrait of portfolio creator" height="1024" sizes="340px" src="/assets/cloned/images/hero-portrait.png" width="1024" />
                            </div>
                          </div>
                          <div className="w-85 h-119 block absolute top-59.5 left-42.5 rounded-[20px] shrink-0 overflow-hidden aspect-[0.714286/1] transform-[matrix3d(1,0,0,0,0,1,0,0,0.141667,0.198333,1,-0.000833333,-170,-238,0,1)] origin-[170px_238px] max-lg:w-45 max-lg:h-63 max-lg:top-31.5 max-lg:left-22.5 max-lg:transform-[matrix3d(1,0,0,0,0,1,0,0,0.075,0.105,1,-0.000833333,-90,-126,0,1)] max-lg:origin-[90px_126px] 2xl:hidden" data-cid="n73">
                            <div className="h-full block absolute top-0 inset-x-0 rounded-[20px] 2xl:hidden" data-cid="n74">
                              <img className="w-full h-119 block rounded-[20px] overflow-clip object-cover max-lg:h-63 2xl:hidden" data-cid="n75" data-component="image" alt="Portrait of portfolio creator" height="1024" sizes="340px" src="/assets/cloned/images/hero-portrait.png" width="1024" />
                            </div>
                          </div>
                        </div>
                        <div className="w-30 h-30 block absolute top-[29.45rem] left-[0.2125rem] z-10 min-w-0 shrink-0 aspect-square transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,-60,-60,30,1)] origin-[60px_60px] max-lg:w-12.5 max-lg:h-12.5 max-lg:top-43 max-lg:-left-[1.4375rem] max-lg:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,30,1)] max-lg:origin-[25px_25px] 2xl:w-85 2xl:h-119 2xl:top-59.5 2xl:left-42.5 2xl:rounded-[20px] 2xl:overflow-hidden 2xl:aspect-[0.714286/1] 2xl:transform-[matrix3d(1,0,0,0,0,1,0,0,0.141667,0.198333,1,-0.000833333,-170,-238,0,1)] 2xl:origin-[170px_238px] 2xl:z-[initial]" data-cid="n76">
                          <div className="w-30 h-30 flex relative inset-0 rounded-[99px] justify-center items-center content-center overflow-hidden bg-accent max-lg:w-12.5 max-lg:h-12.5 2xl:w-85 2xl:h-119 2xl:block 2xl:absolute 2xl:rounded-[20px] 2xl:right-auto 2xl:bottom-auto 2xl:[justify-content:initial] 2xl:[align-items:initial] 2xl:[align-content:initial] 2xl:[overflow-x:initial] 2xl:[overflow-y:initial] 2xl:bg-[initial]" data-cid="n77">
                            <img className="hidden 2xl:w-full 2xl:h-119 2xl:block 2xl:rounded-[20px] 2xl:overflow-clip 2xl:object-cover" data-cid="n78" alt="Portrait of portfolio creator" height="1024" sizes="340px" src="/assets/cloned/images/hero-portrait.png" width="1024" />
                            <div className="h-15 block relative shrink-0 max-lg:h-[1.5625rem] 2xl:hidden" data-cid="n79">
                              <div className="h-full flex relative flex-col [justify-content:flow-end] items-center content-center overflow-hidden md:max-lg:[justify-content:flow-start] 2xl:hidden" data-cid="n80">
                                <div className="w-15 h-full flex relative z-1 flex-col justify-center shrink-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-lg:w-[1.5625rem] 2xl:hidden" data-cid="n81">
                                  <p className="block text-background [font-family:Inter,_sans-serif] text-[2.5rem] leading-10 text-center max-lg:text-xl max-lg:leading-5 2xl:hidden" data-cid="n82">
                                    Hi
                                  </p>
                                </div>
                                <div className="w-15 h-full block relative shrink-0 max-lg:w-[1.5625rem] 2xl:hidden" data-cid="n83">
                                  <div className="h-full block 2xl:hidden" data-cid="n84">
                                    <Illustration cid={"n85"} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="hidden 2xl:w-30 2xl:h-30 2xl:block 2xl:absolute 2xl:top-[29.45rem] 2xl:left-[0.2125rem] 2xl:z-10 2xl:min-w-0 2xl:shrink-0 2xl:aspect-square 2xl:transform-[matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,-60,-60,30,1)] 2xl:origin-[60px_60px]" data-cid="n86">
                        <div className="hidden 2xl:w-30 2xl:h-30 2xl:flex 2xl:relative 2xl:rounded-[99px] 2xl:justify-center 2xl:items-center 2xl:content-center 2xl:overflow-hidden 2xl:bg-accent" data-cid="n87">
                          <div className="hidden 2xl:h-15 2xl:block 2xl:relative 2xl:shrink-0" data-cid="n88">
                            <div className="hidden 2xl:w-15 2xl:h-15 2xl:flex 2xl:relative 2xl:flex-col 2xl:[justify-content:flow-end] 2xl:items-center 2xl:content-center 2xl:overflow-hidden" data-cid="n89">
                              <div className="hidden 2xl:w-15 2xl:h-full 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:justify-center 2xl:shrink-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word] 2xl:transform-[matrix(1,0,0,1,0,19.62)]" data-cid="n90">
                                <p className="hidden 2xl:block 2xl:text-background 2xl:[font-family:Inter,_sans-serif] 2xl:text-[2.5rem] 2xl:leading-10 2xl:text-center" data-cid="n91">
                                  Hi
                                </p>
                              </div>
                              <div className="hidden 2xl:w-15 2xl:h-full 2xl:block 2xl:relative 2xl:shrink-0 2xl:transform-[matrix(1,0,0,1,0,19.62)]" data-cid="n92">
                                <div className="hidden 2xl:h-full 2xl:block" data-cid="n93">
                                  <Icon cid={"n94"} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-320 h-screen flex absolute top-0 left-160 z-1 min-w-0 flex-col justify-center items-center content-center shrink-0 overflow-hidden transform-[matrix(1,0,0,1,-640,0)] max-md:w-[23.4375rem] max-lg:relative max-lg:bottom-0 max-lg:inset-x-0 max-lg:transform-[none] md:max-lg:w-192 2xl:w-480 2xl:left-240 2xl:transform-[matrix(1,0,0,1,-960,0)]" data-cid="n95">
                  <section className="w-full h-screen flex relative z-1 justify-center items-center content-center shrink-0 gap-2.5 overflow-hidden" data-cid="n96" id="hero">
                    <div className="w-full max-w-300 h-full flex relative justify-center items-center content-center shrink-0 gap-92.5 overflow-hidden max-lg:flex-col max-lg:gap-70" data-cid="n97">
                      <div className="w-[25.9375rem] h-200 flex relative max-w-[50%] flex-col justify-center [align-items:flow-end] [align-content:flow-end] grow shrink-0 basis-0 overflow-hidden max-md:w-[23.4375rem] max-lg:h-[7.3625rem] max-lg:max-w-full max-lg:pt-[1.5625rem] max-lg:items-center max-lg:content-center max-lg:grow-[initial] max-lg:basis-[initial] max-lg:[overflow-x:initial] max-lg:[overflow-y:initial] md:max-lg:w-192 2xl:h-270" data-cid="n98">
                        <div className="h-33 flex relative pr-2.5 flex-col justify-center items-center content-center shrink-0 max-lg:h-[5.8rem] max-lg:pr-0 2xl:h-30.5" data-cid="n99">
                          <div className="w-[18.3125rem] h-[2.6rem] flex absolute -top-[2.8125rem] left-[0.3125rem] z-1 min-w-0 [justify-content:flow-start] items-center content-center shrink-0 overflow-hidden max-lg:w-[137.3px] max-lg:h-[1.95rem] max-lg:relative max-lg:inset-0 max-lg:justify-center max-lg:self-stretch" data-cid="n100">
                            <div className="w-[11.1875rem] h-full flex relative z-1 flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:w-33.5" data-cid="n101">
                              <p className="h-full block text-color-001 [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-[2rem] leading-[2.625rem] text-left uppercase max-lg:text-2xl max-lg:leading-[1.9375rem]" data-cid="n102">
                                Thapelo Ramahlo
                              </p>
                            </div>
                          </div>
                          <div className="w-[18.3rem] flex relative flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:w-[137.3px]" data-cid="n103">
                            <h1 className="block text-color-001 [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-[7.5rem] font-bold leading-33 tracking-[-3.6px] uppercase max-lg:text-[3.5rem] max-lg:leading-[3.875rem] max-lg:tracking-[-1.68px]" data-cid="n104" data-component="heading">
                              <RotatingRole />
                            </h1>
                          </div>
                        </div>
                      </div>
                      <div className="w-[34.5%] h-200 flex relative max-w-[50%] flex-col justify-center [align-items:flow-start] [align-content:flow-start] grow shrink-0 basis-0 overflow-hidden max-lg:w-full max-md:h-[7.475rem] max-lg:max-w-full max-lg:items-center max-lg:content-center max-lg:grow-[initial] max-lg:basis-[initial] md:max-lg:h-[5.975rem] 2xl:h-270" data-cid="n105">
                        <div className="w-[93.5%] flex relative [justify-content:flow-start] items-center content-center shrink-0 gap-2.5 max-lg:w-full max-lg:flex-col" data-cid="n106">
                          <div className="w-[24.2rem] flex relative flex-col [justify-content:flow-start] shrink-0 whitespace-pre text-nowrap max-lg:w-[11.2875rem]" data-cid="n107">
                            <h1 className="block text-color-001 [font-family:Antonio,_'Antonio_Placeholder',_sans-serif] text-[7.5rem] font-bold leading-33 tracking-[-3.6px] text-left uppercase max-lg:text-[3.5rem] max-lg:leading-[3.875rem] max-lg:tracking-[-1.68px]" data-cid="n108" data-component="heading">
                              designer
                            </h1>
                          </div>
                          <div className="w-[348.5px] h-13.5 flex absolute top-[8.9375rem] left-[38.7px] z-1 min-w-0 justify-center items-center content-center shrink-0 gap-2.5 overflow-hidden max-md:w-[23.4375rem] max-md:h-12 max-lg:relative max-lg:inset-0 max-lg:px-5 max-lg:gap-[initial] md:max-lg:w-192 md:max-lg:h-6" data-cid="n109">
                            <div className="contents min-w-0 2xl:w-[348.5px] 2xl:h-13.5 2xl:flex 2xl:relative 2xl:z-1 2xl:flex-col 2xl:[justify-content:flow-start] 2xl:grow 2xl:shrink-0 2xl:basis-0 2xl:whitespace-pre-wrap 2xl:[word-break:break-word] 2xl:[overflow-wrap:break-word]" data-cid="n110">
                              <p className="hidden 2xl:block 2xl:text-color-001 2xl:[font-family:Inter,_'Inter_Placeholder',_sans-serif] 2xl:text-lg 2xl:font-light 2xl:leading-[1.6875rem] 2xl:text-right" data-cid="n111">
                                I am a South African based designer
                              </p>
                              <div className="w-[348.5px] flex relative z-1 flex-col [justify-content:flow-start] grow shrink-0 basis-0 whitespace-pre-wrap [word-break:break-word] [overflow-wrap:break-word] max-md:w-[20.9375rem] md:max-lg:w-182 2xl:hidden" data-cid="n112">
                                <p className="block text-color-001 [font-family:Inter,_'Inter_Placeholder',_sans-serif] text-lg font-light leading-[1.6875rem] text-right max-lg:text-base max-lg:leading-6 max-lg:text-center 2xl:hidden" data-cid="n113">
                                  I am a South African based designer
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>
                  
                  
                </div>
              </div>
              
              
              
              
              
            </div>
            <div className="w-10 h-5 block fixed bottom-5 left-[clamp(187.5px,_50%,_calc(100%_-_187.5px))] z-1 min-w-0 shrink-0 order-[1006] transform-[matrix(1,0,0,1,-20,0)]" data-cid="n1297">
              <div className="flex relative flex-col justify-center items-center content-center gap-7.5 overflow-hidden" data-cid="n1298">
                <div className="flex relative justify-center items-center content-center shrink-0 gap-6 overflow-hidden" data-cid="n1299">
                  <div className="basis-full shrink-0 h-5 block relative rounded-[43px] overflow-hidden bg-accent cursor-pointer" data-cid="n1300">
                    <div className="w-3.5 h-3.5 block absolute top-[0.1875rem] left-[0.1875rem] rounded-[22px] shrink-0 aspect-square bg-background" data-cid="n1301" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="block" data-cid="n1302" id="template-overlay" />
      </div>
      {" "}
    </>
  );
}
