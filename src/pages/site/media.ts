import trAmaraPhoto from "@/assets/therapist/trAmara.webp";
import trDanaPhoto from "@/assets/therapist/trDana.webp";
import trLuciaPhoto from "@/assets/therapist/trLucia.webp";
import trNiaPhoto from "@/assets/therapist/trNia.webp";
import trRosaPhoto from "@/assets/therapist/trRosa.webp";
import trMayaPhoto from "@/assets/therapist/trMaya.webp";
import trJoPhoto from "@/assets/therapist/trJo.webp";
import trTwoWomenPhoto from "@/assets/therapist/trTwoWomen.webp";
import trArmchairPhoto from "@/assets/therapist/trArmchair.webp";
import trLivingRoomPhoto from "@/assets/therapist/trLivingRoom.webp";
import trBlueChairPhoto from "@/assets/therapist/trBlueChair.webp";
import trTalkPhoto from "@/assets/therapist/trTalk.webp";
import trCouplePhoto from "@/assets/therapist/trCouple.webp";
import trGroupPhoto from "@/assets/therapist/trGroup.webp";
import trNotesPhoto from "@/assets/therapist/trNotes.webp";
import trSupportPhoto from "@/assets/therapist/trSupport.webp";
import trDiscussPhoto from "@/assets/therapist/trDiscuss.webp";
import trSmilePhoto from "@/assets/therapist/trSmile.webp";
import trSofaPhoto from "@/assets/therapist/trSofa.webp";

export interface SitePhoto {
  src: string;
  alt: string;
  page?: string;
}

export const home = {
  trAmara: { src: trAmaraPhoto, alt: "A smiling woman in a tailored jacket" },
  trDana: { src: trDanaPhoto, alt: "A smiling woman in glasses and a pale dress" },
  trLucia: { src: trLuciaPhoto, alt: "A woman with curly hair smiling in an office" },
  trNia: { src: trNiaPhoto, alt: "A woman in a patterned top in front of a whiteboard" },
  trRosa: { src: trRosaPhoto, alt: "A woman in a purple dress holding a tablet" },
  trMaya: { src: trMayaPhoto, alt: "A woman in a dark cardigan smiling in an office" },
  trJo: { src: trJoPhoto, alt: "A woman in a shirt and tie smiling in an office" },
  trTwoWomen: { src: trTwoWomenPhoto, alt: "Two women talking in armchairs in a calm, white room" },
  trArmchair: { src: trArmchairPhoto, alt: "An armchair with a cushion by a window and plants" },
  trLivingRoom: { src: trLivingRoomPhoto, alt: "A bright room with a beige sofa and an armchair" },
  trBlueChair: { src: trBlueChairPhoto, alt: "A blue armchair and a small side table against a white wall" },
  trTalk: { src: trTalkPhoto, alt: "A therapist listening to a client in a bright consulting room" },
  trCouple: { src: trCouplePhoto, alt: "A couple on a sofa in a session with their therapist" },
  trGroup: { src: trGroupPhoto, alt: "A therapist talking with two clients in a bright room" },
  trNotes: { src: trNotesPhoto, alt: "A therapist taking notes while her client talks" },
  trSupport: { src: trSupportPhoto, alt: "A therapist sitting close to a client who is upset" },
  trDiscuss: { src: trDiscussPhoto, alt: "A client explaining something to his therapist across a low table" },
  trSmile: { src: trSmilePhoto, alt: "A man laughing with his counsellor during a session" },
  trSofa: { src: trSofaPhoto, alt: "A sofa with cushions and a soft armchair in a calm room" },
} satisfies Record<string, SitePhoto>;
