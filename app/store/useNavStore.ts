import { create } from "zustand";

interface NavStore {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const useNavStore = create<NavStore>((set) => ({
  activeSection: "Home",
  setActiveSection: (section) =>{
    console.log(section)
    set({ activeSection: section })
  }
}));