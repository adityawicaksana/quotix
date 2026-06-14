import { useQuotation } from './QuotationContext';
import { CompanySection } from './form/CompanySection';
import { QuoteDetailsSection } from './form/QuoteDetailsSection';
import { ClientSection } from './form/ClientSection';
import { LineItemsSection } from './form/LineItemsSection';
import { TotalsArea } from './form/TotalsArea';
import { FooterSection } from './form/FooterSection';

function Divider() {
  return <hr className="border-t border-border" />;
}

export function FormPanel() {
  // Form data is accessed via QuotationContext inside each sub-component.
  // This panel just composes sections in order with dividers.
  useQuotation(); // validates we're inside a Provider

  return (
    <div className="gen-no-print overflow-y-auto border-r border-border bg-background px-8 py-8">
      <div className="flex flex-col gap-7">
        <CompanySection />
        <Divider />
        <QuoteDetailsSection />
        <Divider />
        <ClientSection />
        <Divider />
        <LineItemsSection />
        <TotalsArea />
        <Divider />
        <FooterSection />
      </div>
    </div>
  );
}
