import { useCallback, useEffect, useState } from 'react';
import { getDestinationBySlug } from './data/destinations';
import { getArticleBySlug } from './data/journal';
import { getPropertyBySlug, PROPERTIES } from './data/stays';
import { BookingDrawer } from './components/BookingDrawer';
import { SearchCriteria } from './components/BookingSearchBar';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { PolicyPage } from './pages/PolicyPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { StaysPage } from './pages/StaysPage';

interface RouteState {
  pathname: string;
  search: string;
}

function readLocation(): RouteState {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(readLocation);
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria>({
    destination: 'all',
    checkIn: '',
    checkOut: '',
    guests: 2,
  });
  const [bookingDrawerOpen, setBookingDrawerOpen] = useState(false);
  const [bookingDrawerPropertySlug, setBookingDrawerPropertySlug] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(readLocation());
      window.scrollTo(0, 0);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextState = { pathname: url.pathname, search: url.search };
    if (
      url.pathname !== window.location.pathname ||
      url.search !== window.location.search
    ) {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    }
    setRoute(nextState);
    window.scrollTo(0, 0);
  }, []);

  const handleHeroSearch = useCallback(
    (criteria: SearchCriteria) => {
      setSearchCriteria(criteria);
      const params = new URLSearchParams();
      if (criteria.destination && criteria.destination !== 'all') {
        params.set('destination', criteria.destination);
      }
      if (criteria.checkIn) params.set('checkIn', criteria.checkIn);
      if (criteria.checkOut) params.set('checkOut', criteria.checkOut);
      if (criteria.guests) params.set('guests', String(criteria.guests));
      const qs = params.toString();
      navigate(qs ? `/stays?${qs}` : '/stays');
    },
    [navigate]
  );

  const openBookingDrawer = useCallback((propertySlug?: string) => {
    setBookingDrawerPropertySlug(propertySlug);
    setBookingDrawerOpen(true);
  }, []);

  const { pathname, search } = route;
  const searchParams = new URLSearchParams(search);
  const collectionQuery = searchParams.get('collection') || undefined;

  const effectiveCriteria: SearchCriteria = {
    destination: searchParams.get('destination') || searchCriteria.destination,
    checkIn: searchParams.get('checkIn') || searchCriteria.checkIn,
    checkOut: searchParams.get('checkOut') || searchCriteria.checkOut,
    guests: Number(searchParams.get('guests')) || searchCriteria.guests,
  };

  // Document title sync per route
  useEffect(() => {
    let title = 'NŌLEVA Stays — Curated Stays & Hospitality';
    if (pathname === '/stays') {
      title = 'Stays — NŌLEVA Stays';
    } else if (pathname.startsWith('/stays/')) {
      const slug = pathname.replace('/stays/', '');
      const prop = getPropertyBySlug(slug);
      title = prop ? `${prop.name} — NŌLEVA Stays` : 'Stays — NŌLEVA Stays';
    } else if (pathname === '/destinations') {
      title = 'Destinations — NŌLEVA Stays';
    } else if (pathname.startsWith('/destinations/')) {
      const slug = pathname.replace('/destinations/', '');
      const dest = getDestinationBySlug(slug);
      title = dest ? `${dest.name} — NŌLEVA Stays` : 'Destinations — NŌLEVA Stays';
    } else if (pathname === '/experiences') {
      title = 'Experiences — NŌLEVA Stays';
    } else if (pathname === '/about') {
      title = 'About — NŌLEVA Stays';
    } else if (pathname === '/journal') {
      title = 'Journal — NŌLEVA Stays';
    } else if (pathname.startsWith('/journal/')) {
      const slug = pathname.replace('/journal/', '');
      const art = getArticleBySlug(slug);
      title = art ? `${art.title} — NŌLEVA Journal` : 'Journal — NŌLEVA Stays';
    } else if (pathname === '/contact') {
      title = 'Contact — NŌLEVA Stays';
    } else if (pathname === '/privacy') {
      title = 'Privacy Policy — NŌLEVA Stays';
    } else if (pathname === '/terms') {
      title = 'Terms & Conditions — NŌLEVA Stays';
    } else if (pathname === '/cancellation') {
      title = 'Cancellation Policy — NŌLEVA Stays';
    }
    document.title = title;
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onSearchStays={handleHeroSearch}
          initialCriteria={searchCriteria}
        />
      );
    }

    if (pathname === '/stays') {
      return (
        <StaysPage
          key={`${search}`}
          initialCriteria={effectiveCriteria}
          initialCollection={collectionQuery}
          onSelectProperty={(slug) => navigate(`/stays/${slug}`)}
        />
      );
    }

    if (pathname.startsWith('/stays/')) {
      const slug = pathname.replace('/stays/', '');
      const property = getPropertyBySlug(slug);
      if (property) {
        return (
          <PropertyDetailPage
            key={property.id}
            property={property}
            initialCheckIn={effectiveCriteria.checkIn}
            initialCheckOut={effectiveCriteria.checkOut}
            initialGuests={effectiveCriteria.guests}
            onNavigate={navigate}
          />
        );
      }
      return (
        <StaysPage
          initialCriteria={effectiveCriteria}
          onSelectProperty={(s) => navigate(`/stays/${s}`)}
        />
      );
    }

    if (pathname === '/destinations') {
      return <DestinationsPage onNavigate={navigate} />;
    }

    if (pathname.startsWith('/destinations/')) {
      const slug = pathname.replace('/destinations/', '');
      return <DestinationsPage selectedSlug={slug} onNavigate={navigate} />;
    }

    if (pathname === '/experiences') {
      return (
        <ExperiencesPage
          onNavigate={navigate}
          onOpenBooking={() => openBookingDrawer(PROPERTIES[0].slug)}
        />
      );
    }

    if (pathname === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (pathname === '/journal') {
      return <JournalPage onNavigate={navigate} />;
    }

    if (pathname.startsWith('/journal/')) {
      const slug = pathname.replace('/journal/', '');
      return <JournalPage selectedSlug={slug} onNavigate={navigate} />;
    }

    if (pathname === '/contact') {
      return <ContactPage />;
    }

    if (pathname === '/privacy') {
      return <PolicyPage type="privacy" onNavigate={navigate} />;
    }

    if (pathname === '/terms') {
      return <PolicyPage type="terms" onNavigate={navigate} />;
    }

    if (pathname === '/cancellation') {
      return <PolicyPage type="cancellation" onNavigate={navigate} />;
    }

    return (
      <HomePage
        onNavigate={navigate}
        onSearchStays={handleHeroSearch}
        initialCriteria={searchCriteria}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F2] text-[#30242B]">
      <Navbar
        currentPath={pathname}
        onNavigate={navigate}
        onOpenBooking={() => {
          const activePropSlug = pathname.startsWith('/stays/')
            ? pathname.replace('/stays/', '')
            : undefined;
          openBookingDrawer(activePropSlug);
        }}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer
        onNavigate={navigate}
        onOpenBooking={() => openBookingDrawer()}
      />

      <BookingDrawer
        open={bookingDrawerOpen}
        onClose={() => setBookingDrawerOpen(false)}
        initialPropertySlug={bookingDrawerPropertySlug}
        initialCheckIn={effectiveCriteria.checkIn}
        initialCheckOut={effectiveCriteria.checkOut}
        initialGuests={effectiveCriteria.guests}
        onViewPropertyPage={(slug) => navigate(`/stays/${slug}`)}
      />
    </div>
  );
}
