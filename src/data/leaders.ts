export type Category = "mp" | "senator" | "governor" | "mca";

export interface Leader {
  id: string;
  name: string;
  party: string;
  county: string;
  constituency?: string;
  ward?: string;
  image: string;
  votes: number;
}

export interface CategoryInfo {
  id: Category;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const categories: CategoryInfo[] = [
  {
    id: "mp",
    title: "Member of Parliament",
    description: "Vote for your favorite MP representing your constituency in the National Assembly",
    icon: "🏛️",
    color: "from-red-500 to-red-700",
  },
  {
    id: "senator",
    title: "Senator",
    description: "Vote for the senator who best represents your county in the Senate",
    icon: "📜",
    color: "from-emerald-500 to-emerald-700",
  },
  {
    id: "governor",
    title: "Governor",
    description: "Vote for the governor leading your county government",
    icon: "🏢",
    color: "from-blue-500 to-blue-700",
  },
  {
    id: "mca",
    title: "Member of County Assembly",
    description: "Vote for your MCA representing your ward in the county assembly",
    icon: "🗳️",
    color: "from-amber-500 to-amber-700",
  },
];

export const initialLeaders: Record<Category, Leader[]> = {
  mp: [
    { id: "mp1", name: "James Mwangi", party: "UDA", county: "Nairobi", constituency: "Westlands", image: "👨‍💼", votes: 1243 },
    { id: "mp2", name: "Grace Wanjiku", party: "ODM", county: "Nairobi", constituency: "Langata", image: "👩‍💼", votes: 987 },
    { id: "mp3", name: "Peter Otieno", party: "ANC", county: "Kisumu", constituency: "Kisumu Central", image: "👨‍💼", votes: 756 },
    { id: "mp4", name: "Mary Akinyi", party: "ODM", county: "Siaya", constituency: "Alego Usonga", image: "👩‍💼", votes: 1102 },
    { id: "mp5", name: "David Kipchoge", party: "UDA", county: "Uasin Gishu", constituency: "Ainabkoi", image: "👨‍💼", votes: 889 },
    { id: "mp6", name: "Fatuma Hassan", party: "ODM", county: "Mombasa", constituency: "Nyali", image: "👩‍💼", votes: 654 },
    { id: "mp7", name: "John Kamau", party: "UDA", county: "Kiambu", constituency: "Kiambu Town", image: "👨‍💼", votes: 1345 },
    { id: "mp8", name: "Amina Osman", party: "ODM", county: "Wajir", constituency: "Wajir East", image: "👩‍💼", votes: 432 },
    { id: "mp9", name: "Samuel Kiprop", party: "UDA", county: "Nandi", constituency: "Emgwen", image: "👨‍💼", votes: 978 },
    { id: "mp10", name: "Lucy Waithera", party: "Jubilee", county: "Nyeri", constituency: "Tetu", image: "👩‍💼", votes: 567 },
    { id: "mp11", name: "Patrick Musyoka", party: "Wiper", county: "Machakos", constituency: "Machakos Town", image: "👨‍💼", votes: 823 },
    { id: "mp12", name: "Catherine Nyokabi", party: "UDA", county: "Nakuru", constituency: "Nakuru Town West", image: "👩‍💼", votes: 1089 },
  ],
  senator: [
    { id: "sen1", name: "Hon. Michael Njeru", party: "UDA", county: "Nairobi", image: "👨‍⚖️", votes: 2341 },
    { id: "sen2", name: "Hon. Rose Onyango", party: "ODM", county: "Kisumu", image: "👩‍⚖️", votes: 1876 },
    { id: "sen3", name: "Hon. Ali Hassan", party: "ODM", county: "Mombasa", image: "👨‍⚖️", votes: 1543 },
    { id: "sen4", name: "Hon. Joyce Parvin", party: "UDA", county: "Uasin Gishu", image: "👩‍⚖️", votes: 1234 },
    { id: "sen5", name: "Hon. Charles Mutua", party: "Wiper", county: "Machakos", image: "👨‍⚖️", votes: 987 },
    { id: "sen6", name: "Hon. Amina Abdalla", party: "UDA", county: "Garissa", image: "👩‍⚖️", votes: 765 },
    { id: "sen7", name: "Hon. Benson Ochieng", party: "ODM", county: "Siaya", image: "👨‍⚖️", votes: 1456 },
    { id: "sen8", name: "Hon. Martha Koome", party: "Independent", county: "Meru", image: "👩‍⚖️", votes: 1098 },
  ],
  governor: [
    { id: "gov1", name: "Hon. Johnson Sakaja", party: "UDA", county: "Nairobi", image: "🏛️", votes: 3456 },
    { id: "gov2", name: "Hon. Anyang Nyong'o", party: "ODM", county: "Kisumu", image: "🏛️", votes: 2876 },
    { id: "gov3", name: "Hon. Abdulswamad Nassir", party: "ODM", county: "Mombasa", image: "🏛️", votes: 2234 },
    { id: "gov4", name: "Hon. Jackson Mandago", party: "UDA", county: "Uasin Gishu", image: "🏛️", votes: 1987 },
    { id: "gov5", name: "Hon. Alfred Mutua", party: "Wiper", county: "Machakos", image: "🏛️", votes: 1654 },
    { id: "gov6", name: "Hon. Susan Kihika", party: "UDA", county: "Nakuru", image: "🏛️", votes: 2109 },
    { id: "gov7", name: "Hon. James Orengo", party: "ODM", county: "Siaya", image: "🏛️", votes: 1876 },
    { id: "gov8", name: "Hon. Anne Waiguru", party: "UDA", county: "Kirinyaga", image: "🏛️", votes: 1543 },
  ],
  mca: [
    { id: "mca1", name: "Kevin Odhiambo", party: "ODM", county: "Nairobi", ward: "Westlands Ward", image: "🧑‍💼", votes: 567 },
    { id: "mca2", name: "Priscilla Njeri", party: "UDA", county: "Kiambu", ward: "Kabete Ward", image: "👩‍💼", votes: 432 },
    { id: "mca3", name: "Hassan Abdi", party: "ODM", county: "Mombasa", ward: "Old Town Ward", image: "👨‍💼", votes: 389 },
    { id: "mca4", name: "Faith Wambui", party: "Jubilee", county: "Nyeri", ward: "Township Ward", image: "👩‍💼", votes: 654 },
    { id: "mca5", name: "Martin Kiplagat", party: "UDA", county: "Bomet", ward: "Siliboi Ward", image: "👨‍💼", votes: 298 },
    { id: "mca6", name: "Esther Achieng", party: "ODM", county: "Homa Bay", ward: "Rangwe Ward", image: "👩‍💼", votes: 445 },
    { id: "mca7", name: "Joseph Kimani", party: "UDA", county: "Nakuru", ward: "Naivasha Ward", image: "👨‍💼", votes: 521 },
    { id: "mca8", name: "Rose Adhiambo", party: "ODM", county: "Siaya", ward: "Yala Ward", image: "👩‍💼", votes: 376 },
    { id: "mca9", name: "Peter Mwangi", party: "Wiper", county: "Machakos", ward: "Kangundo Ward", image: "👨‍💼", votes: 412 },
    { id: "mca10", name: "Nancy Waceke", party: "UDA", county: "Machakos", ward: "Athi River Ward", image: "👩‍💼", votes: 587 },
  ],
};

export const VOTE_COST = 10;
