import { homeStoreType } from '../data/trek';
import { create } from 'zustand';
export const homeStore=create<homeStoreType>()((set)=>({
    featureHeroData:[],
     
}))