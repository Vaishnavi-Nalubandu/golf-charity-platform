import type React from "react";
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export interface GolfScore {
  id: string;
  value: number;
  date: string;
}

export interface Charity {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  websiteUrl: string;
  featured: boolean;
  active: boolean;
  events: { name: string; date: string; description: string }[];
  category: string;
  totalRaised: number;
}

export interface DrawRecord {
  id: string;
  month: string;
  status: "pending" | "simulation" | "published";
  drawLogic: "random" | "algorithmic";
  drawnNumbers: number[];
  jackpotAmount: number;
  tier4Amount: number;
  tier3Amount: number;
  prizePool: number;
  createdAt: string;
  publishedAt?: string;
}

export interface Winner {
  id: string;
  drawId: string;
  userId: string;
  userName: string;
  matchCount: number;
  prizeAmount: number;
  verificationStatus: "pending" | "approved" | "rejected";
  paymentStatus: "pending" | "paid";
  proofUrl?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user" | "guest";
  subscriptionStatus: "active" | "inactive" | "lapsed" | "cancelled";
  subscriptionPlan?: "monthly" | "yearly";
  subscriptionRenewalDate?: string;
  charityId?: string;
  charityContributionPercent: number;
  totalWinnings: number;
  scores: GolfScore[];
}

const MOCK_CHARITIES: Charity[] = [
  {
    id: "c1",
    name: "Children's Cancer Fund",
    description:
      "Funding breakthrough research and providing compassionate care for children battling cancer. We run specialist treatment programs, family support services, and awareness campaigns across the country.",
    imageUrl: "/assets/generated/charity-children.dim_600x400.jpg",
    websiteUrl: "#",
    featured: true,
    active: true,
    category: "Health",
    totalRaised: 84200,
    events: [
      {
        name: "Charity Golf Day",
        date: "2026-04-15",
        description: "Annual charity golf tournament for research funding",
      },
      {
        name: "Awareness Walk",
        date: "2026-05-20",
        description: "Community awareness walk and fundraiser",
      },
    ],
  },
  {
    id: "c2",
    name: "Veteran Support Network",
    description:
      "Funding mental health support and rehabilitation programs for veterans through the healing power of outdoor sports, including golf therapy.",
    imageUrl: "/assets/generated/charity-children.dim_600x400.jpg",
    websiteUrl: "#",
    featured: false,
    active: true,
    category: "Veterans",
    totalRaised: 62500,
    events: [
      {
        name: "Veterans Open",
        date: "2026-06-10",
        description: "Charity golf day raising funds for veteran mental health",
      },
    ],
  },
  {
    id: "c3",
    name: "Ocean Conservation Alliance",
    description:
      "Protecting marine ecosystems, reducing ocean plastic, and promoting sustainable coastal communities worldwide.",
    imageUrl: "/assets/generated/charity-children.dim_600x400.jpg",
    websiteUrl: "#",
    featured: false,
    active: true,
    category: "Environment",
    totalRaised: 45800,
    events: [
      {
        name: "Beach Cleanup Drive",
        date: "2026-07-05",
        description: "Coastal cleanup and fundraising event",
      },
    ],
  },
  {
    id: "c4",
    name: "Hunger Relief International",
    description:
      "Every swing supports food banks and community kitchens. Our network feeds over 2,000 families per month across 12 countries.",
    imageUrl: "/assets/generated/charity-children.dim_600x400.jpg",
    websiteUrl: "#",
    featured: false,
    active: true,
    category: "Food Security",
    totalRaised: 98100,
    events: [
      {
        name: "Hunger Awareness Round",
        date: "2026-08-12",
        description: "Charity golf tournament with food drive",
      },
    ],
  },
  {
    id: "c5",
    name: "Mental Health Matters",
    description:
      "Breaking the stigma around mental health and providing accessible therapy, crisis support, and community programs for those who need it most.",
    imageUrl: "/assets/generated/charity-children.dim_600x400.jpg",
    websiteUrl: "#",
    featured: false,
    active: true,
    category: "Mental Health",
    totalRaised: 37600,
    events: [
      {
        name: "Mind & Golf Day",
        date: "2026-09-15",
        description: "Golf day raising awareness for mental health",
      },
    ],
  },
];

