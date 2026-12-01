import fs from 'node:fs';
import path from 'node:path';
import SectionHeading from './ui/SectionHeading';
import VehicleCard from './VehicleCard';
import { fleet } from '@/data/fleet';
import { img } from '@/lib/images';

/** Image data if the file exists in /public, otherwise null (card shows a placeholder). */
function imageIfPresent(key) {
  const image = img(key);
  const file = path.join(process.cwd(), 'public', decodeURI(image.src));
  return fs.existsSync(file) ? image : null;
}

export default function FleetSection() {
  return (
    <section id="fleet" aria-labelledby="fleet-title" className="section bg-cream">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading
            id="fleet-title"
            eyebrow=""
            title="Choose Your Perfect Ride"
            text="Find the right vehicle for your Kashmir journey. Every car comes with an experienced local driver."
          />
          <p className="text-sm text-muted md:max-w-xs md:text-right">Large group? 18 and 27 seater buses are available on request.</p>
        </div>

        {/* Flex-wrap so a short last row stays centred */}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {fleet.map((v) => (
            <div key={v.id} className="flex w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.667rem)]">
              <VehicleCard vehicle={v} image={imageIfPresent(v.image)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
