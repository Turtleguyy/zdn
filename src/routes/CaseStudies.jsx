import { useEffect, useState, useMemo } from "react";
import { FaTimes } from "react-icons/fa";
import PermissionsImage from "../assets/permissions.png";

const thumbnailClass =
  "block h-auto max-w-xs cursor-pointer rounded border border-black/10 shadow hover:border-super-special max-md:w-full";

function ImageLightbox({ src, onClose }) {
  const [maxSize, setMaxSize] = useState(null);

  useEffect(() => {
    setMaxSize(null);
  }, [src]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const padding = 32;
  const style = useMemo(() => {
    if (!maxSize) return undefined;
    return {
      maxWidth: Math.min(maxSize.width, window.innerWidth - padding),
      maxHeight: Math.min(maxSize.height, window.innerHeight - padding),
    };
  }, [maxSize, padding]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="View image full screen"
    >
      <div
        className="relative max-h-full max-w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-2 -right-2 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white text-black shadow hover:bg-gray-100"
          aria-label="Close"
        >
          <FaTimes className="text-lg" />
        </button>
        <img
          src={src}
          alt=""
          className="w-auto rounded-lg object-contain"
          style={style}
          onLoad={(e) => {
            const { naturalWidth, naturalHeight } = e.target;
            setMaxSize({ width: naturalWidth, height: naturalHeight });
          }}
        />
      </div>
    </div>
  );
}

function CodeSample({ label, children }) {
  return (
    <figure className="code-sample">
      <pre tabIndex={0}>
        <code>{children.trim()}</code>
      </pre>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

const componentSample = `
// One component, a small set of variants, accessible by default.
// Feature teams pick a variant; they don't restyle the button.
const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  secondary: "border border-gray-300 bg-white hover:bg-gray-50",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      className={cx(base, variants[variant], sizes[size])}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Spinner aria-hidden="true" />}
      {children}
    </button>
  );
}
`;

const permissionsSample = `
// Centralized permission logic for UI access control.
// Combines role-based access, explicit overrides, and feature state.
export function usePermissions() {
  const { isOwner, isAdministrator, isInternal } = useStoreState(
    (state) => state.user,
  );
  const isAdmin = isInternal || isOwner || isAdministrator;

  const { data: features } = useQuery(fetchSubscriberFeatures());
  const { data: access } = useQuery(fetchUserAccess());

  // Use a Set to keep permission checks O(1) as feature count grows.
  const { grantedAccess, isUnmanagedUser } = useMemo(
    () => ({
      grantedAccess: new Set(
        access
          ?.filter(({ denyAccess }) => !denyAccess)
          .map(({ featureKey }) => featureKey),
      ),
      isUnmanagedUser: !access?.length,
    }),
    [access],
  );

  // Expose a simple boolean map so UI logic stays declarative.
  return useMemo(() => {
    const permissions = { isAdmin, isInternal };
    if (!features) return permissions;

    // Explicit grants override feature state so beta users can access
    // non-live features.
    features.forEach((feature) => {
      const hasExplicitAccess = grantedAccess.has(feature.key);
      const hasImplicitAccess =
        feature.isLive && (isOwner || isUnmanagedUser);
      permissions[feature.key] =
        isInternal || hasExplicitAccess || hasImplicitAccess;
    });

    return permissions;
  }, [features, isInternal, isOwner, grantedAccess, isUnmanagedUser]);
}
`;

const registrySample = `
// Each feature describes itself once. The sidebar, the router, and the
// access checks all read from this list instead of hard-coding rules.
export const features = [
  {
    key: "reports",
    label: "Reports",
    path: "/reports",
    group: "Analytics",
    order: 20,
    requires: {
      permission: "reports",       // from usePermissions()
      flag: "reports-v2",          // LaunchDarkly
      entitlement: "analytics",    // what the account pays for
    },
  },
  // ...
];

// The sidebar renders only what the current user can actually open.
export function useVisibleFeatures() {
  const can = useAccessEvaluator(); // roles + flags + entitlements
  return useMemo(
    () => features.filter((f) => can(f.requires)).sort(byGroupThenOrder),
    [can],
  );
}
`;

const themeSample = `
// _theme.scss: the whole brand in a couple dozen variables.
// Each hotel got its own copy; nothing else in the codebase knew
// what a brand looked like.
$brand-primary:      #7a1f3d;
$brand-secondary:    #c9a45c;
$brand-background:   #faf7f2;
$brand-surface:      #ffffff;
$brand-text:         #2a2a2a;
$brand-text-inverse: #ffffff;
$brand-link:         $brand-primary;

$font-heading:       "Playfair Display", Georgia, serif;
$font-body:          "Lato", Helvetica, sans-serif;

$radius:             4px;
$header-height:      64px;
// ...about 20 in all

// Direction-aware helpers: write "start" and "end",
// and let the language decide which side that is.
$is-rtl: false !default;
$start: if($is-rtl, right, left);
$end:   if($is-rtl, left, right);

@mixin margin-start($value) { margin-#{$start}: $value; }
@mixin padding-end($value)  { padding-#{$end}: $value; }

// Components only ever reference the theme, never a raw value.
.menu-item__price {
  @include margin-start(auto);
  color: $brand-secondary;
  font-family: $font-heading;
}
`;

export default function CaseStudies() {
  const [openImage, setOpenImage] = useState(null);

  return (
    <>
      <h1>Case Studies</h1>
      <p>
        The first three projects come from AgencyKPI, where I led the frontend
        from 2022 until the company closed in early 2026. Our apps served a few
        hundred insurance agencies across about ten agency networks. The last
        one goes back to Intelity, where guest-facing apps I worked on ran in
        500+ hotels around the world.
      </p>
      <p>
        When the company shut down, the code and products went with it. Apart from
        one hook I saved, the code samples here are reconstructions. Think of
        them as museum replicas: faithful in spirit, minus a few scuffs. Each
        one&rsquo;s labeled.
      </p>
      <nav className="case-study-jump mt-6" aria-label="Case study navigation">
        <a href="#component-library-platform">Component Library</a>
        <a href="#permissions-platform">Permissions Platform</a>
        <a href="#sidebar-registry">Sidebar & Feature Registry</a>
        <a href="#white-label-theming">White-Label Hotel Apps</a>
      </nav>

      <article
        id="component-library-platform"
        className="case-study mt-8 scroll-mt-6"
      >
        <h2>Shared React Component Library</h2>
        <p className="subtext">AgencyKPI</p>
        <h3>Context</h3>
        <p>
          We had several production React apps growing side by side, and each
          one had its own idea of what a button was. A few shared components
          existed, but nobody agreed on how to use them, so every team rebuilt
          the same patterns with slightly different behavior.
        </p>
        <p>
          That cost us everywhere: QA retested the same UI in every app,
          onboarding meant learning several dialects of &ldquo;our design
          system,&rdquo; and fixing a bug meant fixing it several times.
        </p>
        <h3>Outcome</h3>
        <p>
          The library became the foundation for all five of our production
          apps. A bug fixed once was fixed everywhere, a feature added once
          shipped everywhere, and the apps finally looked and behaved like one
          product. Feature work sped up because people assembled screens from
          parts that already worked.
        </p>
        <details className="mt-5">
          <summary>How I built it</summary>
          <h3>My Role</h3>
          <p>
            I built the library from scratch and owned it: strategy, component
            APIs, documentation, and getting other teams to actually use it.
          </p>
          <h3>Constraints</h3>
          <ul className="list-inside list-disc">
            <li>We couldn&rsquo;t pause feature work for a big rewrite</li>
            <li>Each app had its own surfaces and release schedule</li>
            <li>Migration had to happen a little at a time</li>
          </ul>
          <h3>Decisions & Tradeoffs</h3>
          <p>
            I started small on purpose: buttons, links, and icons. Nobody&rsquo;s
            ever been scared of a button. They were
            low-risk, used everywhere, and good for proving the patterns. Once
            teams trusted those, I moved on to forms, tables, and layout
            primitives. That was slower than designing the whole system at
            once, but people adopted it instead of working around it.
          </p>
          <h3>Implementation</h3>
          <p>
            Every component got a small, predictable API, standard interaction
            states, and accessibility built in. Everything was documented in
            Storybook, and Tailwind theme values served as our design tokens,
            so the library and the apps pulled from the same source of truth.
          </p>
          <CodeSample label="Simplified reconstruction of the library's Button API">
            {componentSample}
          </CodeSample>
          <p>
            There was no big migration day. New work used shared components by
            default, and older screens were upgraded whenever someone touched
            them anyway. Delivery never stopped, and the differences between
            apps steadily shrank.
          </p>
          <h3>What I Learned</h3>
          <p>
            Adoption is a people problem before it&rsquo;s a code problem. The
            components that took off fastest were the ones I paired on with a
            feature team first, not the ones with the best docs.
          </p>
        </details>
      </article>

      <article
        id="permissions-platform"
        className="case-study mt-8 scroll-mt-6"
      >
        <h2>Enterprise Permissions & Access Control</h2>
        <p className="subtext">AgencyKPI</p>
        <button
          type="button"
          className="cursor-pointer"
          onClick={() => setOpenImage(PermissionsImage)}
          aria-label="Enlarge the permissions screen screenshot"
        >
          <img
            src={PermissionsImage}
            alt="User permissions screen showing features grouped by product area, each marked granted, denied, or unassigned"
            className={thumbnailClass}
          />
        </button>
        <h3>Context</h3>
        <p>
          It started as a one-line request: enterprise customers needed to
          manage who could see and do what across our product modules.
        </p>
        <p>
          There was no permissions system to improve. This was greenfield, and
          the need was close to desperate: enterprise customers had no way to
          limit what their own people could access.
        </p>
        <h3>Outcome</h3>
        <p>
          Enterprise admins could finally control access themselves, and see
          at a glance what anyone could do. The model absorbed new modules as
          we shipped them, without a redesign.
        </p>
        <details className="mt-5">
          <summary>How I built it</summary>
          <h3>My Role</h3>
          <p>
            I led it end to end: discovery, UX design, technical planning,
            writing the frontend, backend, and database tickets, building the
            frontend, and coordinating the rollout.
          </p>
          <h3>Constraints</h3>
          <ul className="list-inside list-disc">
            <li>
              It had to work across multiple apps, roles, and account-level
              variations
            </li>
            <li>The rules needed to change without UI rewrites</li>
            <li>Misconfiguring someone&rsquo;s access had to be hard</li>
          </ul>
          <h3>Decisions & Tradeoffs</h3>
          <p>
            I built the model on two layers: permissions set at the group
            level, plus explicit overrides per user. It took more architecture
            up front, but it made inheritance predictable and kept permission
            logic from getting scattered across individual screens.
          </p>
          <h3>Implementation</h3>
          <p>The admin interface:</p>
          <ul className="list-inside list-disc">
            <li>Shows group inheritance alongside per-user overrides</li>
            <li>
              Makes every access state obvious: Granted, Denied, or Unassigned
            </li>
            <li>Supports bulk changes and one-off changes</li>
            <li>Groups permissions by product area so admins can scan them</li>
          </ul>
          <p>
            Under the hood, the app had to handle roles, beta-feature
            overrides, and live/not-live feature state without conditionals
            sprinkled through every component. I put all of that in one hook
            that hands components a simple map of true/false values.
          </p>
          <CodeSample label="The permissions hook, lightly reformatted">
            {permissionsSample}
          </CodeSample>
          <p>
            Components just ask <code>permissions.reports</code> and move on. I
            also worked with our backend and data engineers on the API
            contracts and storage rules for groups, assignments, and overrides,
            so what the UI showed always matched what the system enforced.
          </p>
          <h3>What I Learned</h3>
          <p>
            I&rsquo;d write down the inheritance edge cases and draw the system
            diagrams earlier. Every one we found mid-build cost us a round of
            rework.
          </p>
        </details>
      </article>

      <article id="sidebar-registry" className="case-study mt-8 scroll-mt-6">
        <h2>Configuration-Driven Sidebar & Feature Registry</h2>
        <p className="subtext">AgencyKPI</p>
        <h3>Context</h3>
        <p>
          As the product grew, the rules for what showed up in the sidebar
          ended up scattered across the codebase. Permission checks, ordering, and
          visibility were copied between components and had drifted apart, so
          users would sometimes see a nav link to a feature they couldn&rsquo;t
          open.
        </p>
        <h3>Outcome</h3>
        <p>
          The sidebar became consistent and trustworthy: if you could see a
          feature, you could use it. Duplicate permission logic went away, and
          adding a new feature to the nav went from a scavenger hunt across
          files to a single registry entry. If you could see it, you could click
          it. Revolutionary, I know.
        </p>
        <details className="mt-5">
          <summary>How I built it</summary>
          <h3>My Role</h3>
          <p>
            I designed and built the new navigation model: how features get
            registered, how access is evaluated, and how the sidebar renders.
          </p>
          <h3>Constraints</h3>
          <ul className="list-inside list-disc">
            <li>
              Access depended on roles, feature flags, account configuration,
              and entitlements
            </li>
            <li>
              Different parts of the product made different assumptions about
              the sidebar
            </li>
            <li>New features kept shipping while I rebuilt the system</li>
          </ul>
          <h3>Decisions & Tradeoffs</h3>
          <p>
            I made the sidebar data-driven: one central registry of features,
            with access evaluated at runtime. It was more work up front than
            patching the existing components, but it replaced brittle,
            copy-pasted logic with one pattern everyone could follow.
          </p>
          <h3>Implementation</h3>
          <p>
            Each feature is a plain configuration object that lists its route,
            group, order, and what it requires. The sidebar renders from that
            list instead of hard-coded branches.
          </p>
          <CodeSample label="Simplified reconstruction of a registry entry and the sidebar hook">
            {registrySample}
          </CodeSample>
          <p>
            Business rules now lived in one place and presentation in another,
            so navigation became easy to reason about, test, and change.
          </p>
          <h3>What I Learned</h3>
          <p>
            Most of the bugs weren&rsquo;t in the sidebar at all. They came
            from different parts of the app disagreeing about what
            &ldquo;has access&rdquo; meant. Giving them one shared answer fixed
            more than the nav.
          </p>
        </details>
      </article>

      <article id="white-label-theming" className="case-study mt-8 scroll-mt-6">
        <h2>White-Label Guest Apps for 500+ Hotels</h2>
        <p className="subtext">Intelity</p>
        <h3>Context</h3>
        <p>
          Intelity sold guest-facing apps to hotels worldwide, and every hotel
          wanted the app to look like theirs: their colors, their fonts, their
          voice, in whatever languages their guests spoke.
        </p>
        <p>
          The apps themselves were pure content consumers. The hotel supplied
          the text, the menus, and the brand, and the app supplied the layout
          rules. So the frontend had to look right with content and colors it
          had never seen before.
        </p>
        <h3>Outcome</h3>
        <p>
          The same apps ran in 500+ hotels around the world, each one fully
          branded and localized. Launching a new customer was a theming task,
          not a development project: I&rsquo;d get a design doc, translate it
          into about 20 Sass variables, and the whole app took on the new
          brand.
        </p>
        <details className="mt-5">
          <summary>How I built it</summary>
          <h3>My Role</h3>
          <p>
            I built the guest-facing web experiences and the theming layer
            behind them, and I turned each new customer&rsquo;s design doc into
            a working theme.
          </p>
          <h3>Constraints</h3>
          <ul className="list-inside list-disc">
            <li>
              Every piece of text was customer-configured and could change per
              language
            </li>
            <li>
              Layouts had to work right-to-left for Arabic as well as
              left-to-right
            </li>
            <li>The UI had to hold up under any combination of brand colors</li>
            <li>Nothing could be hard-coded, not even a single color or string</li>
          </ul>
          <h3>Decisions & Tradeoffs</h3>
          <p>
            I kept the theme surface deliberately small. About 20 variables
            covered colors, typography, and a few layout values, and every
            component pulled from them. A bigger theme API would have given
            customers more knobs, but a small one meant every brand looked
            intentional and new themes were quick to turn around.
          </p>
          <h3>Implementation</h3>
          <p>
            Components never referenced a raw color, font, or string. Styles
            came from the theme, text came from the customer&rsquo;s content in
            the guest&rsquo;s language, and layouts were built to mirror
            cleanly for right-to-left languages.
          </p>
          <CodeSample label="Simplified reconstruction of a hotel theme file and the RTL mixins">
            {themeSample}
          </CodeSample>
          <p>
            Because the apps only consumed content, the hard part was making
            layouts resilient. Translations that ran long, Simplified and
            Traditional Chinese that ran short, Arabic running right to left,
            and brand palettes I&rsquo;d never have picked myself all had to
            land on the same layout rules and still look good.
          </p>
          <p>
            Arabic was the real test. Flipping a layout to right-to-left broke
            a lot of it, because every left or right margin, padding, and
            position was now on the wrong side. I wrote Sass mixins that picked
            the side from the language&rsquo;s direction, so components said
            &ldquo;start&rdquo; and &ldquo;end&rdquo; instead of
            &ldquo;left&rdquo; and &ldquo;right.&rdquo;
          </p>
          <h3>What I Learned</h3>
          <p>
            Direction is a design decision, not a translation detail. Adding
            right-to-left support later meant hunting down every hard-coded
            side. Today CSS logical properties like{" "}
            <code>margin-inline-start</code> do what those mixins did, and
            I&rsquo;d use them from day one.
          </p>
        </details>
      </article>

      {openImage && (
        <ImageLightbox src={openImage} onClose={() => setOpenImage(null)} />
      )}
    </>
  );
}
