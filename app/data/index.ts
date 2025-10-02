import type { IBranch, IClaimData } from "~/interfaces";

export const claimsStatus: string[] = ["All", "New", "Used", "Canceled"];

export const claims: IClaimData[] = [
  {
    id: 1,
    location: "Pet Clinic",
    status: "new",
    title: "Full Grooming Package",
    discount: 20,
    price: 120,
  },
  {
    id: 2,
    location: "Cutie Paws",
    status: "canceled",
    title: "Nail Trimming",
    discount: 20,
    price: 120,
  },
  {
    id: 3,
    location: "Veterinary Care",
    status: "new",
    title: "Dog Hair Dye",
    discount: 20,
    price: 120,
  },
  {
    id: 4,
    location: "Pet Clinic",
    status: "used",
    title: "Full Grooming Package",
    discount: 20,
    price: 120,
  },
  {
    id: 5,
    location: "Cutie Paws",
    status: "canceled",
    title: "Nail Trimming",
    discount: 20,
    price: 120,
  },
  {
    id: 6,
    location: "Veterinary Care",
    status: "used",
    title: "Dog Hair Dye",
    discount: 20,
    price: 120,
  },
];

export const branches: IBranch[] = [
  {
    id: 1,
    name: "Saudi Arabia",
    region: "Riyadh Region",
    open: false,
    details: {
      thumbnail: "/images/download (1).jpg",
      branchType: "Main Branch",
      desc: "Providing top notch horse boarding facilities and expert veterinary care for all your equine needs.",
      images: [
        "/images/download (1).jpg",
        "/images/download (1).jpg",
        "/images/download (1).jpg",
      ],
      workingHours: [
        { day: "Sunday", from: "8:00 AM", to: "4:00 PM" },
        { day: "Monday", from: "8:00 AM", to: "4:00 PM" },
      ],
      address: "23 Al-Maadi Main Street, Riyadh, Saudi Arabia",
      lat: 24.7136,
      lng: 46.6753,
      contact: "saudiarabia@gmail.com",
    },
  },
  {
    id: 2,
    name: "Cairo Branch",
    region: "Cairo Region",
    open: true,
    details: {
      thumbnail: "/images/download (1).jpg",
      branchType: "Main Branch",
      desc: "Providing top notch horse boarding facilities and expert veterinary care for all your equine needs.",
      images: [
        "/images/download (1).jpg",
        "/images/download (1).jpg",
        "/images/download (1).jpg",
      ],
      workingHours: [
        { day: "Sunday", from: "8:00 AM", to: "4:00 PM" },
        { day: "Monday", from: "8:00 AM", to: "4:00 PM" },
      ],
      address: "23 Al-Maadi Main Street, Cairo, Egypt",
      lat: 29.9627,
      lng: 31.2599,
      contact: "cairobranch@gmail.com",
    },
  },
  {
    id: 3,
    name: "Egypt",
    region: "Cairo Region",
    open: true,
    details: {
      thumbnail: "/images/download (1).jpg",
      branchType: "Main Branch",
      desc: "Providing top notch horse boarding facilities and expert veterinary care for all your equine needs.",
      images: [
        "/images/download (1).jpg",
        "/images/download (1).jpg",
        "/images/download (1).jpg",
      ],
      workingHours: [
        { day: "Sunday", from: "8:00 AM", to: "4:00 PM" },
        { day: "Monday", from: "8:00 AM", to: "4:00 PM" },
      ],
      address: "23 Al-Maadi Main Street, Cairo, Egypt",
      lat: 29.9627,
      lng: 31.2599,
      contact: "egyptbranch@gmail.com",
    },
  },
];
