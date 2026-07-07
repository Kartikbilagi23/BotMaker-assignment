import roboRace from "../assets/images/robo.jpg";
import lineFollower from "../assets/images/linefollow.jpg";
import rcRacing from "../assets/images/rcracing.jpg";
import drone from "../assets/images/drone.jpg";
import roboHockey from "../assets/images/rhockey.jpg";
import roboWar from "../assets/images/robowar.jpg";

export interface Discipline {
  id: number;
  title: string;
  image: string;
}

export const disciplines: Discipline[] = [
  {
    id: 1,
    title: "Robo Race",
    image: roboRace,
  },
  {
    id: 2,
    title: "Line Follower",
    image: lineFollower,
  },
  {
    id: 3,
    title: "RC Racing",
    image: rcRacing,
  },
  {
    id: 4,
    title: "FPV Drone Racing & Aeromodelling",
    image: drone,
  },
  {
    id: 5,
    title: "Robo Hockey",
    image: roboHockey,
  },
  {
    id: 6,
    title: "Robo War",
    image: roboWar,
  },
];