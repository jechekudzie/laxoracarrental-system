import { Head, Link, usePage } from '@inertiajs/react';
import {
    CalendarCheck,
    Check,
    Fuel,
    Gauge,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Settings2,
    ShieldCheck,
    Sparkles,
    Users,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { dashboard, login } from '@/routes';

type FleetVehicle = {
    name: string;
    category: string | null;
    seats: number | null;
    transmission: string | null;
    fuel_type: string | null;
    daily_rate: number;
    currency: string;
    km_per_day_limit: number | null;
    units: number;
};

type Destination = {
    name: string;
    km: number;
    photo: string;
    note: string;
    suits: string;
};

type PhotoCredit = {
    subject: string;
    author: string;
    licence: string;
    href: string;
};

const CONTACT = {
    phoneDisplay: '+263 77 000 0000',
    phoneHref: 'tel:+26377000000',
    whatsapp: '26377000000',
    email: 'hello@laxora.co.zw',
    city: 'Harare, Zimbabwe',
};

const SERIF = "font-['Bodoni_Moda',Didot,'Bodoni_MT',serif]";

const FLEET_PHOTOS: Array<[keyword: string, photo: string]> = [
    ['rocco', '/images/home/hilux-rocco.jpg'],
    ['hilux', '/images/home/hilux.jpg'],
    ['fortuner', '/images/home/fortuner.jpg'],
    ['coaster', '/images/home/coaster.jpg'],
    ['fit', '/images/home/fit.jpg'],
];

const DESTINATIONS: Destination[] = [
    {
        name: 'Nyanga',
        km: 268,
        photo: '/images/home/nyanga.jpg',
        note: 'Mountain passes, trout dams and cool air in the Eastern Highlands.',
        suits: 'Fortuner or Hilux for the steep gravel sections.',
    },
    {
        name: 'Great Zimbabwe',
        km: 320,
        photo: '/images/home/great-zimbabwe.jpg',
        note: 'The stone city outside Masvingo, on tar all the way.',
        suits: 'Any vehicle. The Fit is the economical choice.',
    },
    {
        name: 'Kariba',
        km: 365,
        photo: '/images/home/kariba.jpg',
        note: 'Houseboats, tiger fishing and sunsets over the lake.',
        suits: 'Fortuner for families, Coaster for a group.',
    },
    {
        name: 'Victoria Falls',
        km: 878,
        photo: '/images/home/victoria-falls.jpg',
        note: 'Two days at an easy pace through Bulawayo and Hwange.',
        suits: 'Fortuner or Hilux, with room for luggage.',
    },
];

const PHOTO_CREDITS: PhotoCredit[] = [
    {
        subject: 'Black Toyota Fortuner',
        author: 'Captainmorlypogi1959',
        licence: 'CC0',
        href: 'https://commons.wikimedia.org/wiki/File:Toyota_Fortuner_4x2_E_2024_(3).jpg',
    },
    {
        subject: 'Toyota Fortuner',
        author: 'Autosdeprimera',
        licence: 'CC BY 3.0',
        href: 'https://commons.wikimedia.org/wiki/File:2021_Toyota_Fortuner_4.0_SRV_4x4_(Colombia)_front_view.png',
    },
    {
        subject: 'Leather interior',
        author: 'rawpixel',
        licence: 'CC0',
        href: 'https://www.rawpixel.com/image/6032420/car-interior-free-public-domain-cc0-photo',
    },
    {
        subject: 'Toyota Hilux',
        author: 'Chanokchon',
        licence: 'CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:2020_Toyota_Hilux_Revo_Prerunner_Double-Cab_2.4_Mid.jpg',
    },
    {
        subject: 'Toyota Hilux Rocco',
        author: 'Chanokchon',
        licence: 'CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:2020_Toyota_Hilux_Revo_4x4_Double-Cab_2.8_Rocco.jpg',
    },
    {
        subject: 'Toyota Coaster',
        author: 'Novoklimov',
        licence: 'CC0',
        href: 'https://commons.wikimedia.org/wiki/File:Toyota_Coaster_in_Egypt_04.jpg',
    },
    {
        subject: 'Honda Fit',
        author: 'TTTNIS',
        licence: 'CC0',
        href: 'https://commons.wikimedia.org/wiki/File:2015-2017_Honda_Fit_Hybrid_F_Package.jpg',
    },
    {
        subject: 'Nyanga',
        author: 'Seabifar',
        licence: 'CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Eastern_Highlands_Nyanga.jpg',
    },
    {
        subject: 'Great Zimbabwe',
        author: 'Janice Bell',
        licence: 'CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Great-zim-aerial-looking-West.JPG',
    },
    {
        subject: 'Kariba',
        author: 'Zimrh',
        licence: 'CC BY-SA 3.0',
        href: 'https://commons.wikimedia.org/wiki/File:Kariba_Kapenta_Rig.JPG',
    },
    {
        subject: 'Victoria Falls',
        author: 'Bernard Gagnon',
        licence: 'CC BY-SA 4.0',
        href: 'https://commons.wikimedia.org/wiki/File:Victoria_Falls,_Zimbabwe_01.jpg',
    },
];

const REQUIREMENTS = [
    'Driver aged 25 or older',
    'A valid driver’s licence recognised in Zimbabwe',
    'At least 2 years of driving experience',
    'National ID or passport',
    'An International Driving Permit for foreign drivers, where required',
];

const PREPARATION = [
    'Serviced on schedule and checked before it leaves the yard',
    'Valeted inside and out',
    'Inspected with you at handover, using our written checklist',
    'Licensed and insured for Zimbabwean roads',
];

const STEPS = [
    {
        title: 'See your price',
        body: 'Choose a vehicle and your dates. The estimate shows the rental cost and the kilometres included.',
    },
    {
        title: 'Send the request',
        body: 'Your request reaches us on WhatsApp with the details filled in. We confirm availability and the deposit.',
    },
    {
        title: 'Collect and drive',
        body: 'Bring your licence and ID. We walk around the vehicle with you, sign the agreement and hand over the keys.',
    },
];

function photoFor(name: string): string | null {
    const lower = name.toLowerCase();

    return (
        FLEET_PHOTOS.find(([keyword]) => lower.includes(keyword))?.[1] ?? null
    );
}

function capitalise(value: string | null): string | null {
    return value ? value.charAt(0).toUpperCase() + value.slice(1) : null;
}

function formatMoney(amount: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
        maximumFractionDigits: 0,
    }).format(amount);
}

