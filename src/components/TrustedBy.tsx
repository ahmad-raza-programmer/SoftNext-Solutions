import { AwsLogo, StripeLogo, FigmaLogo } from './Logos';

interface Brand {
  name: string;
  slug: string;
  color: string;
  src?: string;
  hideText?: boolean;
  Component?: React.ComponentType<{ className?: string }>;
}

export default function TrustedBy() {
  const brands: Brand[] = [
    { name: 'Google', slug: 'google', color: '5F6368', src: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg' },
    { name: 'Microsoft', slug: 'microsoft', color: '5E5E5E', src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
    { name: 'AWS', slug: 'amazonaws', color: '232F3E', Component: AwsLogo, hideText: true },
    { name: 'Salesforce', slug: 'salesforce', color: '00A1E0' },
    { name: 'Slack', slug: 'slack', color: '000000', src: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg' },
    { name: 'Stripe', slug: 'stripe', color: '635BFF', Component: StripeLogo, hideText: true },
    { name: 'HubSpot', slug: 'hubspot', color: 'FF7A59' },
    { name: 'Figma', slug: 'figma', color: 'F24E1E', Component: FigmaLogo }
  ];
  
  return (
    <section className="py-10 bg-white border-b border-brand-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-sm font-semibold text-brand-muted uppercase tracking-wider text-center">Trusted by innovative companies worldwide</p>
      </div>
      
      <div className="relative w-full flex overflow-hidden">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10"></div>
        
        {/* Scrolling Content */}
        <div className="flex animate-scroll whitespace-nowrap items-center">
          {/* Double the list for seamless infinite scroll */}
          {[...brands, ...brands, ...brands].map((brand, idx) => (
            <div key={idx} className="mx-8 flex items-center justify-center gap-3">
              {brand.Component ? (
                <brand.Component className="h-8 w-auto" />
              ) : (
                <img 
                  src={brand.src || `https://cdn.simpleicons.org/${brand.slug}/${brand.color}`} 
                  alt={`${brand.name} logo`} 
                  className="h-8 w-auto"
                  referrerPolicy="no-referrer"
                />
              )}
              {!brand.hideText && (
                <span 
                  className="text-2xl font-bold uppercase tracking-tighter"
                  style={{ color: `#${brand.color}` }}
                >
                  {brand.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
