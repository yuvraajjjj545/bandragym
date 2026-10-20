import heroPhoto from "@/assets/gym/hero.jpg";
import groupPhoto from "@/assets/gym/group.jpg";
import coachingPhoto from "@/assets/gym/coaching.jpg";
import floorPhoto from "@/assets/gym/floor.jpg";
import coach1Photo from "@/assets/gym/coach1.jpg";
import coach2Photo from "@/assets/gym/coach2.jpg";
import coach3Photo from "@/assets/gym/coach3.jpg";
import coach4Photo from "@/assets/gym/coach4.jpg";
import exteriorPhoto from "@/assets/gym/exterior.jpg";

export interface SitePhoto {
  src: string;
  alt: string;
  page?: string;
}

export const home = {
  hero: { src: heroPhoto, alt: "A man setting up for a barbell deadlift in a sunlit gym" },
  group: { src: groupPhoto, alt: "A group class doing kettlebell swings by tall windows" },
  coaching: { src: coachingPhoto, alt: "A coach guiding a member through a barbell squat" },
  floor: { src: floorPhoto, alt: "An empty gym floor with squat racks and dumbbells" },
  coach1: { src: coach1Photo, alt: "A strength coach with arms crossed in the gym" },
  coach2: { src: coach2Photo, alt: "A smiling fitness coach in athletic wear" },
  coach3: { src: coach3Photo, alt: "A conditioning coach holding a kettlebell" },
  coach4: { src: coach4Photo, alt: "A mobility coach smiling in a bright studio" },
  exterior: { src: exteriorPhoto, alt: "The street entrance of the gym on a leafy corner in Bandra West" },
} satisfies Record<string, SitePhoto>;
