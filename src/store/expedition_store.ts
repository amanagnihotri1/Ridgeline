import { create } from "zustand";
import { expedition_store_type } from "../data/trek";

const expedition_store=create<expedition_store_type>()((set)=>({
expedition_data:null,
overView:true,

actions:{}

}));