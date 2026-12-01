import Split from "./Split";
import Button from "../ui/Button";

export default function AuditCta() {
  return (
    <Split
      soft
      label="Free website audit"
      heading="How is your website performing?"
      image="/images/case_growth.jpg"
      imageAlt="A website analytics dashboard on a laptop"
    >
      <p>
        Get a free review of your website’s speed, search visibility and enquiry journey, with the five improvements
        we’d make first.
      </p>
      <div className="pt-4">
        <Button href="/free-website-audit">Get a Free Website Audit</Button>
      </div>
    </Split>
  );
}