const MOCK_DRAWS: DrawRecord[] = [
  {
    id: "d1",
    month: "2026-02",
    status: "published",
    drawLogic: "random",
    drawnNumbers: [12, 28, 7, 35, 19],
    jackpotAmount: 2400,
    tier4Amount: 2100,
    tier3Amount: 1500,
    prizePool: 6000,
    createdAt: "2026-02-28",
    publishedAt: "2026-03-01",
  },
  {
    id: "d2",
    month: "2026-03",
    status: "published",
    drawLogic: "algorithmic",
    drawnNumbers: [5, 22, 31, 14, 40],
    jackpotAmount: 2800,
    tier4Amount: 2450,
    tier3Amount: 1750,
    prizePool: 7000,
    createdAt: "2026-03-28",
    publishedAt: "2026-03-29",
  },
  {
    id: "d3",
    month: "2026-04",
    status: "pending",
    drawLogic: "random",
    drawnNumbers: [],
    jackpotAmount: 0,
    tier4Amount: 0,
    tier3Amount: 0,
    prizePool: 7500,
    createdAt: "2026-04-01",
  },
];

const MOCK_WINNERS: Winner[] = [
  {
    id: "w1",
    drawId: "d1",
    userId: "u2",
    userName: "James Thornton",
    matchCount: 5,
    prizeAmount: 2400,
    verificationStatus: "approved",
    paymentStatus: "paid",
  },
  {
    id: "w2",
    drawId: "d1",
    userId: "u3",
    userName: "Sarah Mitchell",
    matchCount: 4,
    prizeAmount: 1050,
    verificationStatus: "approved",
    paymentStatus: "paid",
  },
  {
    id: "w3",
    drawId: "d2",
    userId: "u4",
    userName: "Robert Chen",
    matchCount: 4,
    prizeAmount: 2450,
    verificationStatus: "pending",
    paymentStatus: "pending",
  },
  {
    id: "w4",
    drawId: "d2",
    userId: "u5",
    userName: "Emma Davies",
    matchCount: 3,
    prizeAmount: 875,
    verificationStatus: "approved",
    paymentStatus: "pending",
  },
];

const MOCK_USERS: UserProfile[] = [
  {
    id: "u1",
    name: "Admin User",
    email: "admin@demo.com",
    role: "admin",
    subscriptionStatus: "active",
    subscriptionPlan: "yearly",
    subscriptionRenewalDate: "2027-01-01",
    charityId: "c1",
    charityContributionPercent: 15,
    totalWinnings: 0,
    scores: [],
  },
  {
    id: "u2",
    name: "James Thornton",
    email: "subscriber@demo.com",
    role: "user",
    subscriptionStatus: "active",
    subscriptionPlan: "monthly",
    subscriptionRenewalDate: "2026-05-01",
    charityId: "c2",
    charityContributionPercent: 10,
    totalWinnings: 2400,
    scores: [
      { id: "s1", value: 35, date: "2026-03-20" },
      { id: "s2", value: 28, date: "2026-03-12" },
      { id: "s3", value: 32, date: "2026-03-05" },
      { id: "s4", value: 29, date: "2026-02-25" },
      { id: "s5", value: 31, date: "2026-02-18" },
    ],
  },
  {
    id: "u3",
    name: "Sarah Mitchell",
    email: "sarah@example.com",
    role: "user",
    subscriptionStatus: "active",
    subscriptionPlan: "yearly",
    subscriptionRenewalDate: "2027-01-15",
    charityId: "c3",
    charityContributionPercent: 20,
    totalWinnings: 1050,
    scores: [
      { id: "s6", value: 22, date: "2026-03-19" },
      { id: "s7", value: 19, date: "2026-03-10" },
      { id: "s8", value: 25, date: "2026-03-02" },
      { id: "s9", value: 18, date: "2026-02-22" },
      { id: "s10", value: 21, date: "2026-02-15" },
    ],
  },
  {
    id: "u4",
    name: "Robert Chen",
    email: "robert@example.com",
    role: "user",
    subscriptionStatus: "active",
    subscriptionPlan: "monthly",
    subscriptionRenewalDate: "2026-05-10",
    charityId: "c1",
    charityContributionPercent: 10,
    totalWinnings: 2450,
    scores: [
      { id: "s11", value: 40, date: "2026-03-18" },
      { id: "s12", value: 38, date: "2026-03-09" },
      { id: "s13", value: 42, date: "2026-03-01" },
      { id: "s14", value: 36, date: "2026-02-20" },
      { id: "s15", value: 39, date: "2026-02-13" },
    ],
  },
  {
    id: "u5",
    name: "Emma Davies",
    email: "emma@example.com",
    role: "user",
    subscriptionStatus: "active",
    subscriptionPlan: "monthly",
    subscriptionRenewalDate: "2026-05-05",
    charityId: "c4",
    charityContributionPercent: 15,
    totalWinnings: 875,
    scores: [
      { id: "s16", value: 15, date: "2026-03-17" },
      { id: "s17", value: 12, date: "2026-03-08" },
      { id: "s18", value: 18, date: "2026-02-28" },
      { id: "s19", value: 14, date: "2026-02-19" },
      { id: "s20", value: 16, date: "2026-02-12" },
    ],
  },
];

