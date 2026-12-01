import Split from "./Split";
import Button from "../ui/Button";

export default function AboutIntro() {
  return (
    <Split
      label="Who we are"
      heading="One team for every part of your digital growth."
      image="/images/who_team.jpg"
      imageAlt="A team gathered around a laptop reviewing work together"
    >
      <p>
        We bring strategy, branding, website design and digital marketing together, so your brand, your website and
        your campaigns all work towards the same goals. Wherever your business is based, you work with one team and one
        point of contact.
      </p>
      <div className="pt-4">
        <Button href="/about">About Us</Button>
      </div>
    </Split>
  );
}
