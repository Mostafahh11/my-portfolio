import Link from "next/link";
import "../buttons/btns.css";

interface ActionBtnProps {
  href?: string;
  label?: string;
}

export const MygradientBtn = ({
  href = "/projects",
  label = "View My Work",
}: ActionBtnProps) => {
  return (
    <Link href={href} className="gradient-btn">
      {label}
    </Link>
  );
};

export const BlackBtn = ({
  href = "/resume",
  label = "Download CV",
}: ActionBtnProps) => {
  return (
    <Link href={href} className="black-btn">
      {label}
    </Link>
  );
};
