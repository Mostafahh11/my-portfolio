import { profile as defaultProfile, type ProfileData } from "@/data/portfolio";
import "./Title.css";

interface NameAndTitleProps {
  profile?: ProfileData;
}

export const NameAndTitle = ({
  profile = defaultProfile,
}: NameAndTitleProps) => {
  return (
    <div className="name">
      <h2>{profile.greeting}</h2>

      <h1 className="hero-name">
        <span className="FirstName">{profile.firstName}</span>
        <span className="secoundName">{profile.lastName}</span>
      </h1>

      <p className="bio">{profile.headline}</p>
    </div>
  );
};