function formatDate(value: string): string {
    return new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

function rentalDays(pickup: string, dropOff: string): number | null {
    if (!pickup || !dropOff) {
        return null;
    }

    const difference =
        new Date(`${dropOff}T00:00:00`).getTime() -
        new Date(`${pickup}T00:00:00`).getTime();

    if (Number.isNaN(difference) || difference < 0) {
        return null;
    }

    return Math.max(1, Math.round(difference / 86_400_000));
}

function whatsappLink(message: string): string {
    return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(message)}`;
}

function delay(ms: number): CSSProperties {
    return { '--lx-delay': `${ms}ms` } as CSSProperties;
}

function useScrolled(threshold = 40): boolean {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > threshold);

        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, [threshold]);

    return scrolled;
}

/**
 * Counts from the previous value to the new one whenever the target changes.
 */
function useCountUp(target: number, duration = 900): number {
    const [value, setValue] = useState(target);
    const previous = useRef(target);

    useEffect(() => {
        const from = previous.current;
        previous.current = target;

        if (
            from === target ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            setValue(target);

            return;
        }

        const start = performance.now();
        let frame = requestAnimationFrame(function tick(now: number) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);

            setValue(Math.round(from + (target - from) * eased));

            if (progress < 1) {
                frame = requestAnimationFrame(tick);
            }
        });

        return () => cancelAnimationFrame(frame);
    }, [target, duration]);

    return value;
}

function Reveal({
    children,
    className = '',
    wait = 0,
}: {
    children: ReactNode;
    className?: string;
    wait?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={delay(wait)}
            className={`lx-reveal ${visible ? 'is-visible' : ''} ${className}`}
        >
            {children}
        </div>
    );
}

const fieldClass =
    'h-12 w-full border-0 border-b border-white/30 bg-transparent px-0 text-[17px] text-white outline-none transition-colors [color-scheme:dark] focus-visible:border-[#E3C77F]';

const focusRing =
    'outline-none focus-visible:ring-2 focus-visible:ring-[#E3C77F] focus-visible:ring-offset-2 focus-visible:ring-offset-black';

const goldButton = `lx-button inline-flex h-[52px] items-center justify-center gap-2.5 bg-[#C2943F] px-8 text-[15px] font-semibold tracking-wide text-black ${focusRing}`;

export default function Welcome({ fleet }: { fleet: FleetVehicle[] }) {
    const { auth } = usePage<{ auth: { user: unknown } }>().props;
    const scrolled = useScrolled();
    const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

    const [vehicleName, setVehicleName] = useState(fleet[0]?.name ?? '');
    const [pickup, setPickup] = useState('');
    const [dropOff, setDropOff] = useState('');
    const [destination, setDestination] = useState(DESTINATIONS[0]);
    const kilometres = useCountUp(destination.km);
    const [category, setCategory] = useState('All');

    const categories = useMemo(
        () => [
            ...new Set(
                fleet
                    .map((item) => item.category)
                    .filter((name): name is string => Boolean(name)),
            ),
        ],
        [fleet],
    );
    const visibleFleet =
        category === 'All'
            ? fleet
            : fleet.filter((item) => item.category === category);
    const assurances = [
        {
            icon: ShieldCheck,
            title: 'Insured fleet',
            body: 'Every vehicle is licensed and insured.',
        },
        {
            icon: Gauge,
            title: `${fleet[0]?.km_per_day_limit ?? 200} km a day`,
            body: 'Included in every daily rate.',
        },
        {
            icon: Sparkles,
            title: 'Valeted for you',
            body: 'Serviced and cleaned before each hire.',
        },
        {
            icon: CalendarCheck,
            title: 'Refundable deposit',
            body: 'Returned when the vehicle comes back as it left.',
        },
    ];

    const vehicle = fleet.find((item) => item.name === vehicleName) ?? null;
    const days = rentalDays(pickup, dropOff);
    const hasInvalidDates = Boolean(pickup && dropOff && days === null);
    const total = vehicle && days ? vehicle.daily_rate * days : null;
    const includedKm =
        vehicle?.km_per_day_limit && days
            ? vehicle.km_per_day_limit * days
            : null;

    const requestMessage =
        vehicle && days && total !== null
            ? `Hello Laxora, I would like to hire a ${vehicle.name} from ${formatDate(pickup)} to ${formatDate(dropOff)} (${days} ${days === 1 ? 'day' : 'days'}). The website estimate is ${formatMoney(total, vehicle.currency)}. Is it available?`
            : 'Hello Laxora, I would like to hire a vehicle. Please send me availability and rates.';

    const choose = (name: string) => {
        setVehicleName(name);
        document
            .getElementById('estimate')
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    return (
        <>
            <Head title="Laxora Car Rental | Luxury car, 4×4 and coach hire in Harare">
                <meta
                    name="description"
                    content="Laxora Car Rental in Harare. Hire a Toyota Fortuner, Hilux, Coaster or an economical hybrid, prepared to a first-class standard. See your price and reserve on WhatsApp."
                />
                <link
                    href="https://fonts.bunny.net/css?family=bodoni-moda:400,400i,500,600"
                    rel="stylesheet"
                />
            </Head>

            <div className="min-h-screen bg-black text-white antialiased">
                <header
                    className={`fixed inset-x-0 top-0 z-50 bg-black transition-[border-color] duration-500 ${scrolled ? 'border-b border-[#C2943F]/35' : 'border-b border-transparent'}`}
                >
                    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-10">
                        <a
                            href="#top"
                            aria-label="Laxora Car Rental, back to top"
                            className={`shrink-0 ${focusRing}`}
                        >
                            <img
                                src="/logo.jpg"
                                alt="Laxora Car Rental"
                                className="h-16 w-auto mix-blend-screen [filter:invert(1)_hue-rotate(180deg)]"
                            />
                        </a>

                        <nav
                            aria-label="Main"
                            className="hidden items-center gap-10 text-[15px] md:flex"
                        >
                            {[
                                ['#fleet', 'The fleet'],
                                ['#routes', 'Journeys'],
                                ['#hire', 'How hire works'],
                                ['#contact', 'Contact'],
                            ].map(([href, label]) => (
                                <a
                                    key={href}
                                    href={href}
                                    className={`group relative py-2 text-white/80 transition-colors hover:text-white ${focusRing}`}
                                >
                                    {label}
                                    <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#C2943F] transition-transform duration-500 group-hover:scale-x-100" />
                                </a>
                            ))}
                        </nav>

                        <div className="flex items-center gap-6">
                            <a
                                href={CONTACT.phoneHref}
                                className={`hidden items-center gap-2 text-[15px] text-white/90 hover:text-[#E3C77F] lg:flex ${focusRing}`}
                            >
                                <Phone className="h-4 w-4" aria-hidden />
                                {CONTACT.phoneDisplay}
                            </a>
                            <a
                                href="#estimate"
                                className={`border border-[#C2943F] px-5 py-2.5 text-[15px] font-medium text-[#E3C77F] transition-colors duration-300 hover:bg-[#C2943F] hover:text-black ${focusRing}`}
                            >
                                Reserve
                            </a>
                        </div>
                    </div>
                </header>

                <main id="top">
                    {/* Hero */}
                    <section className="relative isolate overflow-hidden">
                        <div className="absolute inset-0 -z-10 bg-black">
                            <div className="absolute inset-y-0 right-0 w-full overflow-hidden lg:w-[66%]">
                                <img
                                    src="/images/home/hero.jpg"
                                    alt=""
                                    className="lx-kenburns h-full w-full object-cover object-[45%_40%]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10 lg:via-black/25 lg:to-transparent" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                            </div>
                        </div>

                        <div className="mx-auto flex min-h-[780px] max-w-7xl flex-col justify-end px-5 pt-40 pb-14 sm:px-10 lg:min-h-[min(100svh,940px)]">
                            <p
                                className={`${SERIF} lx-fade-up text-xl text-[#E3C77F] italic`}
                                style={delay(100)}
                            >
                                Laxora Car Rental, Harare
                            </p>
                            <h1
                                className={`${SERIF} mt-5 max-w-5xl text-[52px] leading-[1.02] font-normal tracking-[-0.015em] sm:text-[84px] lg:text-[104px]`}
                            >
                                <span className="lx-line">
                                    <span style={delay(250)}>
                                        Where every ride
                                    </span>
                                </span>
                                <span className="lx-line">
                                    <span style={delay(420)}>
                                        feels{' '}
                                        <em className="lx-gold-text pr-2">
                                            first class.
                                        </em>
                                    </span>
                                </span>
                            </h1>
                            <span
                                aria-hidden
                                className="lx-draw mt-9 block h-px w-40 bg-[#C2943F]"
                                style={delay(900)}
                            />
                            <p
                                className="lx-fade-up mt-8 max-w-xl text-lg leading-relaxed text-white/80"
                                style={delay(1000)}
                            >
                                SUVs, double cabs and coaches, serviced, valeted
                                and waiting for you in Harare. Choose your dates
                                and see your price below.
                            </p>

                            {/* Price estimate */}
                            <form
                                id="estimate"
                                aria-label="Price estimate"
                                onSubmit={(event) => event.preventDefault()}
                                className="lx-fade-up mt-14 scroll-mt-32 border border-[#C2943F]/40 bg-black/65 p-6 backdrop-blur-md sm:p-8"
                                style={delay(1200)}
                            >
                                <div className="grid gap-7 lg:grid-cols-[1.4fr_1fr_1fr]">
                                    <label className="block">
                                        <span className="block text-sm text-[#E3C77F]">
                                            Vehicle
                                        </span>
                                        <select
                                            value={vehicleName}
                                            onChange={(event) =>
                                                setVehicleName(
                                                    event.target.value,
                                                )
                                            }
                                            className={fieldClass}
                                        >
                                            {fleet.length === 0 && (
                                                <option
                                                    value=""
                                                    className="bg-[#111] text-white"
                                                >
                                                    Ask us what is available
                                                </option>
                                            )}
                                            {fleet.map((item) => (
                                                <option
                                                    key={item.name}
                                                    value={item.name}
                                                    className="bg-[#111] text-white"
                                                >
                                                    {item.name}
                                                    {item.seats
                                                        ? `, ${item.seats} seats`
                                                        : ''}
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label className="block">
                                        <span className="block text-sm text-[#E3C77F]">
                                            Pick-up date
                                        </span>
                                        <input
                                            type="date"
                                            min={today}
                                            value={pickup}
                                            onChange={(event) =>
                                                setPickup(event.target.value)
                                            }
                                            className={fieldClass}
                                        />
                                    </label>

                                    <label className="block">
                                        <span className="block text-sm text-[#E3C77F]">
                                            Return date
                                        </span>
                                        <input
                                            type="date"
                                            min={pickup || today}
                                            value={dropOff}
                                            onChange={(event) =>
                                                setDropOff(event.target.value)
                                            }
                                            aria-invalid={hasInvalidDates}
                                            className={fieldClass}
                                        />
                                    </label>
                                </div>

                                <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                                    <div
                                        aria-live="polite"
                                        className="min-h-[58px]"
                                    >
                                        {hasInvalidDates ? (
                                            <p className="text-[15px] text-[#FFB4A8]">
                                                The return date is before the
                                                pick-up date. Choose a later
                                                return date.
                                            </p>
                                        ) : vehicle &&
                                          total !== null &&
                                          days ? (
                                            <>
                                                <p
                                                    key={total}
                                                    className={`${SERIF} lx-fade-up text-4xl leading-none tabular-nums`}
                                                >
                                                    {formatMoney(
                                                        total,
                                                        vehicle.currency,
                                                    )}
                                                    <span className="ml-3 font-sans text-[15px] text-white/65">
                                                        for {days}{' '}
                                                        {days === 1
                                                            ? 'day'
                                                            : 'days'}
                                                    </span>
                                                </p>
                                                <p className="mt-2 text-sm text-white/65">
                                                    {formatMoney(
                                                        vehicle.daily_rate,
                                                        vehicle.currency,
                                                    )}{' '}
                                                    a day
                                                    {includedKm
                                                        ? `, ${includedKm.toLocaleString('en-US')} km included`
                                                        : ''}
                                                    . A refundable deposit is
                                                    added at booking.
                                                </p>
                                            </>
                                        ) : vehicle ? (
                                            <>
                                                <p
                                                    key={vehicle.name}
                                                    className={`${SERIF} lx-fade-up text-4xl leading-none tabular-nums`}
                                                >
                                                    {formatMoney(
                                                        vehicle.daily_rate,
                                                        vehicle.currency,
                                                    )}
                                                    <span className="ml-3 font-sans text-[15px] text-white/65">
                                                        a day
                                                    </span>
                                                </p>
                                                <p className="mt-2 text-sm text-white/65">
                                                    Add your dates to see the
                                                    total for the trip.
                                                </p>
                                            </>
                                        ) : (
                                            <p className="text-[15px] text-white/70">
                                                Message us and we will send
                                                rates for your dates.
                                            </p>
                                        )}
                                    </div>

                                    <a
                                        href={whatsappLink(requestMessage)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`${goldButton} shrink-0`}
                                    >
                                        <MessageCircle
                                            className="h-[18px] w-[18px]"
                                            aria-hidden
                                        />
                                        Reserve on WhatsApp
                                    </a>
                                </div>
                            </form>
                        </div>
                    </section>

                    {/* Assurances */}
                    <section
                        aria-label="Included with every hire"
                        className="border-y border-[#C2943F]/25 bg-black"
                    >
                        <ul className="mx-auto grid max-w-7xl gap-x-10 gap-y-8 px-5 py-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
                            {assurances.map(
                                ({ icon: Icon, title, body }, index) => (
                                    <li key={title}>
                                        <Reveal
                                            wait={index * 110}
                                            className="flex gap-4"
                                        >
                                            <Icon
                                                className="mt-1 h-7 w-7 shrink-0 text-[#C2943F]"
                                                strokeWidth={1.25}
                                                aria-hidden
                                            />
                                            <div>
                                                <p
                                                    className={`${SERIF} text-xl`}
                                                >
                                                    {title}
                                                </p>
                                                <p className="mt-1.5 text-[15px] leading-relaxed text-white/60">
                                                    {body}
                                                </p>
                                            </div>
                                        </Reveal>
                                    </li>
                                ),
                            )}
                        </ul>
                    </section>

                    {/* Fleet */}
                    <section
                        id="fleet"
                        className="scroll-mt-20 bg-[#F6F1E6] text-[#14110B]"
                    >
                        <div className="mx-auto max-w-7xl px-5 py-28 sm:px-10">
                            <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
                                <Reveal className="max-w-2xl">
                                    <h2
                                        className={`${SERIF} text-5xl leading-[1.05] tracking-[-0.01em] sm:text-7xl`}
                                    >
                                        Choose your vehicle
                                    </h2>
                                    <p className="mt-6 text-lg leading-relaxed text-[#5B5346]">
                                        From an economical hybrid for town to a
                                        30-seat coach for the whole party. Daily
                                        rates in US dollars.
                                    </p>
                                </Reveal>

                                {categories.length > 1 && (
                                    <div
                                        role="group"
                                        aria-label="Filter by vehicle type"
                                        className="flex flex-wrap gap-2"
                                    >
                                        {['All', ...categories].map((name) => {
                                            const isActive = name === category;

                                            return (
                                                <button
                                                    key={name}
                                                    type="button"
                                                    aria-pressed={isActive}
                                                    onClick={() =>
                                                        setCategory(name)
                                                    }
                                                    className={`border px-5 py-2.5 text-[15px] font-medium transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#7A5718] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E6] ${isActive ? 'border-[#14110B] bg-[#14110B] text-[#F6F1E6]' : 'border-[#14110B]/25 text-[#14110B] hover:border-[#14110B]'}`}
                                                >
                                                    {name}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            {fleet.length === 0 ? (
                                <p className="mt-12 border border-[#D8CDB6] p-8 text-lg text-[#3A3327]">
                                    Our fleet list is being updated. Call{' '}
                                    <a
                                        href={CONTACT.phoneHref}
                                        className="font-semibold underline"
                                    >
                                        {CONTACT.phoneDisplay}
                                    </a>{' '}
                                    for what is available today.
                                </p>
                            ) : (
                                <ul className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                                    {visibleFleet.map((item, index) => {
                                        const photo = photoFor(item.name);

                                        return (
                                            <li
                                                key={item.name}
                                                className="lx-fade-up"
                                                style={delay(index * 90)}
                                            >
                                                <article className="group flex h-full flex-col bg-white shadow-[0_1px_0_rgba(20,17,11,0.08)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(20,17,11,0.45)]">
                                                    <div className="relative aspect-[16/11] overflow-hidden bg-[#E4DCCB]">
                                                        {photo ? (
                                                            <img
                                                                src={photo}
                                                                alt={item.name}
                                                                loading="lazy"
                                                                className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
                                                            />
                                                        ) : (
                                                            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1A1508] to-black px-8 text-center">
                                                                <span
                                                                    className={`${SERIF} lx-gold-text text-4xl italic`}
                                                                >
                                                                    {item.name}
                                                                </span>
                                                                <span className="mt-3 text-[15px] text-white/60">
                                                                    Photographs
                                                                    sent on
                                                                    request
                                                                </span>
                                                            </div>
                                                        )}
                                                        {item.category && (
                                                            <span className="absolute top-4 left-4 bg-black/80 px-3 py-1.5 text-[13px] font-medium text-[#E3C77F] backdrop-blur-sm">
                                                                {item.category}
                                                            </span>
                                                        )}
                                                    </div>

                                                    <div className="flex flex-1 flex-col p-7">
                                                        <h3
                                                            className={`${SERIF} text-3xl leading-tight`}
                                                        >
                                                            {item.name}
                                                        </h3>

                                                        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-[#5B5346]">
                                                            {item.seats && (
                                                                <li className="flex items-center gap-2">
                                                                    <Users
                                                                        className="h-[18px] w-[18px] text-[#7A5718]"
                                                                        strokeWidth={
                                                                            1.5
                                                                        }
                                                                        aria-hidden
                                                                    />
                                                                    {item.seats}{' '}
                                                                    seats
                                                                </li>
                                                            )}
                                                            {item.transmission && (
                                                                <li className="flex items-center gap-2">
                                                                    <Settings2
                                                                        className="h-[18px] w-[18px] text-[#7A5718]"
                                                                        strokeWidth={
                                                                            1.5
                                                                        }
                                                                        aria-hidden
                                                                    />
                                                                    {capitalise(
                                                                        item.transmission,
                                                                    )}
                                                                </li>
                                                            )}
                                                            {item.fuel_type && (
                                                                <li className="flex items-center gap-2">
                                                                    <Fuel
                                                                        className="h-[18px] w-[18px] text-[#7A5718]"
                                                                        strokeWidth={
                                                                            1.5
                                                                        }
                                                                        aria-hidden
                                                                    />
                                                                    {capitalise(
                                                                        item.fuel_type,
                                                                    )}
                                                                </li>
                                                            )}
                                                        </ul>

                                                        <div className="[margin-block-start:1.75rem] mt-auto flex items-end justify-between gap-4 border-t border-[#14110B]/12 pt-6">
                                                            <p>
                                                                <span className="block text-sm text-[#5B5346]">
                                                                    From
                                                                </span>
                                                                <span
                                                                    className={`${SERIF} text-4xl leading-none tabular-nums`}
                                                                >
                                                                    {formatMoney(
                                                                        item.daily_rate,
                                                                        item.currency,
                                                                    )}
                                                                </span>
                                                                <span className="ml-1.5 text-sm text-[#5B5346]">
                                                                    a day
                                                                </span>
                                                            </p>
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    choose(
                                                                        item.name,
                                                                    )
                                                                }
                                                                aria-label={`Reserve the ${item.name}`}
                                                                className="h-12 bg-[#14110B] px-6 text-[15px] font-semibold text-[#F6F1E6] transition-colors duration-300 outline-none hover:bg-[#C2943F] hover:text-black focus-visible:ring-2 focus-visible:ring-[#7A5718] focus-visible:ring-offset-2"
                                                            >
                                                                Reserve
                                                            </button>
                                                        </div>
                                                    </div>
                                                </article>
                                            </li>
                                        );
                                    })}
                                </ul>
                            )}
                        </div>
                    </section>

                    {/* Prepared for you */}
                    <section className="bg-black">
                        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 sm:px-10 lg:grid-cols-2 lg:items-center">
                            <Reveal>
                                <div className="relative">
                                    <div className="aspect-[4/3] overflow-hidden">
                                        <img
                                            src="/images/home/interior.jpg"
                                            alt="Tan leather seats in a freshly valeted car"
                                            loading="lazy"
                                            className="lx-kenburns h-full w-full object-cover"
                                        />
                                    </div>
                                    <span className="pointer-events-none absolute -right-4 -bottom-4 hidden h-full w-full border border-[#C2943F]/50 sm:block" />
                                </div>
                            </Reveal>
                            <Reveal wait={160}>
                                <h2
                                    className={`${SERIF} text-5xl leading-[1.05] tracking-[-0.01em] sm:text-6xl`}
                                >
                                    Prepared before{' '}
                                    <em className="lx-gold-text pr-1">
                                        you arrive
                                    </em>
                                </h2>
                                <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
                                    First class is in the details. Before every
                                    hire, each vehicle goes through the same
                                    preparation.
                                </p>
                                <ul className="mt-9 space-y-5">
                                    {PREPARATION.map((line) => (
                                        <li
                                            key={line}
                                            className="flex gap-4 text-[17px] leading-snug text-white/85"
                                        >
                                            <Check
                                                className="mt-0.5 h-5 w-5 shrink-0 text-[#E3C77F]"
                                                aria-hidden
                                            />
                                            {line}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href="#estimate"
                                    className={`${goldButton} mt-11`}
                                >
                                    Reserve your vehicle
                                </a>
                            </Reveal>
                        </div>
                    </section>

                    {/* Journeys */}
                    <section
                        id="routes"
                        className="scroll-mt-20 bg-[#0B2A22] text-white"
                    >
                        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
                            <Reveal>
                                <h2
                                    className={`${SERIF} text-5xl leading-[1.05] tracking-[-0.01em] sm:text-7xl`}
                                >
                                    Journeys from{' '}
                                    <em className="text-[#E3C77F]">Harare</em>
                                </h2>
                                <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
                                    Road distances to the places our guests
                                    drive to most. Choose one to see which
                                    vehicle suits it.
                                </p>

                                <ul className="mt-12 border-t border-[#E3C77F]/25">
                                    {DESTINATIONS.map((place) => {
                                        const isSelected =
                                            place.name === destination.name;

                                        return (
                                            <li
                                                key={place.name}
                                                className="border-b border-[#E3C77F]/25"
                                            >
                                                <button
                                                    type="button"
                                                    aria-pressed={isSelected}
                                                    onClick={() =>
                                                        setDestination(place)
                                                    }
                                                    className={`${SERIF} group flex w-full items-baseline justify-between gap-6 py-6 text-left transition-[color,padding] duration-500 outline-none focus-visible:ring-2 focus-visible:ring-[#E3C77F] ${isSelected ? 'pl-5 text-[#E3C77F]' : 'pl-0 text-white hover:pl-5 hover:text-[#E3C77F]'}`}
                                                >
                                                    <span className="text-3xl sm:text-[42px]">
                                                        {place.name}
                                                    </span>
                                                    <span className="text-2xl tabular-nums sm:text-3xl">
                                                        {isSelected
                                                            ? kilometres
                                                            : place.km}
                                                        <span className="ml-1.5 font-sans text-base">
                                                            km
                                                        </span>
                                                    </span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </Reveal>

                            <Reveal wait={160}>
                                <figure>
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#103A2F]">
                                        <img
                                            key={destination.photo}
                                            src={destination.photo}
                                            alt={destination.name}
                                            loading="lazy"
                                            className="lx-kenburns h-full w-full object-cover"
                                        />
                                        <span className="pointer-events-none absolute inset-4 border border-[#E3C77F]/40" />
                                    </div>
                                    <figcaption
                                        key={destination.name}
                                        aria-live="polite"
                                        className="lx-fade-up mt-6 text-[17px] leading-relaxed text-white/75"
                                    >
                                        {destination.note}{' '}
                                        <span className="text-white">
                                            {destination.suits}
                                        </span>
                                    </figcaption>
                                </figure>
                            </Reveal>
                        </div>
                    </section>

                    {/* How hire works */}
                    <section id="hire" className="scroll-mt-20 bg-black">
                        <div className="mx-auto grid max-w-7xl gap-16 px-5 py-28 sm:px-10 lg:grid-cols-[1.15fr_1fr]">
                            <div>
                                <Reveal>
                                    <h2
                                        className={`${SERIF} text-5xl leading-[1.05] tracking-[-0.01em] sm:text-7xl`}
                                    >
                                        How hire works
                                    </h2>
                                </Reveal>
                                <ol className="mt-14 space-y-12">
                                    {STEPS.map((step, index) => (
                                        <li key={step.title}>
                                            <Reveal
                                                wait={index * 140}
                                                className="flex gap-8"
                                            >
                                                <span
                                                    aria-hidden
                                                    className={`${SERIF} lx-gold-text w-12 shrink-0 text-7xl leading-none italic tabular-nums`}
                                                >
                                                    {index + 1}
                                                </span>
                                                <div>
                                                    <h3
                                                        className={`${SERIF} text-3xl`}
                                                    >
                                                        {step.title}
                                                    </h3>
                                                    <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-white/65">
                                                        {step.body}
                                                    </p>
                                                </div>
                                            </Reveal>
                                        </li>
                                    ))}
                                </ol>
                            </div>

                            <Reveal wait={200}>
                                <div className="border border-[#C2943F]/40 bg-gradient-to-b from-[#1A1508] to-black p-9 sm:p-12">
                                    <h3 className={`${SERIF} text-3xl`}>
                                        What to bring
                                    </h3>
                                    <ul className="mt-8 space-y-5">
                                        {REQUIREMENTS.map((requirement) => (
                                            <li
                                                key={requirement}
                                                className="flex gap-4 text-[17px] leading-snug text-white/85"
                                            >
                                                <Check
                                                    className="mt-0.5 h-5 w-5 shrink-0 text-[#E3C77F]"
                                                    aria-hidden
                                                />
                                                {requirement}
                                            </li>
                                        ))}
                                    </ul>
                                    <p className="mt-9 border-t border-[#C2943F]/25 pt-7 text-[15px] leading-relaxed text-white/60">
                                        Rental is paid in advance with a
                                        refundable deposit. Taking a vehicle
                                        outside Zimbabwe needs our written
                                        approval first.
                                    </p>
                                </div>
                            </Reveal>
                        </div>
                    </section>

                    {/* Contact */}
                    <section
                        id="contact"
                        className="scroll-mt-20 bg-[#F6F1E6] text-[#14110B]"
                    >
                        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-28 sm:px-10 lg:grid-cols-2 lg:items-center">
                            <Reveal>
                                <h2
                                    className={`${SERIF} text-5xl leading-[1.05] tracking-[-0.01em] sm:text-7xl`}
                                >
                                    At your service
                                </h2>
                                <p className="mt-6 max-w-md text-lg leading-relaxed text-[#5B5346]">
                                    Tell us where you are going and how many
                                    people are travelling. We will recommend a
                                    vehicle and send a quote.
                                </p>
                                <a
                                    href={whatsappLink(requestMessage)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-10 inline-flex h-[52px] items-center gap-2.5 bg-[#14110B] px-8 text-[15px] font-semibold tracking-wide text-[#F6F1E6] transition-colors duration-300 outline-none hover:bg-[#7A5718] focus-visible:ring-2 focus-visible:ring-[#7A5718] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E6]"
                                >
                                    <MessageCircle
                                        className="h-[18px] w-[18px]"
                                        aria-hidden
                                    />
                                    Message us on WhatsApp
                                </a>
                            </Reveal>

                            <Reveal wait={160}>
                                <dl className="divide-y divide-[#14110B]/15 border-y border-[#14110B]/15 text-lg">
                                    <div className="flex items-center gap-5 py-6">
                                        <Phone
                                            className="h-5 w-5 text-[#7A5718]"
                                            aria-hidden
                                        />
                                        <dt className="w-20 text-[#5B5346]">
                                            Phone
                                        </dt>
                                        <dd className={`${SERIF} text-2xl`}>
                                            <a
                                                href={CONTACT.phoneHref}
                                                className="hover:text-[#7A5718]"
                                            >
                                                {CONTACT.phoneDisplay}
                                            </a>
                                        </dd>
                                    </div>
                                    <div className="flex items-center gap-5 py-6">
                                        <Mail
                                            className="h-5 w-5 text-[#7A5718]"
                                            aria-hidden
                                        />
                                        <dt className="w-20 text-[#5B5346]">
                                            Email
                                        </dt>
                                        <dd className={`${SERIF} text-2xl`}>
                                            <a
                                                href={`mailto:${CONTACT.email}`}
                                                className="hover:text-[#7A5718]"
                                            >
                                                {CONTACT.email}
                                            </a>
                                        </dd>
                                    </div>
                                    <div className="flex items-center gap-5 py-6">
                                        <MapPin
                                            className="h-5 w-5 text-[#7A5718]"
                                            aria-hidden
                                        />
                                        <dt className="w-20 text-[#5B5346]">
                                            Office
                                        </dt>
                                        <dd className={`${SERIF} text-2xl`}>
                                            {CONTACT.city}
                                        </dd>
                                    </div>
                                </dl>
                            </Reveal>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-[#C2943F]/30 bg-black text-white/60">
                    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10">
                        <div className="flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
                            <p className={`${SERIF} text-xl text-white italic`}>
                                Where every ride feels first class.
                            </p>
                            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
                                <Link
                                    href={auth.user ? dashboard() : login()}
                                    className={`hover:text-[#E3C77F] ${focusRing}`}
                                >
                                    {auth.user ? 'Dashboard' : 'Staff login'}
                                </Link>
                                <span>
                                    © {new Date().getFullYear()} Laxora Car
                                    Rental
                                </span>
                            </div>
                        </div>

                        {PHOTO_CREDITS.length > 0 && (
                            <p className="mt-8 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/45">
                                Photographs:{' '}
                                {PHOTO_CREDITS.map((credit, index) => (
                                    <span key={credit.href}>
                                        {index > 0 && '; '}
                                        <a
                                            href={credit.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline hover:text-white/80"
                                        >
                                            {credit.subject}
                                        </a>{' '}
                                        by {credit.author} ({credit.licence})
                                    </span>
                                ))}
                                .
                            </p>
                        )}
                    </div>
                </footer>
            </div>
        </>
    );
}
