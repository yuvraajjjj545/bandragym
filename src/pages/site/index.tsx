import { useLayoutEffect } from "react";
import { useLocation, useParams } from "react-router-dom";

import NotFound from "@/pages/not-found";

import { siteContent as site } from "./wide-room";
import { SiteTemplate } from "./parts";

export function SitePage() {
  const { page } = useParams();
  const { hash } = useLocation();
  const subpage = page === undefined ? undefined : site.pages[page];

  useLayoutEffect( () => {
    const target = hash ? document.getElementById( hash.slice( 1 ) ) : null;
    window.scrollTo( 0, target ? target.getBoundingClientRect().top + window.scrollY : 0 );
  }, [ hash, page ] );

  if ( page !== undefined && !subpage ) {
    return <NotFound />;
  }
  return (
    <SiteTemplate name="wide-room" pack={ site.pack } layout={ site.layout } header={ site.header } footer={ site.footer }>
      { subpage ? subpage.content : <>{ site.hero }{ site.after }</> }
    </SiteTemplate>
  );
}
