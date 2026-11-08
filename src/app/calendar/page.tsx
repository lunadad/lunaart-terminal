'use client';

import { useState, useMemo } from 'react';

type House = 'all' | 'christies' | 'sothebys';
type AuctionKind = 'all' | 'live' | 'online';

interface Auction {
  house: 'christies' | 'sothebys';
  title: string;
  date: string;
  dateSort: string;
  location: string;
  href: string;
  kind: 'live' | 'online';
}

const CHR_STYLE = { background: 'rgba(249,115,22,0.12)', color: '#f97316' };
const SOT_STYLE = { background: 'rgba(139,155,0,0.14)', color: '#8b9b00' };

const MONTH_LABELS: Record<string, string> = {
  '2026-03': 'March 2026',
  '2026-04': 'April 2026',
  '2026-05': 'May 2026',
  '2026-06': 'June 2026',
  '2026-07': 'July 2026',
  '2026-08': 'August 2026',
  '2026-09': 'September 2026',
  '2026-10': 'October 2026',
  '2026-11': 'November 2026',
  '2026-12': 'December 2026',
};

const auctions: Auction[] = [
  // ── March 2026 · Christie's ──────────────────────────────────────────
  {
    house: 'christies',
    title: "An Exceptional René Engel Collection",
    date: "10 Mar",
    dateSort: "2026-03-10",
    location: "London",
    href: "https://www.christies.com/en/auction/an-exceptional-ren-engel-collection-31341/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Prints and Multiples",
    date: "12–26 Mar",
    dateSort: "2026-03-12",
    location: "London",
    href: "https://www.christies.com/en/auction/prints-and-multiples-24150-cks/",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Contemporary Edition: London",
    date: "17–31 Mar",
    dateSort: "2026-03-17",
    location: "London",
    href: "https://www.christies.com/en/auction/contemporary-edition-london-24151-cks/",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Modern British and Irish Art Evening Sale",
    date: "18 Mar",
    dateSort: "2026-03-18",
    location: "London",
    href: "https://www.christies.com/en/auction/modern-british-and-irish-art-evening-sale-31053/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Modern British and Irish Art Day Sale",
    date: "19 Mar",
    dateSort: "2026-03-19",
    location: "London",
    href: "https://www.christies.com/en/auction/modern-british-and-irish-art-day-sale-31054/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Japanese and Korean Art",
    date: "24 Mar",
    dateSort: "2026-03-24",
    location: "New York",
    href: "https://www.christies.com/en/auction/japanese-and-korean-art-24346-nyr/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "South Asian Modern + Contemporary Art",
    date: "25 Mar",
    dateSort: "2026-03-25a",
    location: "New York",
    href: "https://www.christies.com/en/auction/south-asian-modern-contemporary-art-31050/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Indian, Himalayan and Southeast Asian Art",
    date: "25 Mar",
    dateSort: "2026-03-25b",
    location: "New York",
    href: "https://www.christies.com/en/auction/indian-himalayan-and-southeast-asian-art-31055/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Chefs-d'oeuvre de la collection Veil-Picard",
    date: "25 Mar",
    dateSort: "2026-03-25c",
    location: "Paris",
    href: "https://www.christies.com/en/auction/chefs-d-oeuvre-de-la-collection-veil-picard-31113/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Marcel Nies: A Private Passion",
    date: "26 Mar",
    dateSort: "2026-03-26a",
    location: "Paris",
    href: "https://www.christies.com/en/auction/marcel-nies-a-private-passion-31320/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Important Chinese Art",
    date: "26–27 Mar",
    dateSort: "2026-03-26b",
    location: "New York",
    href: "https://www.christies.com/en/auction/important-chinese-art-30931/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th/21st Century Evening Sale",
    date: "27 Mar",
    dateSort: "2026-03-27",
    location: "Hong Kong",
    href: "https://www.christies.com/en/auction/20th-21st-century-evening-sale-23844-hgk/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th Century Day Sale",
    date: "28 Mar",
    dateSort: "2026-03-28a",
    location: "Hong Kong",
    href: "https://www.christies.com/en/auction/20th-century-day-sale-23845-hgk/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "21st Century Day Sale",
    date: "28 Mar",
    dateSort: "2026-03-28b",
    location: "Hong Kong",
    href: "https://www.christies.com/en/auction/21st-century-day-sale-23846-hgk/",
    kind: 'live',
  },

  // ── March 2026 · Sotheby's ───────────────────────────────────────────
  {
    house: 'sothebys',
    title: "Collection Jean-Marie Rossi, D'un monde l'autre, Part I",
    date: "10 Mar",
    dateSort: "2026-03-10b",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/collection-jean-marie-rossi-dun-monde-a-lautre-part-i-pf2619",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Collection Jean-Marie Rossi, D'un monde l'autre, Part II",
    date: "11 Mar",
    dateSort: "2026-03-11a",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/collection-jean-marie-rossi-dun-monde-a-lautre-part-ii-pf2621",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Chinese Archaic Jades from an Important Private Collection",
    date: "4–11 Mar",
    dateSort: "2026-03-11b",
    location: "Hong Kong",
    href: "https://www.sothebys.com/en/buy/auction/2026/chinese-archaic-jades-from-an-important-private-collection",
    kind: 'online',
  },
  {
    house: 'sothebys',
    title: "Collection Jean-Marie Rossi, D'un monde l'autre, Part III",
    date: "12 Mar",
    dateSort: "2026-03-12b",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/collection-jean-marie-rossi-dun-monde-a-lautre-part-iii-pf2622",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Design",
    date: "5–12 Mar",
    dateSort: "2026-03-12c",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/design",
    kind: 'online',
  },
  {
    house: 'sothebys',
    title: "Prints & Multiples",
    date: "18–25 Mar",
    dateSort: "2026-03-18b",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/prints-multiples",
    kind: 'online',
  },
  {
    house: 'sothebys',
    title: "Indian & Himalayan Art, including Property from the Zimmerman Family Collection",
    date: "24 Mar",
    dateSort: "2026-03-24b",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/indian-himalayan-art-including-property-from-the-zimmerman-family-collection",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Huanghuali for the Scholar's Studio: An Important Private Collection",
    date: "25 Mar",
    dateSort: "2026-03-25d",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/huanghuali-for-the-scholars-studio-an-important-private-collection-of-classical-chinese-furniture",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Chinese Art",
    date: "25 Mar",
    dateSort: "2026-03-25e",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/chinese-art",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "An Italian Collecting Journey — Chapter II",
    date: "25 Mar",
    dateSort: "2026-03-25f",
    location: "Milan",
    href: "https://www.sothebys.com/en/buy/auction/2026/an-italian-collecting-journey-chapter-ii",
    kind: 'live',
  },

  // ── April 2026 · Christie's ──────────────────────────────────────────
  {
    house: 'christies',
    title: "Collections: Including Ardbraccan House, Ireland and a Sicilian Palazzo",
    date: "1–15 Apr",
    dateSort: "2026-04-01",
    location: "London",
    href: "https://www.christies.com/en/auction/collections-including-ardbraccan-house-ireland-and-a-sicilian-palazzo-24511-cks/",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Photographs",
    date: "3–17 Apr",
    dateSort: "2026-04-03",
    location: "New York",
    href: "https://www.christies.com/en/auction/photographs-24333-nyr/",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Prints and Multiples",
    date: "14–15 Apr",
    dateSort: "2026-04-14",
    location: "New York",
    href: "https://www.christies.com/en/auction/prints-and-multiples-24335-nyr/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Radical Genius: Works on Paper from A Distinguished Private Collection",
    date: "15 Apr",
    dateSort: "2026-04-15a",
    location: "Paris",
    href: "https://www.christies.com/en/auction/radical-genius-works-on-paper-from-a-distinguished-private-collection-24844-par/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20/21 Century Art — Evening Sale",
    date: "15 Apr",
    dateSort: "2026-04-15b",
    location: "Paris",
    href: "https://www.christies.com/en/auction/20-21-century-art-evening-sale-24598-par/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Art Contemporain",
    date: "16 Apr",
    dateSort: "2026-04-16",
    location: "Paris",
    href: "https://www.christies.com/en/auction/art-contemporain-24225-par/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Art Impressionniste & Moderne",
    date: "17 Apr",
    dateSort: "2026-04-17",
    location: "Paris",
    href: "https://www.christies.com/en/auction/art-impressionniste-moderne-24599-par/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "The Mary and Cheney Cowles Collection of Indian Painting and Calligraphy",
    date: "28 Apr",
    dateSort: "2026-04-28",
    location: "London",
    href: "https://www.christies.com/en/auction/the-mary-and-cheney-cowles-collection-of-indian-painting-and-calligraphy-24425-cks/",
    kind: 'live',
  },

  // ── May 2026 · Christie's ────────────────────────────────────────────
  {
    house: 'christies',
    title: "Masterpieces: The Private Collection of S.I. Newhouse",
    date: "18 May",
    dateSort: "2026-05-18a",
    location: "New York",
    href: "https://www.christies.com/en/auction/masterpieces-the-private-collection-of-s-i-newhouse-31380/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th Century Evening Sale",
    date: "18 May",
    dateSort: "2026-05-18b",
    location: "New York",
    href: "https://www.christies.com/en/auction/20th-century-evening-sale-31034/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Impressionist and Modern Works on Paper Sale",
    date: "19 May",
    dateSort: "2026-05-19a",
    location: "New York",
    href: "https://www.christies.com/en/auction/impressionist-and-modern-works-on-paper-sale-31000/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Impressionist and Modern Art Day Sale",
    date: "19 May",
    dateSort: "2026-05-19b",
    location: "New York",
    href: "https://www.christies.com/en/auction/impressionist-and-modern-art-day-sale-31001/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Defined Space: The Collection of Henry S. McNeil, Jr.",
    date: "20 May",
    dateSort: "2026-05-20a",
    location: "New York",
    href: "https://www.christies.com/en/auction/defined-space-the-collection-of-henry-s-mcneil-jr-31355/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Marian's Richters & 21st Century Evening Sale",
    date: "20 May",
    dateSort: "2026-05-20b",
    location: "New York",
    href: "https://www.christies.com/en/auction/marian-s-richters-21st-century-evening-sale-31140/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Post-War and Contemporary Art Day Sale",
    date: "21 May",
    dateSort: "2026-05-21",
    location: "New York",
    href: "https://www.christies.com/en/auction/post-war-and-contemporary-art-day-sale-31036/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Design",
    date: "26–27 May",
    dateSort: "2026-05-26",
    location: "Paris",
    href: "https://www.christies.com/en/auction/design-24483-par/",
    kind: 'live',
  },

  // ── May 2026 · Sotheby's ─────────────────────────────────────────────
  {
    house: 'sothebys',
    title: "Robert Mnuchin: Collector at Heart Evening Auction",
    date: "14 May",
    dateSort: "2026-05-14a",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/robert-mnuchin-collector-at-heart-evening-auction",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "The Now & Contemporary Evening Auction",
    date: "14 May",
    dateSort: "2026-05-14b",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/the-now-contemporary-evening-auction",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Contemporary Day Auction",
    date: "15 May",
    dateSort: "2026-05-15",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/contemporary-day-auction-2",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modern Evening Auction",
    date: "19 May",
    dateSort: "2026-05-19c",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-evening-auction",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "A New Vista: The David and Shoshanna Wingate Collection Day Auction",
    date: "20 May",
    dateSort: "2026-05-20c",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/a-new-vista-the-david-and-shoshanna-wingate-collection-day-auction",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modern Day Auction",
    date: "20 May",
    dateSort: "2026-05-20d",
    location: "New York",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-day-auction",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modern and Contemporary Art",
    date: "27 May",
    dateSort: "2026-05-27",
    location: "Milan",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-and-contemporary-art-miol65",
    kind: 'live',
  },

  // ── June 2026 · Christie's ──────────────────────────────────────────
  {
    house: 'christies',
    title: "Post-War to Present",
    date: "25 Jun",
    dateSort: "2026-06-25c",
    location: "London",
    href: "https://www.christies.com/en/auction/post-war-to-present-24440-cks/",
    kind: 'live',
  },

  // ── June 2026 · Sotheby's ───────────────────────────────────────────
  {
    house: 'sothebys',
    title: "Masterpieces from the Lewis Collection",
    date: "24 Jun",
    dateSort: "2026-06-24a",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/masterpieces-from-the-lewis-collection-l26900?lotFilter=AllLots",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modern & Contemporary Evening Auction",
    date: "24 Jun",
    dateSort: "2026-06-24b",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-contemporary-evening-auction-l26006?lotFilter=AllLots",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Contemporary Day Auction",
    date: "25 Jun",
    dateSort: "2026-06-25a",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/contemporary-day-auction-l26017?lotFilter=AllLots",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modern Day Auction including Masterpieces from the Lewis Collection",
    date: "25 Jun",
    dateSort: "2026-06-25b",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-day-auction-l26007?lotFilter=AllLots",
    kind: 'live',
  },

  // ── July 2026 · Christie's ──────────────────────────────────────────
  {
    house: 'christies',
    title: "Post-War to Present: Online",
    date: "2 Jul",
    dateSort: "2026-07-02",
    location: "London",
    href: "https://www.christies.com/en/auction/post-war-to-present-online-24577-cks/",
    kind: 'online',
  },

  // ── August 2026 · Christie's ────────────────────────────────────────
  {
    house: 'christies',
    title: "Inside Job: Christie's New York Staff Art Show",
    date: "5–19 Aug",
    dateSort: "2026-08-05",
    location: "New York",
    href: "https://onlineonly.christies.com/s/inside-job-christies-new-york-staff-art-show/lots/3940",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Studio 1766: Christie's London Staff Art Show",
    date: "20 Aug–3 Sep",
    dateSort: "2026-08-20",
    location: "London",
    href: "https://www.christies.com/en/departments/post-war-and-contemporary-art",
    kind: 'online',
  },

  // ── September 2026 · Christie's ─────────────────────────────────────
  {
    house: 'christies',
    title: "20th/21st Century Evening Sale",
    date: "29 Sep",
    dateSort: "2026-09-29a",
    location: "Hong Kong",
    href: "https://www.christies.com/en/auction/20th-21st-century-evening-sale-23847-hgk/",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th Century Day Sale",
    date: "30 Sep",
    dateSort: "2026-09-30a",
    location: "Hong Kong",
    href: "https://www.christies.com/en/auction/20th-century-day-sale-30624/overview",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "21st Century Day Sale",
    date: "30 Sep",
    dateSort: "2026-09-30b",
    location: "Hong Kong",
    href: "https://www.christies.com/en/departments/post-war-and-contemporary-art",
    kind: 'live',
  },

  // ── September 2026 · Sotheby's ──────────────────────────────────────
  {
    house: 'sothebys',
    title: "Collection Rochas, Le bestiaire rêvé",
    date: "15 Sep",
    dateSort: "2026-09-15",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/collection-rochas-le-bestiaire-reve-pf2645",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Prints & Multiples",
    date: "16–23 Sep",
    dateSort: "2026-09-16",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/prints-multiples-l26161",
    kind: 'online',
  },
  {
    house: 'sothebys',
    title: "Modern & Contemporary Evening Auction",
    date: "29 Sep",
    dateSort: "2026-09-29b",
    location: "Hong Kong",
    href: "https://www.sothebys.com/en/departments/modern-art-asia",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modern Day Auction",
    date: "30 Sep",
    dateSort: "2026-09-30c",
    location: "Hong Kong",
    href: "https://www.sothebys.com/en/online-auctions.html/",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Contemporary Day Auction",
    date: "30 Sep",
    dateSort: "2026-09-30d",
    location: "Hong Kong",
    href: "https://www.sothebys.com/en/departments/contemporary-art",
    kind: 'live',
  },

  // ── October 2026 · Christie's ───────────────────────────────────────
  {
    house: 'christies',
    title: "Post-War to Present",
    date: "1 Oct",
    dateSort: "2026-10-01",
    location: "New York",
    href: "https://www.christies.com/en/auction/post-war-to-present-29238/overview",
    kind: 'live',
  },

  // ── October 2026 · Sotheby's ────────────────────────────────────────
  {
    house: 'sothebys',
    title: "Modern Discoveries",
    date: "22–29 Oct",
    dateSort: "2026-10-22b",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-discoveries-l26158",
    kind: 'online',
  },
  {
    house: 'sothebys',
    title: "Surrealism and Its Legacy",
    date: "23 Oct",
    dateSort: "2026-10-23a",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/surrealism-and-its-legacy-pf2666",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Modernités",
    date: "23 Oct",
    dateSort: "2026-10-23b",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/modernites-pf2616",
    kind: 'live',
  },
  {
    house: 'sothebys',
    title: "Asian Art / 5000 Years",
    date: "30 Oct–6 Nov",
    dateSort: "2026-10-30",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/asian-art-5000-years-l26156",
    kind: 'online',
  },

  // ── November 2026 · Sotheby's ───────────────────────────────────────
  {
    house: 'sothebys',
    title: "Chinese Art",
    date: "4 Nov",
    dateSort: "2026-11-04",
    location: "London",
    href: "https://www.sothebys.com/en/buy/auction/2026/chinese-art-l26155",
    kind: 'live',
  },

  // ── December 2026 · Sotheby's ───────────────────────────────────────
  {
    house: 'sothebys',
    title: "Artist Books",
    date: "3–17 Dec",
    dateSort: "2026-12-03",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/artist-books-pf2623",
    kind: 'online',
  },
  {
    house: 'sothebys',
    title: "Art d'Afrique, d'Océanie et des Amériques",
    date: "9 Dec",
    dateSort: "2026-12-09",
    location: "Paris",
    href: "https://www.sothebys.com/en/buy/auction/2026/art-dafrique-doceanie-et-des-ameriques-pf2691",
    kind: 'live',
  },
  // ── Oct–Dec 2026 · Christie's (verified against christies.com calendar, 2026-11-08) ──
  {
    house: 'christies',
    title: "20th/21st Century: London Evening Sale",
    date: "14 Oct",
    dateSort: "2026-10-14a",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31030",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Monsoon: The Peter Simon Collection Evening Sale",
    date: "14 Oct",
    dateSort: "2026-10-14b",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31536",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Monsoon: The Peter Simon Collection Day Sale",
    date: "15 Oct",
    dateSort: "2026-10-15a",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31537",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Post-War and Contemporary Art Day Sale",
    date: "15 Oct",
    dateSort: "2026-10-15b",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31031",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Impressionist and Modern Art Day and Works on Paper Sale",
    date: "16 Oct",
    dateSort: "2026-10-16",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31209",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Modern British and Irish Art Evening Sale",
    date: "21 Oct",
    dateSort: "2026-10-21",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31204",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Modern British and Irish Art Day Sale",
    date: "22 Oct",
    dateSort: "2026-10-22a",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31205",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Durand-Ruel, Generations of Vision",
    date: "22 Oct",
    dateSort: "2026-10-22b",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31522",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th/21st Century: Paris Evening Sale including Thinking Italian",
    date: "22 Oct",
    dateSort: "2026-10-22c",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31249",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Art Moderne - Vente du Jour",
    date: "23 Oct",
    dateSort: "2026-10-23a",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31250",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Art Contemporain - Vente du Jour",
    date: "23 Oct",
    dateSort: "2026-10-23b",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31251",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Picasso Ceramics",
    date: "2–23 Nov",
    dateSort: "2026-11-02",
    location: "New York",
    href: "https://www.christies.com/nav/onlineonly/sso?SaleID=31023&SaleNumber=24248",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Collection Roger Therond, une passion française – Online",
    date: "6–17 Nov",
    dateSort: "2026-11-06",
    location: "Paris",
    href: "https://www.christies.com/nav/onlineonly/sso?SaleID=31347&SaleNumber=24877",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "The Collection of Agnes Gund: Online Part I",
    date: "9–23 Nov",
    dateSort: "2026-11-09",
    location: "New York",
    href: "https://www.christies.com/nav/onlineonly/sso?SaleID=31694&SaleNumber=25443",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "20th/21st Century Evening Sale",
    date: "13 Nov",
    dateSort: "2026-11-13a",
    location: "Shanghai",
    href: "https://www.christies.com/en/auction/auction-31226",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Collection Roger Therond, une passion française – Evening Sale",
    date: "13 Nov",
    dateSort: "2026-11-13b",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31345",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Collection Roger Therond, une passion française – Day Sale",
    date: "14 Nov",
    dateSort: "2026-11-14",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31346",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th Century Evening Sale",
    date: "17 Nov",
    dateSort: "2026-11-17a",
    location: "New York",
    href: "https://www.christies.com/en/auction/auction-31035",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20th/21st Century Online",
    date: "17–27 Nov",
    dateSort: "2026-11-17b",
    location: "Hong Kong",
    href: "https://www.christies.com/en/auction/auction-24369-hgk",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Impressionist and Modern Works on Paper Sale",
    date: "18 Nov",
    dateSort: "2026-11-18a",
    location: "New York",
    href: "https://www.christies.com/en/auction/auction-31151",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Impressionist and Modern Art Day Sale",
    date: "18 Nov",
    dateSort: "2026-11-18b",
    location: "New York",
    href: "https://www.christies.com/en/auction/auction-31152",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "21st Century Evening Sale",
    date: "19 Nov",
    dateSort: "2026-11-19",
    location: "New York",
    href: "https://www.christies.com/en/auction/auction-31150",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Post-War and Contemporary Art Day Sale",
    date: "20 Nov",
    dateSort: "2026-11-20",
    location: "New York",
    href: "https://www.christies.com/en/auction/auction-31037",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "20/21 Century Art – Impressionniste et Moderne",
    date: "23 Nov–3 Dec",
    dateSort: "2026-11-23a",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-24617-par",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "20/21 Century Art – Art Contemporain",
    date: "23 Nov–3 Dec",
    dateSort: "2026-11-23b",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-24618-par",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "The Blaquier-Arrieta Collection, Part I: Masterpieces",
    date: "1 Dec",
    dateSort: "2026-12-01a",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31189",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "First Open | Post-War & Contemporary Art",
    date: "1–15 Dec",
    dateSort: "2026-12-01b",
    location: "New York",
    href: "https://www.christies.com/en/auction/auction-24280-nyr",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "The Blaquier-Arrieta Collection, Part II",
    date: "2 Dec",
    dateSort: "2026-12-02a",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-31190",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Collection Mia Van Hool, L'audace à l'oeuvre",
    date: "2 Dec",
    dateSort: "2026-12-02b",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-31389",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Matisse on Paper: Prints & Drawings from the Matisse Family Collection",
    date: "2–15 Dec",
    dateSort: "2026-12-02c",
    location: "New York",
    href: "https://www.christies.com/nav/onlineonly/sso?SaleID=31394&SaleNumber=24965",
    kind: 'online',
  },
  {
    house: 'christies',
    title: "Old Masters Evening Sale",
    date: "8 Dec",
    dateSort: "2026-12-08",
    location: "London",
    href: "https://www.christies.com/en/calendar",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Old Masters to Modern Day Sale: Paintings, Drawings, Sculpture",
    date: "9 Dec",
    dateSort: "2026-12-09",
    location: "London",
    href: "https://www.christies.com/en/auction/auction-24570-cks",
    kind: 'live',
  },
  {
    house: 'christies',
    title: "Collection Waring Hopkins : Un Américain à Paris",
    date: "11 Dec",
    dateSort: "2026-12-11",
    location: "Paris",
    href: "https://www.christies.com/en/auction/auction-25018-par",
    kind: 'live',
  },

  // ── Nov 2026 · Sotheby's (partial: first page of sothebys.com/en/calendar) ──
  {
    house: 'sothebys',
    title: "Modern & Contemporary Discoveries",
    date: "3–12 Nov",
    dateSort: "2026-11-03",
    location: "Cologne",
    href: "https://www.sothebys.com/en/buy/auction/2026/modern-contemporary-discoveries-de2640",
    kind: 'online',
  },

];

