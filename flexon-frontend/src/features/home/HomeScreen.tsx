import { useRef, useState } from 'react';
import type { ScrollViewInstance } from 'react-native';

import { eco, type ServicePillar } from '@/copy/eco';
import { EcoShell } from '@/features/eco/EcoShell';
import type { EnquiryChoice } from '@/features/eco/EnquiryForm';
import { EnquiryBand } from '@/features/eco/PillarScreen';

import { Broadcast } from './Broadcast';

/**
 * FLEXON home (`/`, D-31 to D-33): the four businesses first, as a night match broadcast (`Broadcast`): the bar
 * with the mark and no role logins, PLAY big, the others as the organiser set them (`site.getHome`, kept current
 * by `site:home`), the ticker of live facts from FLEXON PLAY; below the fold, the enquiry band only (ECO-008).
 * An Enquire tile opens the enquiry with that business chosen.
 */
export function HomeScreen() {
  const scroll = useRef<ScrollViewInstance>(null);
  const [choose, setChoose] = useState<EnquiryChoice | null>(null);
  const onEnquire = (pillar: ServicePillar) => setChoose((c) => ({ pillar, n: (c?.n ?? 0) + 1 }));
  return (
    <EcoShell scrollRef={scroll} title={eco.pageTitle.home} testID="flexon-home" bare>
      <Broadcast onEnquire={onEnquire} scrollRef={scroll}>
        <EnquiryBand pillar={null} choose={choose} flush title={eco.home.enquiryTitle} sub={eco.home.enquirySub} />
      </Broadcast>
    </EcoShell>
  );
}
