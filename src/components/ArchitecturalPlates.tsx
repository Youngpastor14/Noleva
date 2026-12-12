import { CollectionSlug, SpatialStudyPlate } from '../data/stays';
import { Destination } from '../data/destinations';
import { JournalArticle } from '../data/journal';

export function CollectionArtwork({
  motif,
  className = 'w-full h-full',
}: {
  motif: 'city' | 'penthouse' | 'residence' | 'villa' | CollectionSlug;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#30242B] text-[#F1E9E0] flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 400 280" className="w-full h-full" fill="none">
        <rect width="400" height="280" fill="#30242B" />
        <circle cx="320" cy="60" r="88" stroke="#A88C62" strokeOpacity="0.22" strokeWidth="1" />
        {motif === 'city' || motif === 'city-stays' ? (
          <>
            <rect x="64" y="64" width="112" height="176" stroke="#F1E9E0" strokeOpacity="0.35" />
            <rect x="196" y="42" width="140" height="198" stroke="#A88C62" strokeOpacity="0.7" />
            <path d="M236 240V140a30 30 0 0 1 60 0v100" stroke="#F1E9E0" strokeWidth="1.25" />
            <line x1="90" y1="100" x2="150" y2="100" stroke="#B58F85" strokeOpacity="0.6" />
            <line x1="90" y1="132" x2="150" y2="132" stroke="#B58F85" strokeOpacity="0.6" />
            <line x1="90" y1="164" x2="150" y2="164" stroke="#B58F85" strokeOpacity="0.6" />
          </>
        ) : motif === 'penthouse' || motif === 'penthouse-living' ? (
          <>
            <line x1="40" y1="196" x2="360" y2="196" stroke="#A88C62" strokeOpacity="0.5" />
            <path d="M72 196V86L200 54L328 86V196" stroke="#F1E9E0" strokeWidth="1.25" />
            <line x1="136" y1="70" x2="136" y2="196" stroke="#F1E9E0" strokeOpacity="0.35" />
            <line x1="200" y1="54" x2="200" y2="196" stroke="#A88C62" strokeOpacity="0.7" />
            <line x1="264" y1="70" x2="264" y2="196" stroke="#F1E9E0" strokeOpacity="0.35" />
            <path d="M60 226Q200 208 340 226" stroke="#B58F85" strokeOpacity="0.7" />
          </>
        ) : motif === 'residence' || motif === 'private-residences' ? (
          <>
            <rect x="70" y="72" width="260" height="156" stroke="#F1E9E0" strokeOpacity="0.35" />
            <path d="M135 228V148a65 65 0 0 1 130 0v80" stroke="#A88C62" strokeWidth="1.4" />
            <circle cx="200" cy="148" r="24" stroke="#B58F85" strokeOpacity="0.8" />
            <line x1="70" y1="228" x2="330" y2="228" stroke="#F1E9E0" strokeOpacity="0.6" />
          </>
        ) : (
          <>
            <path d="M52 178H348" stroke="#A88C62" strokeOpacity="0.8" />
            <path d="M84 178V104H244V178" stroke="#F1E9E0" strokeWidth="1.25" />
            <path d="M244 128H326V178" stroke="#B58F85" strokeWidth="1.25" />
            <rect x="116" y="196" width="168" height="32" stroke="#F1E9E0" strokeOpacity="0.45" />
            <line x1="134" y1="212" x2="266" y2="212" stroke="#A88C62" strokeOpacity="0.55" />
          </>
        )}
      </svg>
    </div>
  );
}

export function DestinationArtwork({
  motif,
  isFuture,
  className = 'w-full h-full',
}: {
  motif: Destination['motif'];
  isFuture?: boolean;
  className?: string;
}) {
  const bg = isFuture ? '#393438' : '#F1E9E0';
  const strokeMain = isFuture ? '#F1E9E0' : '#30242B';
  const accent = isFuture ? '#B58F85' : '#A88C62';

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 260" className="w-full h-full" fill="none">
        <rect width="400" height="260" fill={bg} />
        <rect
          x="18"
          y="18"
          width="364"
          height="224"
          stroke={strokeMain}
          strokeOpacity="0.14"
        />
        {motif === 'ikoyi' && (
          <>
            <circle cx="150" cy="116" r="46" stroke={accent} strokeWidth="1.25" />
            <circle cx="220" cy="126" r="56" stroke={strokeMain} strokeOpacity="0.45" />
            <path d="M100 206H300" stroke={strokeMain} strokeOpacity="0.5" />
            <path d="M180 206V138a20 20 0 0 1 40 0v68" stroke={strokeMain} strokeWidth="1.35" />
          </>
        )}
        {motif === 'vi' && (
          <>
            <rect x="92" y="64" width="64" height="146" stroke={strokeMain} strokeOpacity="0.5" />
            <rect x="168" y="44" width="76" height="166" stroke={accent} strokeWidth="1.35" />
            <rect x="256" y="88" width="52" height="122" stroke={strokeMain} strokeOpacity="0.35" />
            <line x1="60" y1="210" x2="340" y2="210" stroke={strokeMain} strokeOpacity="0.6" />
          </>
        )}
        {motif === 'lekki' && (
          <>
            <path d="M76 184H324" stroke={strokeMain} strokeOpacity="0.6" />
            <path d="M108 184V106H292V184" stroke={strokeMain} strokeWidth="1.25" />
            <path d="M168 184V136a32 32 0 0 1 64 0v48" stroke={accent} strokeWidth="1.4" />
            <path d="M76 208Q200 194 324 208" stroke={accent} strokeOpacity="0.7" />
          </>
        )}
        {motif === 'eko' && (
          <>
            <path d="M56 196H344" stroke={accent} strokeWidth="1.25" />
            <path d="M110 196L155 62H245L290 196" stroke={strokeMain} strokeWidth="1.3" />
            <line x1="200" y1="62" x2="200" y2="196" stroke={strokeMain} strokeOpacity="0.35" />
            <path d="M84 214Q200 200 316 214" stroke={strokeMain} strokeOpacity="0.45" />
          </>
        )}
        {(motif === 'dubai' || motif === 'london' || motif === 'accra') && (
          <>
            <circle cx="200" cy="130" r="64" stroke={accent} strokeOpacity="0.65" />
            <path d="M156 194V126a44 44 0 0 1 88 0v68" stroke={strokeMain} strokeWidth="1.3" />
            <line x1="90" y1="194" x2="310" y2="194" stroke={strokeMain} strokeOpacity="0.45" />
          </>
        )}
      </svg>
    </div>
  );
}

