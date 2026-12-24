import { field_guideStoreType } from '../data/trek';
import { create } from 'zustand';
export const field_guideStore=create<field_guideStoreType>()((set)=>({
expeditionData:[],

}));