import { Sparkles, Shield, Users, Globe, Zap } from 'lucide-react';

const clients = [
  { icon: Sparkles, name: 'Savvy Venus' },
  { icon: Shield, name: 'Veritas Quality Homes' },
  { icon: Users, name: 'Badal Vet' },
  { icon: Users, name: 'KratosBI' },
  
];

const ClientsSection = () => {
  return (
    <section className="py-8 border-y border-border bg-muted/30">
      <div className="container">
        <div className="flex items-center justify-center gap-8 overflow-hidden">
          <div className="flex gap-16 items-center">
            {clients.map((client, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-muted-foreground shrink-0"
              >
                <client.icon className="w-5 h-5" />
                <span className="font-semibold text-sm whitespace-nowrap">
                  {client.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