export function SpatialPlateIllustration({
  motif,
  dark = false,
}: {
  motif: SpatialStudyPlate['motif'];
  dark?: boolean;
}) {
  const bg = dark ? '#393438' : '#F1E9E0';
  const ink = dark ? '#F1E9E0' : '#30242B';
  const accent = '#A88C62';
  const secondary = '#B58F85';

  return (
    <svg viewBox="0 0 520 320" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="520" height="320" fill={bg} />
      <rect x="24" y="24" width="472" height="272" stroke={ink} strokeOpacity="0.16" />
      {motif === 'exterior' && (
        <>
          <line x1="60" y1="248" x2="460" y2="248" stroke={accent} strokeWidth="1.4" />
          <rect x="110" y="84" width="300" height="164" stroke={ink} strokeWidth="1.3" />
          <line x1="110" y1="142" x2="410" y2="142" stroke={ink} strokeOpacity="0.4" />
          <line x1="210" y1="84" x2="210" y2="248" stroke={ink} strokeOpacity="0.4" />
          <line x1="310" y1="84" x2="310" y2="248" stroke={ink} strokeOpacity="0.4" />
        </>
      )}
      {motif === 'living' && (
        <>
          <path d="M140 248V136a120 120 0 0 1 240 0v112" stroke={ink} strokeWidth="1.3" />
          <rect x="165" y="198" width="190" height="34" stroke={accent} strokeWidth="1.4" />
          <rect x="210" y="160" width="100" height="14" stroke={secondary} />
        </>
      )}
      {motif === 'bedroom' && (
        <>
          <rect x="120" y="114" width="280" height="130" stroke={ink} strokeOpacity="0.45" />
          <rect x="152" y="148" width="216" height="96" stroke={ink} strokeWidth="1.4" />
          <rect x="172" y="128" width="76" height="28" stroke={accent} />
          <rect x="272" y="128" width="76" height="28" stroke={accent} />
        </>
      )}
      {motif === 'bath' && (
        <>
          <path d="M180 246V122a80 80 0 0 1 160 0v124" stroke={accent} strokeWidth="1.4" />
          <rect x="130" y="196" width="260" height="50" rx="22" stroke={ink} strokeWidth="1.3" />
          <circle cx="260" cy="116" r="22" stroke={secondary} />
        </>
      )}
      {motif === 'terrace' && (
        <>
          <line x1="72" y1="216" x2="448" y2="216" stroke={ink} strokeWidth="1.3" />
          <path d="M72 246Q260 226 448 246" stroke={accent} strokeWidth="1.3" />
          <circle cx="364" cy="108" r="34" stroke={secondary} />
          <rect x="116" y="144" width="180" height="72" stroke={ink} strokeOpacity="0.55" />
        </>
      )}
      {motif === 'workspace' && (
        <>
          <rect x="116" y="138" width="288" height="14" stroke={ink} strokeWidth="1.3" />
          <line x1="140" y1="152" x2="140" y2="246" stroke={ink} strokeWidth="1.3" />
          <line x1="380" y1="152" x2="380" y2="246" stroke={ink} strokeWidth="1.3" />
          <path d="M210 138V98a50 50 0 0 1 100 0v40" stroke={accent} strokeWidth="1.3" />
        </>
      )}
    </svg>
  );
}

export function JournalArtwork({ motif }: { motif: JournalArticle['motif'] }) {
  return (
    <svg viewBox="0 0 400 260" className="w-full h-full" fill="none" aria-hidden="true">
      <rect width="400" height="260" fill="#F1E9E0" />
      <rect x="18" y="18" width="364" height="224" stroke="#30242B" strokeOpacity="0.14" />
      {motif === 'weekend' && (
        <>
          <circle cx="268" cy="96" r="40" stroke="#A88C62" strokeWidth="1.4" />
          <path d="M64 190Q180 156 336 184" stroke="#30242B" strokeWidth="1.3" />
          <path d="M108 190V122a44 44 0 0 1 88 0v60" stroke="#B58F85" strokeWidth="1.3" />
        </>
      )}
      {motif === 'details' && (
        <>
          <path d="M132 214V112a68 68 0 0 1 136 0v102" stroke="#30242B" strokeWidth="1.4" />
          <path d="M168 214V132a32 32 0 0 1 64 0v82" stroke="#A88C62" strokeWidth="1.4" />
          <line x1="90" y1="214" x2="310" y2="214" stroke="#30242B" strokeOpacity="0.5" />
        </>
      )}
      {motif === 'escape' && (
        <>
          <rect x="86" y="72" width="228" height="140" stroke="#30242B" strokeOpacity="0.4" />
          <rect x="116" y="96" width="168" height="92" stroke="#A88C62" strokeWidth="1.3" />
          <circle cx="200" cy="142" r="24" stroke="#B58F85" strokeWidth="1.3" />
        </>
      )}
    </svg>
  );
}
