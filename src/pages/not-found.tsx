import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { siteContent as site } from "./site/wide-room";
import { SiteTemplate } from "./site/parts";

export default function NotFound() {
  return (
    <SiteTemplate name="wide-room" pack={ site.pack } layout={ site.layout } header={ site.header } footer={ site.footer }>
      <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-small uppercase tracking-widest text-muted-foreground">Error 404</p>
        <h1 className="text-h1 mt-4">Wrong rack.</h1>
        <p className="text-large mt-6 text-muted-foreground">
          This page skipped leg day and never showed up. Let's get you back to the floor.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg"><Link to="/">Back to home</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/offerings">See memberships</Link></Button>
          <Button asChild size="lg" variant="ghost"><Link to="/contact">Book a free trial</Link></Button>
        </div>
      </section>
    </SiteTemplate>
  );
}