interface AppContextType {
  currentUser: UserProfile | null;
  setCurrentUser: (u: UserProfile | null) => void;
  charities: Charity[];
  setCharities: React.Dispatch<React.SetStateAction<Charity[]>>;
  draws: DrawRecord[];
  setDraws: React.Dispatch<React.SetStateAction<DrawRecord[]>>;
  winners: Winner[];
  setWinners: React.Dispatch<React.SetStateAction<Winner[]>>;
  users: UserProfile[];
  setUsers: React.Dispatch<React.SetStateAction<UserProfile[]>>;
  updateUserScores: (scores: GolfScore[]) => void;
  jackpotCarryForward: number;
  setJackpotCarryForward: (n: number) => void;
  totalCharityContributions: number;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [charities, setCharities] = useState<Charity[]>(MOCK_CHARITIES);
  const [draws, setDraws] = useState<DrawRecord[]>(MOCK_DRAWS);
  const [winners, setWinners] = useState<Winner[]>(MOCK_WINNERS);
  const [users, setUsers] = useState<UserProfile[]>(MOCK_USERS);
  const [jackpotCarryForward, setJackpotCarryForward] = useState(3200);

  useEffect(() => {
    const saved = localStorage.getItem("golf_current_user");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as UserProfile;
        setCurrentUser(parsed);
      } catch {
        /* ignore */
      }
    }
  }, []);

  const login = (email: string, password: string): boolean => {
    // Demo credentials
    const creds: Record<string, string> = {
      "subscriber@demo.com": "demo123",
      "admin@demo.com": "admin123",
    };
    if (creds[email] !== password) return false;
    const user = MOCK_USERS.find((u) => u.email === email);
    if (!user) return false;
    setCurrentUser(user);
    localStorage.setItem("golf_current_user", JSON.stringify(user));
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("golf_current_user");
  };

  const updateUserScores = (scores: GolfScore[]) => {
    if (!currentUser) return;
    const updated = { ...currentUser, scores };
    setCurrentUser(updated);
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? updated : u)),
    );
    localStorage.setItem("golf_current_user", JSON.stringify(updated));
  };

  const totalCharityContributions =
    users
      .filter((u) => u.subscriptionStatus === "active")
      .reduce((sum, u) => {
        const monthly = u.subscriptionPlan === "yearly" ? 10 : 15;
        return sum + (monthly * u.charityContributionPercent) / 100;
      }, 0) * 24;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        charities,
        setCharities,
        draws,
        setDraws,
        winners,
        setWinners,
        users,
        setUsers,
        updateUserScores,
        jackpotCarryForward,
        setJackpotCarryForward,
        totalCharityContributions,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