function groupByMonth(list: Auction[]): [string, Auction[]][] {
  const groups: Record<string, Auction[]> = {};
  list.forEach(a => {
    const key = a.dateSort.substring(0, 7); // "2026-03"
    if (!groups[key]) groups[key] = [];
    groups[key].push(a);
  });
  return Object.entries(groups).sort(([a], [b]) => b.localeCompare(a));
}

function ArrowIcon() {
  return (
    <svg className="w-3.5 h-3.5 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
    </svg>
  );
}

export default function CalendarPage() {
  const [activeHouse, setActiveHouse] = useState<House>('all');
  const [activeKind, setActiveKind] = useState<AuctionKind>('all');

  const filtered = useMemo(() => {
    return auctions
      .filter(a => {
        if (activeHouse !== 'all' && a.house !== activeHouse) return false;
        if (activeKind !== 'all' && a.kind !== activeKind) return false;
        return true;
      })
      .sort((a, b) => b.dateSort.localeCompare(a.dateSort));
  }, [activeHouse, activeKind]);

  const grouped = groupByMonth(filtered);

  const christiesCount = filtered.filter(a => a.house === 'christies').length;
  const sothebysCount = filtered.filter(a => a.house === 'sothebys').length;

  return (
    <div className="px-4 pb-16 pt-6 sm:px-6 sm:py-10">
      <div className="max-w-4xl mx-auto space-y-6">

        {/* ── Header ── */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent">Upcoming sales</p>
            <h1 className="editorial-serif mt-1 text-lg leading-tight text-foreground sm:text-xl">Auction Calendar</h1>
            <p className="text-xs text-muted mt-0.5">
              Fine art auction schedule through December 2026 · Christie&apos;s &amp; Sotheby&apos;s
            </p>
          </div>
          <div className="text-right hidden sm:block">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-lg font-bold font-mono" style={{ color: '#f97316' }}>{christiesCount}</p>
                <p className="text-[10px] text-muted">Christie&apos;s</p>
              </div>
              <div className="w-px h-8 bg-border" />
              <div className="text-center">
                <p className="text-lg font-bold font-mono" style={{ color: '#8b9b00' }}>{sothebysCount}</p>
                <p className="text-[10px] text-muted">Sotheby&apos;s</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Filter Bar ── */}
        <div className="flex flex-wrap items-center gap-2">
          {/* House filter */}
          <div className="flex gap-0.5 bg-background border border-border rounded-lg p-1">
            {(['all', 'christies', 'sothebys'] as House[]).map(h => (
              <button
                key={h}
                onClick={() => setActiveHouse(h)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeHouse === h
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {h === 'all' ? 'All Houses' : h === 'christies' ? "Christie's" : "Sotheby's"}
              </button>
            ))}
          </div>

          {/* Kind filter */}
          <div className="flex gap-0.5 bg-background border border-border rounded-lg p-1">
            {(['all', 'live', 'online'] as AuctionKind[]).map(k => (
              <button
                key={k}
                onClick={() => setActiveKind(k)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                  activeKind === k
                    ? 'bg-accent/15 text-accent'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {k === 'all' ? 'All' : k === 'live' ? '🏛 Live' : '🌐 Online'}
              </button>
            ))}
          </div>

          <span className="text-xs text-muted ml-auto font-mono">{filtered.length} auctions</span>
        </div>

        {/* ── Monthly Sections ── */}
        {grouped.length === 0 ? (
          <div className="text-center py-16 text-muted text-sm">No auctions match the current filter.</div>
        ) : (
          <div className="space-y-8">
            {grouped.map(([monthKey, items]) => (
              <section key={monthKey}>
                {/* Month header */}
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="text-[11px] font-semibold text-muted uppercase tracking-widest whitespace-nowrap">
                    {MONTH_LABELS[monthKey] ?? monthKey}
                  </h2>
                  <span className="text-[10px] text-muted font-mono bg-surface border border-border rounded-full px-2 py-0.5">
                    {items.length}
                  </span>
                  <div className="flex-1 h-px bg-border" />
                </div>

                {/* Auction rows */}
                <div className="space-y-1.5">
                  {items.map((auction, idx) => (
                    <a
                      key={idx}
                      href={auction.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface border border-border hover:border-border-light hover:bg-surface-hover transition-all"
                    >
                      {/* Date */}
                      <span className="w-[72px] shrink-0 text-[11px] font-mono text-muted">
                        {auction.date}
                      </span>

                      {/* House badge */}
                      <span
                        className="px-1.5 py-0.5 rounded text-[10px] font-semibold shrink-0"
                        style={auction.house === 'christies' ? CHR_STYLE : SOT_STYLE}
                      >
                        {auction.house === 'christies' ? 'CHR' : 'SOT'}
                      </span>

                      {/* Title */}
                      <span className="flex-1 text-sm text-foreground group-hover:text-accent transition-colors min-w-0 truncate">
                        {auction.title}
                      </span>

                      {/* Location */}
                      <span className="hidden md:flex items-center gap-1 text-[11px] text-muted shrink-0">
                        <LocationIcon />
                        {auction.location}
                      </span>

                      {/* Online badge */}
                      {auction.kind === 'online' && (
                        <span className="hidden sm:inline text-[10px] text-muted border border-border rounded px-1.5 py-0.5 shrink-0 font-mono">
                          Online
                        </span>
                      )}

                      {/* Arrow */}
                      <ArrowIcon />
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* ── Footer note ── */}
        <p className="text-[10px] text-muted text-center pb-2 font-mono">
          Data sourced from Christie&apos;s and Sotheby&apos;s official calendars · Fine art categories only
        </p>
      </div>
    </div>
  );
}
